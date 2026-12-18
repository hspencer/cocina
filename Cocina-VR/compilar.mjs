import fs from 'node:fs'
import {build} from 'esbuild'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
import validator from 'gltf-validator'
import {modelo} from './modelo.mjs'
globalThis.FileReader=class {async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}}
const casa=modelo()
const bytes=new Uint8Array(await new GLTFExporter().parseAsync(casa,{binary:true}))
let report=await validator.validateBytes(bytes)
console.log(report.issues,report.info.totalTriangleCount)
if(report.issues.numErrors)throw Error('GLB inválido')
fs.writeFileSync('Cocina.glb',bytes)
let scan=fs.readFileSync('../fuentes/escaneo-2026-12-13.glb').toString('base64')
let js=(await build({entryPoints:['visor.js'],bundle:true,minify:true,write:false,target:'chrome85'})).outputFiles[0].text
fs.writeFileSync('Cocina.html',fs.readFileSync('plantilla.html','utf8').replace('/*APP*/',()=>('const scanData="'+scan+'";'+js).replace(/<\/script/gi,'<\\/script')))
