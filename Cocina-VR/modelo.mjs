import * as T from 'three'
import {mergeBufferGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {textura} from './texturas.mjs'

export const dimensiones={alturaExistente:2.34,elevacion:1.5,alturaIsla:.9,puertaFrancesa:{ancho:1.55,alto:2.1}}
export const propuestas=[{id:'acceso',nombre:'Con acceso'},{id:'bow-window',nombre:'Bow window'}]
export function seleccionarPropuesta(scene,id){
 if(!propuestas.some(p=>p.id===id))throw new Error('Propuesta desconocida: '+id)
 for(const child of scene.children)if(child.userData.propuesta)child.visible=child.userData.propuesta===id
 scene.userData.propuesta=id
}
export function modelo(propuesta='acceso'){
 const scene=new T.Group(),H=dimensiones.alturaExistente,R=H+dimensiones.elevacion
 const mat=(name,color,roughness=.6,extra={})=>{const m=new T.MeshStandardMaterial({color:new T.Color(color).convertSRGBToLinear(),roughness,envMapIntensity:.45,...extra});m.name=name;return m}
 const oak=mat('Roble natural aceitado',0xffffff,.46,{map:textura('roble')})
 const grey=mat('Muebles gris liso satinado',0x858782,.46)
 const old=grey
 const stone=mat('Piedra grafito apomazada',0xffffff,.32,{map:textura('piedra')})
 const floor=mat('Porcelanato caliza 60 × 120',0xffffff,.56,{map:textura('suelo')})
 const wall=mat('Estuco marfil',0xffffff,.86,{map:textura('estuco')})
 const white=mat('PVC blanco existente',0xf2f0e8,.28),black=mat('Grafito mate',0x252723,.57)
 const steel=mat('Acero cepillado',0xb3b8b7,.25,{metalness:.85})
 const glass=mat('Vidrio claro',0xd6e8e9,.08,{transparent:true,opacity:.14,depthWrite:false,metalness:.05})
 const frosted=mat('Vidrio satinado existente',0xabbdb5,.5,{transparent:true,opacity:.73})
 const ceramic=mat('Cerámica crema',0xd3c5a6,.35),clay=mat('Terracota',0x9a5a39,.85)
 const leaves=[0x435338,0x65724b,0x82905e].map((c,i)=>mat('Hojas '+i,c,.85))
 const glow=mat('LED cálido 2700 K',0xffe2a1,.4,{emissive:0xffcb76,emissiveIntensity:1})
 const brick=mat('Ladrillo rojo bodega',0xa44c32,.9),mortar=mat('Mortero bodega',0x9b9787,.95),timber=mat('Tapacán bodega',0x713f2b,.82)
 const grout=mat('Juntas y zócalos',0x77746a,.9)
 let parts=new Map(),parent=scene
 function add(g,x,y,z,m){g.translate(x,y,z);if(!m.map)g.deleteAttribute('uv');if(g.index)g=g.toNonIndexed();if(!parts.has(m))parts.set(m,[]);parts.get(m).push(g)}
 function group(name){const node=new T.Group();node.name=name;for(const [material,geometries] of parts){const mesh=new T.Mesh(mergeBufferGeometries(geometries),material);mesh.name=name+' · '+material.name;mesh.castShadow=material!==glass;mesh.receiveShadow=true;node.add(mesh)}parent.add(node);parts=new Map();return node}
 // Coordenadas de planta: X a la derecha; Z hacia jardín. Y vertical, metros.
 function b(x,z,w,d,y,h,m,bevel=0){let g=bevel?new RoundedBoxGeometry(w,h,d,2,Math.min(bevel,w/3,h/3,d/3)):new T.BoxGeometry(w,h,d);add(g,x+w/2,y+h/2,z+d/2,m)}
 function r(x,z,y,rad,h,m,top=rad){add(new T.CylinderGeometry(top,rad,h,24),x,y+h/2,z,m)}
 function ball(x,z,y,w,d,h,m){add(new T.SphereGeometry(1,12,8).scale(w,h,d),x,y,z,m)}
 function tubo(points,radius,m){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));add(new T.TubeGeometry(curve,24,radius,8,false),0,0,0,m)}
 for(const [x,z,w,d] of [[0,0,3.02,2.03],[3.02,0,3.35,4.03],[2.43,2.17,.59,1.86]]){
  b(x,z,w,d,-.09,.08,grout)
  for(let i=0;i<w;i+=1.2)for(let j=0;j<d;j+=.6)b(x+i,z+j,Math.min(1.2,w-i)-.003,Math.min(.6,d-j)-.003,-.012,.012,floor,.002)
 }
 group('Porcelanato')
 b(0,-.14,3.02,.14,0,H,wall);b(3.86,-.14,2.51,.14,0,H,black)
 b(3.02,-.14,.84,.14,2.1,H-2.1,wall)
 // Ventana horizontal bajo el aéreo junto al refrigerador: vano real en el muro.
 const ventana={z:2.02,ancho:1.30,antepecho:1.02,alto:.43}
 b(6.37,-.14,.14,ventana.z+.14,0,H,wall)
 b(6.37,ventana.z+ventana.ancho,.14,4.17-ventana.z-ventana.ancho,0,H,wall)
 b(6.37,ventana.z,.14,ventana.ancho,0,ventana.antepecho,wall)
 b(6.37,ventana.z,.14,ventana.ancho,ventana.antepecho+ventana.alto,H-ventana.antepecho-ventana.alto,wall)
 b(2.43,4.03,3.94,.14,0,H,wall)
 b(-.14,0,.14,2.17,0,H,wall)

 b(2.91,0,.11,2.03,H-.24,.24,old)
 // Acceso interior conservado, abierto para recorrer.
 for(const x of [3.02,3.81])b(x,-.12,.05,.15,0,2.1,old)
 b(3.02,-.12,.84,.15,2.05,.05,old)
 // Puerta a logia existente.
 b(0,.65,.04,.72,0,2.1,steel);b(.042,.7,.012,.62,.22,1.73,frosted)
 group('Muros comunes y acceso interior')
 for(const z of [ventana.z,ventana.z+ventana.ancho-.04])b(6.375,z,.13,.04,ventana.antepecho,ventana.alto,white,.003)
 for(const y of [ventana.antepecho,ventana.antepecho+ventana.alto-.04])b(6.375,ventana.z,.13,ventana.ancho,y,.04,white,.003)
 b(6.41,ventana.z+.04,.012,ventana.ancho-.08,ventana.antepecho+.04,ventana.alto-.08,glass)
 b(6.375,ventana.z+ventana.ancho/2,.06,.025,ventana.antepecho,.43,white)
 group('Ventana horizontal al patiecito lateral')
 // Las dos propuestas comparten muebles, materiales, luz y altura.
 parent=new T.Group();parent.name='Propuesta · Con acceso';parent.userData.propuesta='acceso';scene.add(parent)
 b(0,2.03,3.02,.14,0,H,wall)
 group('Salida antigua cerrada')
 // Puerta francesa trasladada: vano centrado dentro de los 1,86 m del antiguo bow window.
 const zDoor=2.325,doorW=dimensiones.puertaFrancesa.ancho,doorH=dimensiones.puertaFrancesa.alto
 b(2.43,2.17,.14,zDoor-2.17,0,H,wall);b(2.43,zDoor+doorW,.14,4.03-zDoor-doorW,0,H,wall)
 b(2.43,zDoor,.14,doorW,doorH,H-doorH,wall)
 for(const z of [zDoor,zDoor+doorW-.065])b(2.42,z,.15,.065,0,doorH,white,.005)
 b(2.42,zDoor,.15,doorW,doorH-.065,.065,white,.005)
 b(2.42,zDoor,.15,doorW,0,.035,steel)
 for(let i=0;i<2;i++){
  const z=zDoor+.065+i*(doorW-.13)/2,d=(doorW-.13)/2
  for(const zz of [z,z+d-.055])b(2.455,zz,.07,.055,.04,2.0,white,.004)
  for(const y of [.04,.98,1.99])b(2.455,z,.07,d,y,.055,white,.004)
  b(2.48,z+.055,.012,d-.11,.10,.88,glass);b(2.48,z+.055,.012,d-.11,1.04,.95,glass)
  b(2.54,z+(i===0?d-.075:.065),.025,.025,.94,.16,steel,.004)
  b(2.55,z+(i===0?d-.075:.065),.05,.10,1.06,.018,steel,.004)
  for(const y of [.25,1.75])b(2.46,z+(i===0?.01:d-.025),.095,.02,y,.10,white,.003)
 }
 group('Puerta francesa PVC blanco · antiguo bow window')
 parent=new T.Group();parent.name='Propuesta · Bow window';parent.userData.propuesta='bow-window';scene.add(parent)
 // En la original se conserva la salida del pasillo.
 b(0,2.03,.79,.14,0,H,wall);b(1.76,2.03,1.26,.14,0,H,wall)
 b(.79,2.03,.97,.14,2.1,H-2.1,wall)
 for(const x of [.79,1.71])b(x,2.03,.05,.14,0,2.1,white,.003)
 for(const y of [.03,2.05])b(.79,2.03,.97,.14,y,.05,white,.003)
 b(.84,2.09,.87,.012,.08,1.97,glass)
 b(1.66,2.0,.025,.04,.95,.18,steel,.004)
 group('Salida original por pasillo')
 // Bow window con paño frontal y retornos oblicuos hacia el patio.
 function segmento(x1,z1,x2,z2,y,h,d,m){
  const g=new T.BoxGeometry(Math.hypot(x2-x1,z2-z1),h,d)
  g.rotateY(-Math.atan2(z2-z1,x2-x1));add(g,(x1+x2)/2,y+h/2,(z1+z2)/2,m)
 }
 function prisma(points,y,h,m){
  const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)))
  const g=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);add(g,0,y,0,m)
 }
 const bow=[[2.43,2.17],[2.13,2.42],[2.13,3.78],[2.43,4.03],[2.57,4.03],[2.57,2.17]]
 prisma(bow,0,.87,wall);prisma(bow,.87,.035,stone)
 b(2.43,2.17,.14,1.86,2.22,H-2.22,wall)
 const paños=[[2.43,2.17,2.13,2.42],[2.13,2.42,2.13,3.10],[2.13,3.10,2.13,3.78],[2.13,3.78,2.43,4.03]]
 for(const [x1,z1,x2,z2] of paños){
  segmento(x1,z1,x2,z2,.95,1.22,.012,glass)
  for(const y of [.90,2.17])segmento(x1,z1,x2,z2,y,.05,.06,white)
  for(const [x,z] of [[x1,z1],[x2,z2]])b(x-.025,z-.025,.05,.05,.90,1.32,white)
 }
 group('Bow window original')
 prisma(bow,2.22,.10,wall);group('Techo bow window')
 parent=scene
 // Patio: se despeja el paso delante de la nueva puerta.
 b(.79,2.17,1.64,1.86,-.1,.08,floor)
 let seed=479
 const azar=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 function hoja(x,y,z,escala,m,angulo=0){
  // Lámina plegada, puntiaguda, de dos caras; no una esfera.
  const verts=[0,0,.012,-.04,.055,0,-.028,.115,0,0,.17,0,.028,.115,0,.04,.055,0]
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  geo.setIndex([0,1,2,0,2,3,0,3,4,0,4,5,2,1,0,3,2,0,4,3,0,5,4,0])
  geo.computeVertexNormals();geo.scale(escala,escala,escala)
  geo.rotateZ(angulo);geo.rotateY(azar()*Math.PI*2);geo.rotateX((azar()-.5)*.9)
  add(geo,x,y,z,m)
 }
 function planta(x,z,y,scale=1){
  r(x,z,y,.09*scale,.16*scale,clay,.12*scale)
  const trunk=.15*scale,alto=.55*scale
  tubo([[x,y+trunk,z],[x+.02*scale,y+alto*.6,z],[x-.01*scale,y+alto,z+.015*scale]],.008*scale,timber)
  for(let i=0;i<7;i++){
   const a=i*2.4,altura=y+alto*(.52+azar()*.45),largo=(.10+azar()*.10)*scale
   const bx=x+Math.cos(a)*largo,bz=z+Math.sin(a)*largo
   tubo([[x,y+alto*.5,z],[bx,altura,bz]],.003*scale,timber)
   for(let j=0;j<9;j++)hoja(bx+(azar()-.5)*.16*scale,altura+(azar()-.35)*.16*scale,bz+(azar()-.5)*.16*scale,(.30+azar()*.2)*scale,leaves[j%3],(azar()-.5)*2.4)
  }
 }
 // Árbol del patio: tronco bifurcado y copa irregular que sobrepasa la bodega.
 tubo([[1.15,0,3.76],[1.20,.65,3.78],[1.10,1.30,3.80],[1.34,2.0,3.82],[1.22,2.85,3.90]],.040,timber)
 for(let i=0;i<12;i++){
  const a=i*2.4,l=.40+azar()*.45,yy=1.55+azar()*1.20
  const end=[1.2+Math.cos(a)*l,yy+.55,3.8+Math.sin(a)*l*.7]
  tubo([[1.16,yy-.65,3.8],[1.23,yy,3.83],end],.014+azar()*.008,timber)
  for(let j=0;j<23;j++)hoja(end[0]+(azar()-.5)*.55,end[1]+(azar()-.45)*.55,end[2]+(azar()-.5)*.55,.65+azar()*.55,leaves[j%3],(azar()-.5)*2.6)
 }
 group('Jardín')
 // Patio lateral: separación libre de 1,50 m desde la cara exterior del muro de cocina.
 const exterior=6.51,distanciaPatio=1.50
 b(exterior,1.86,distanciaPatio,2.17,-.10,.08,floor)
 b(exterior+distanciaPatio,1.86,.12,2.17,0,1.35,mortar)
 for(let row=0;row<16;row++)for(let j=0;j<8;j++){
  const z=1.86+j*.29-(row%2)*.145,zz=Math.max(1.86,z),dd=Math.min(4.03,z+.278)-zz
  if(dd>.01)b(exterior+distanciaPatio-.012,zz,.012,dd,.005+row*.081,.068,brick,.001)
 }
 // Árbol exterior a la altura de la ventana, sin obstruir el paso bajo su copa.
 const tx=7.35,tz=2.82
 tubo([[tx,0,tz],[tx-.03,.8,tz],[tx+.08,1.2,tz-.06],[tx,1.80,tz]],.035,timber)
 for(let i=0;i<9;i++){
  const a=i*2.4,yy=.90+azar()*.55,rr=.28+azar()*.32
  const ex=tx+Math.cos(a)*rr,ez=tz+Math.sin(a)*rr
  tubo([[tx,yy-.5,tz],[ex,yy+.25,ez]],.012,timber)
  for(let j=0;j<22;j++)hoja(ex+(azar()-.5)*.45,yy+.25+(azar()-.5)*.40,ez+(azar()-.5)*.45,.55+azar()*.6,leaves[j%3],(azar()-.5)*2.5)
 }
 group('Entorno · patiecito lateral')
 // La bodega continúa por el costado izquierdo del patio. El pasillo llega a la cocina.
 b(-3,2.17,3.79,1.86,-.1,.08,floor)
 b(.79,2.17,1.64,1.86,-.10,.08,floor)
 b(.64,2.17,.15,1.86,0,2.03,mortar)
 // Hiladas vistas en el costado de bodega, con juntas y tapacán de madera.
 for(let row=0;row<25;row++)for(let j=0;j<7;j++){
  const z=2.17+j*.29-(row%2)*.145,zz=Math.max(2.17,z),dd=Math.min(4.03,z+.278)-zz
  if(dd>.01)b(.791,zz,.012,dd,row*.081+.005,.068,brick,.001)
 }
 b(.63,2.15,.18,1.90,2.03,.18,timber)
 // Extensión visible de la bodega hacia la izquierda; sin cerrar artificialmente el pasillo.
 b(-3,2.17,3.64,.15,0,2.03,brick);b(-3,2.17,3.64,1.86,2.17,.07,timber)
 // Deslinde oriente cubierto por enredadera: continúa fuera del encuadre.
 b(-4.5,4.17,6.93,.10,0,2.55,black)
 for(let i=0;i<720;i++){
  const x=-4.5+azar()*6.90,y=.10+azar()*2.65,z=4.07-azar()*.12
  hoja(x,y,z,.8+azar()*.85,leaves[i%3],(azar()-.5)*2.9)
 }
 // Ramas leñosas y follaje irregular sobre el deslinde.
 for(let i=0;i<14;i++){
  const x=-4.2+i*.46
  tubo([[x,.15,4.05],[x+.12,1.3,4.02],[x-.18,2.50,4.04]],.012,timber)
 }
 group('Entorno · patio abierto')
 function frente(x,z,w,d,n,m,side=1,y=.1,h=.76){
  b(x+.025,z+.025,w-.05,d-.05,y,h,black)
  b(x+.06,z+.06,w-.12,d-.12,0,.10,black)
  for(let i=0;i<n;i++){
   const a=x+i*w/n+.002,t=z+(side>0?d:-.022),ww=w/n-.004
   b(a,t,ww,.022,y+.003,h-.006,m,.003)
   b(a+ww*.18,t+(side>0?.025:-.025),ww*.64,.023,y+h-.045,.012,black,.003)
  }
 }
 frente(0,0,.52,.59,1,grey,1,0,2.23)
 frente(.52,0,2.4,.55,4,grey);b(.52,0,2.4,.6,.86,.04,stone,.004)
 frente(.52,0,2.4,.33,4,grey,1,1.47,.76)
 for(let i=0;i<4;i++){
  const x=.55+i*.6;b(x,.355,.54,.012,1.54,.49,frosted)
  for(const xx of [x,x+.525])b(xx,.365,.015,.015,1.53,.52,steel)
  for(const y of [1.53,2.035])b(x,.365,.54,.015,y,.015,steel)
 }
 frente(0,1.45,.79,.58,2,grey,-1,0,2.22);frente(1.76,1.45,.82,.58,2,grey,-1,0,2.22)
 frente(2.58,1.45,.44,.58,1,grey,-1,0,2.22)
 group('Despensas y muebles existentes')
 // Muebles grises lisos y cubierta negra.
 frente(3.02,3.47,2.75,.56,6,grey,-1)
 for(const y of [.36,.62])b(3.023,3.443,2.744,.007,y,.003,black)
 // Cubierta continua con hueco real para la cubeta del lavaplatos.
 b(3.02,3.43,.35,.6,.86,.04,stone,.004);b(3.97,3.43,2.4,.6,.86,.04,stone,.004)
 b(3.37,3.43,.6,.08,.86,.04,stone,.004);b(3.37,3.93,.6,.1,.86,.04,stone,.004)
 b(5.81,1.86,.56,1.57,.01,.85,black)
 for(let i=0;i<3;i++)b(5.785,1.86+i*.523,.025,.519,.1,.755,grey,.003)
 b(5.77,1.86,.6,1.57,.86,.04,stone,.004)
 b(3.02,3.995,3.35,.025,.9,.64,stone)
 frente(3.02,3.68,3.35,.35,7,grey,-1,1.54,.70)
 b(6.02,1.86,.35,1.81,1.54,.7,grey,.003)
 b(3.04,3.66,3.30,.025,1.525,.012,glow)
 // Cubeta profunda, desagüe y grifería curvada.
 b(3.38,3.52,.58,.40,.70,.012,steel,.003)
 b(3.37,3.51,.012,.42,.70,.19,steel);b(3.958,3.51,.012,.42,.70,.19,steel)
 b(3.37,3.51,.6,.012,.70,.19,steel);b(3.37,3.918,.6,.012,.70,.19,steel)
 r(3.67,3.72,.713,.035,.002,black)
 tubo([[3.67,.9,3.98],[3.67,1.22,3.98],[3.67,1.32,3.86],[3.67,1.23,3.74]],.016,steel)
 r(3.75,3.97,.9,.02,.11,steel)
 b(4.93,3.46,.6,.54,.9,.014,black,.006)
 for(const x of [5.09,5.37])for(const z of [3.6,3.86]){
  r(x,z,.914,.098,.009,steel);r(x,z,.924,.073,.009,black)
  b(x-.115,z-.01,.23,.02,.934,.02,black,.003);b(x-.01,z-.115,.02,.23,.934,.02,black,.003)
 }
 for(let i=0;i<4;i++)r(4.99+i*.12,3.98,.916,.018,.012,steel)
 group('Lavaplatos y encimera')
 for(const [z,d,m] of [[0,.19,grey],[.19,1.03,steel],[1.22,.64,grey]]){
  b(5.77,z,.6,d,.0,2.24,m,.005)
  if(m===steel){
   b(5.68,z,.09,d,.03,1.92,m,.012)
   b(5.673,z+.51,.007,.008,.5,1.41,black);b(5.673,z,.007,d,.5,.008,black)
   for(const zz of [z+.46,z+.57])b(5.64,zz,.033,.018,.83,.72,steel,.007)
  }
  if(m===grey&&z){
   // Horno convencional inferior.
   b(5.74,z+.02,.035,.60,.62,.59,black,.005)
   b(5.72,z+.08,.025,.48,.68,.32,glass)
   b(5.69,z+.08,.045,.48,1.08,.023,steel,.006)
   for(const zz of [z+.12,z+.48]){const g=new T.CylinderGeometry(.022,.022,.01,16);g.rotateZ(Math.PI/2);add(g,5.712,1.16,zz,steel)}
   // Microondas superior: formato bajo, visor y botonera lateral propia.
   b(5.73,z+.02,.045,.60,1.40,.38,black,.005)
   b(5.707,z+.055,.015,.41,1.445,.28,glass)
   b(5.695,z+.485,.02,.11,1.43,.31,steel,.003)
   b(5.68,z+.498,.012,.084,1.64,.05,black,.002)
   for(const yy of [1.48,1.54,1.60])for(const zz of [z+.515,z+.555]){
    const g=new T.CylinderGeometry(.008,.008,.009,12);g.rotateZ(Math.PI/2);add(g,5.674,yy,zz,black)
   }
  }
 }
 for(let y=.21;y<2.2;y+=.20)b(5.755,0,.015,.19,y,.015,old)
 group('Cava, refrigerador y hornos')
 b(3.96,.83,.9,1.6,.855,.045,stone,.009)
 b(4.22,.86,.38,1.54,.07,.785,black,.004);b(4.25,.9,.32,1.46,0,.07,black)
 for(let i=0;i<12;i++)b(4.215,.9+i*.12,.39,.018,.08,.76,grey,.003)
 group('Isla 90 × 160')
 for(const x of [3.96,4.86])for(const z of [1.38,2.06]){
  r(x,z,.625,.195,.045,oak);r(x,z,.59,.165,.035,black)
  for(const a of [-.105,.105])for(const k of [-.105,.105])tubo([[x+a*1.35,.02,z+k*1.35],[x+a,.61,z+k]],.017,oak)
  for(const a of [-1,1]){tubo([[x-.135,.22,z+a*.135],[x+.135,.22,z+a*.135]],.009,oak);tubo([[x+a*.135,.22,z-.135],[x+a*.135,.22,z+.135]],.009,oak)}
 }
 group('Pisos')
 // Colgantes elevados, sobre el eje de la isla; altura inferior 2,10 m.
 for(const z of [1.12,2.13]){
  r(4.41,z,2.32,.004,R-2.32,black);r(4.41,z,2.11,.135,.21,ceramic,.06);r(4.41,z,2.108,.12,.003,glow)
 }
 group('Colgantes')
 // Objetos domésticos a escala, sin ocupar las circulaciones.
 planta(3.16,3.80,.90,.65)
 b(4.22,1.54,.38,.35,.90,.018,stone,.006);r(4.41,1.70,.92,.075,.15,ceramic,.055)
 b(4.16,3.85,.24,.025,.90,.34,oak,.016);r(4.55,3.82,.9,.06,.16,ceramic,.075)
 for(const [x,z] of [[4.32,1.61],[4.43,1.59],[4.49,1.70]])ball(x,z,1.09,.045,.045,.04,clay)
 group('Detalles de cocina')
 // Cielo existente a 2,34; nuevo volumen de cocina completo a 3,84 m.
 parent=new T.Group();parent.name='Cielo';scene.add(parent)
 b(0,0,3.02,2.03,H,.10,wall);b(2.43,2.17,.59,1.86,H,.10,wall)
 b(3.02,0,3.35,4.03,R,.12,wall)
 // Zócalo superior y dintel: banda acristalada perimetral sin cubierta a la antigua altura.
 for(const [x,z,w,d] of [[3.02,-.12,3.35,.12],[3.02,4.03,3.35,.12],[3.02,0,.12,4.03],[6.37,0,.12,4.03]]){
  b(x,z,w,d,H,.17,wall)
  b(x,z,w,d,R-.16,.16,wall)
  const alongX=w>d,len=alongX?w:d,panels=Math.ceil(len/.85),sill=H+.17,gh=R-.16-sill
  b(x,z,w,d,sill,.05,white);b(x,z,w,d,R-.21,.05,white)
  if(alongX)b(x,z+.05,w,.012,sill+.05,gh-.1,glass)
  else b(x+.05,z,.012,d,sill+.05,gh-.1,glass)
  for(let i=0;i<=panels;i++){
   if(alongX)b(x+Math.min(len-.045,i*len/panels),z,.045,d,sill,gh,white)
   else b(x,z+Math.min(len-.045,i*len/panels),w,.045,sill,gh,white)
  }
 }
 group('Ventanas altas perimetrales · elevación 1,50 m')
 for(const [x,z,y] of [[.8,1,H],[2.16,1,H],[3.5,3.1,R],[5.6,3.1,R]])r(x,z,y-.018,.045,.018,glow)
 group('Focos empotrados')
 scene.userData={...dimensiones,alturaPropuesta:R,ventanaLateral:ventana,distanciaMuroPatio:1.50,puerta:'Dimensiones provisionales hasta medir la hoja existente'}
 seleccionarPropuesta(scene,propuesta)
 return scene
}
