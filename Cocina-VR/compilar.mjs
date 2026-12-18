import fs from 'node:fs'
import {build} from 'esbuild'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import validator from 'gltf-validator'
import {modelo,propuestas,seleccionarPropuesta} from './modelo.mjs'
import {createCanvas, Canvas, ImageData} from '@napi-rs/canvas'
// Canvas nativo sólo durante la compilación: el GLB conserva las texturas.
globalThis.HTMLCanvasElement=Canvas
globalThis.ImageData=ImageData
globalThis.document={createElement:()=>{const c=createCanvas(512,512);Object.defineProperty(c,'data',{value:undefined});c.toBlob=(callback,type)=>callback(new Blob([c.toBuffer(type||'image/png')],{type:type||'image/png'}));return c}}
globalThis.FileReader=class {async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}}
const casa=modelo()
for(const {id,nombre} of propuestas){
 seleccionarPropuesta(casa,id)
 const bytes=new Uint8Array(await new GLTFExporter().parseAsync(casa,{binary:true}))
 const report=await validator.validateBytes(bytes)
 console.log(nombre,report.issues,report.info.totalTriangleCount)
 if(report.issues.numErrors)throw Error('GLB inválido: '+nombre)
 fs.writeFileSync(id==='acceso'?'Cocina.glb':'Cocina-bow-window.glb',bytes)
}
const js=(await build({entryPoints:['visor.js'],bundle:true,minify:true,write:false,target:'chrome85'})).outputFiles[0].text
const plantilla=fs.readFileSync('plantilla.html','utf8')
const pagina=(ruta,scan)=>fs.writeFileSync(ruta,plantilla.replace('/*APP*/',()=>('const scanData="'+scan+'";'+js).replace(/<\/script/gi,'<\\/script')))
// Versión pública (GitHub Pages): nunca incluye el escaneo
pagina('../index.html','')
const escaneo='../fuentes/escaneo-2026-12-13.glb'
if(fs.existsSync(escaneo))pagina('Cocina.html',fs.readFileSync(escaneo).toString('base64'))
else console.log('Sin escaneo: no se genera Cocina.html')
