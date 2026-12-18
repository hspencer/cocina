import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createCanvas} from '@napi-rs/canvas'
import {modelo,seleccionarPropuesta} from './modelo.mjs'

globalThis.document={createElement:()=>createCanvas(512,512)}
const casa=modelo()
function murosEnRayo(origin,direction,far){
 casa.updateMatrixWorld(true)
 const meshes=[]
 casa.traverseVisible(obj=>{if(obj.isMesh&&obj.material.name==='Estuco marfil')meshes.push(obj)})
 return new T.Raycaster(new T.Vector3(...origin),new T.Vector3(...direction),0,far).intersectObjects(meshes,false)
}
test('El selector muestra una sola propuesta y conserva la geometría compartida',()=>{
 const muebles=casa.getObjectByName('Despensas y muebles existentes')
 for(const id of ['bow-window','acceso','bow-window','acceso']){
  seleccionarPropuesta(casa,id)
  assert.equal(casa.userData.propuesta,id)
  assert.deepEqual(casa.children.filter(c=>c.userData.propuesta&&c.visible).map(c=>c.userData.propuesta),[id])
  assert.equal(casa.getObjectByName('Despensas y muebles existentes'),muebles)
 }
 assert.throws(()=>seleccionarPropuesta(casa,'inexistente'))
 assert.equal(casa.userData.propuesta,'acceso')
})
test('Sólo el bow window mantiene antepecho y salida del pasillo',()=>{
 seleccionarPropuesta(casa,'acceso')
 assert.equal(murosEnRayo([3,.4,3.2],[-1,0,0],.9).length,0)
 assert(murosEnRayo([1.2,1.2,1.9],[0,0,1],.5).length>0)
 seleccionarPropuesta(casa,'bow-window')
 assert(murosEnRayo([3,.4,3.2],[-1,0,0],.9).length>0)
 assert.equal(murosEnRayo([1.2,1.2,1.9],[0,0,1],.5).length,0)
})
test('La ventana lateral tiene un vano real en ambas propuestas',()=>{
 for(const id of ['acceso','bow-window']){
  seleccionarPropuesta(casa,id)
  assert.equal(murosEnRayo([6.2,1.22,2.2],[1,0,0],.4).length,0)
  assert(murosEnRayo([6.2,1.22,1.96],[1,0,0],.4).length>0)
 }
 assert.equal(casa.userData.distanciaMuroPatio,1.5)
 assert(casa.getObjectByName('Entorno · patiecito lateral'))
})
