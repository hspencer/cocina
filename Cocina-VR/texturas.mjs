import * as T from 'three'

// Texturas propias, deterministas y sin recursos de red, compartidas por GLB y visor.
export function textura(tipo){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=512
 const ctx=canvas.getContext('2d'),image=ctx.createImageData(512,512)
 let seed=7919
 const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 const bandas=Array.from({length:512},()=>rand())
 for(let y=0;y<512;y++)for(let x=0;x<512;x++){
  const u=x/512,v=y/512,n=rand()-.5
  let rgb
  if(tipo==='roble'){
   const curva=u+.012*Math.sin(v*9+u*12)+.006*Math.sin(v*21+u*8)
   const veta=Math.sin(curva*330+Math.sin(curva*84)*3+Math.sin(v*14)*.8)
   const poro=Math.pow(.5+.5*Math.sin(curva*850+Math.sin(v*30)),12)
   const tono=veta*7-poro*15+(bandas[x]-.5)*11+n*5+Math.sin(curva*30)*10
   const base=[170,126,79]
   rgb=base.map(c=>c+tono)
  }else{
   const nube=Math.sin(u*18+Math.sin(v*12))*Math.cos(v*16-u*8)
   const grano=n*9+nube*3
   const base=tipo==='piedra'?[57,57,53]:tipo==='suelo'?[184,177,161]:[231,227,216]
   rgb=base.map(c=>c+grano)
  }
  const i=(y*512+x)*4
  image.data.set([...rgb.map(c=>Math.max(0,Math.min(255,c))),255],i)
 }
 ctx.putImageData(image,0,0)
 const tex=new T.CanvasTexture(canvas);tex.encoding=T.sRGBEncoding
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=4
 return tex
}
