import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {modelo,propuestas,seleccionarPropuesta} from './modelo.mjs'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
const scene=new T.Scene(), casa=modelo(), rig=new T.Group(),cam=new T.PerspectiveCamera(78,1,.025,40),ren=new T.WebGLRenderer({antialias:true})
ren.outputEncoding=T.sRGBEncoding
ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.05
ren.physicallyCorrectLights=true
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap
ren.xr.enabled=true
ren.xr.setReferenceSpaceType('local-floor')
ren.xr.setFramebufferScaleFactor(.85)
document.body.appendChild(ren.domElement)
rig.add(cam);scene.add(casa,rig)
scene.background=new T.Color(0xcddde3)
const pmrem=new T.PMREMGenerator(ren),environment=new RoomEnvironment()
scene.environment=pmrem.fromScene(environment,.04).texture
environment.dispose();pmrem.dispose()
scene.add(new T.HemisphereLight(0xe5f0ff,0xc5ab85,.75))
const sun=new T.DirectionalLight(0xfff1d6,3.2)
sun.position.set(-3,7,0);sun.target.position.set(4.5,0,2)
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:25})
sun.shadow.normalBias=.018;sun.shadow.bias=-.0002
scene.add(sun,sun.target)
for(const [x,z,y,power] of [[1.6,1.1,2.18,5],[4.41,1.12,2.12,8],[4.41,2.13,2.12,8],[4.5,3.6,1.50,4]]){
 const l=new T.PointLight(0xffdfaa,power,5,2);l.position.set(x,y,z);scene.add(l)
}
const lightBar=document.querySelector('#luz')
const luces=[['Mañana',[-3,5,-4],0xffecd0,2.8],['Mediodía',[2,10,0],0xfff4df,3.2],['Tarde',[9,5,7],0xffdcb5,2.6]]
luces.forEach(([name,p,color,intensity],i)=>{const button=document.createElement('button');button.textContent=name;button.onclick=()=>{sun.position.set(...p);sun.color.setHex(color);sun.intensity=intensity;[...lightBar.children].forEach(el=>el.classList.toggle('on',el===button))};lightBar.append(button);if(i===1)button.click()})
// Contacto difuso bajo los muebles
const cv=document.createElement('canvas');cv.width=cv.height=128
let ctx=cv.getContext('2d'),grad=ctx.createRadialGradient(64,64,5,64,64,64)
grad.addColorStop(0,'#0009');grad.addColorStop(1,'#0000');ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
let mat=new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false})
for(let [x,z,w,d] of [[4.41,1.63,1.6,2.6],[4.72,3.84,4.4,1.6],[6,2,1.8,5],[1.4,.25,4,1.4],[2.2,1.8,1.9,1.4],[.36,1.72,1.5,1.3],...[3.96,4.86].flatMap(x=>[1.38,2.06].map(z=>[x,z,.75,.75]))]){
let s=new T.Mesh(new T.PlaneGeometry(w,d),mat);s.rotation.x=-Math.PI/2;s.position.set(x,.002,z);casa.add(s)}
const views=[['Acceso',3.42,.32,4.55,2.36],['Jardín',2.97,2.88,5.2,1.96],['Lavaplatos',4.42,2.98,4.4,.2],['Hornos',5.35,1.04,3.6,2.03],['Despensa',2.89,1.02,.3,.94],['Planta',3.18,2,3.18,2],['Paso',3.64,1.05,5.5,1.6],['Ventana',5.15,2.65,7.35,2.65,-.24]]
const bar=document.querySelector('nav'),vr=document.querySelector('#vr'),hint=document.querySelector('small')
let idx=1,pitch,yaw,scan
const proposalBar=document.querySelector('#propuestas')
const ortho=new T.OrthographicCamera(-4,4,3,-3,.01,16)
ortho.position.set(3.18,9,2.18);ortho.rotation.x=-Math.PI/2
const toggle=document.querySelector('#toggle')
const cut=new T.Plane(new T.Vector3(0,-1,0),1.93)
ren.localClippingEnabled=true
if(!scanData){toggle.hidden=true;hint.textContent='Arrastra para mirar · WASD para moverte · P: cambiar propuesta · En VR, agarre para cambiar propuesta'}
else new GLTFLoader().parse(Uint8Array.from(atob(scanData),ch=>ch.charCodeAt(0)).buffer,'',result=>{
 scan=result.scene;scan.rotation.y=-Math.PI/2;scan.position.set(3.19,1.63,1.07)
 scan.traverse(m=>{if(m.isMesh)m.material=new T.MeshBasicMaterial({map:m.material.map,side:T.DoubleSide,clippingPlanes:[cut]})})
 scene.add(scan);scan.visible=false;toggle.disabled=false;toggle.textContent='Ver actual'
},()=>toggle.textContent='Escaneo no disponible')
function actualizarEstado(){
 const actual=!!scan?.visible
 document.querySelector('header span').textContent=actual?'Cocina · Actual':'Cocina · '+propuestas.find(p=>p.id===casa.userData.propuesta).nombre
 toggle.textContent=actual?'Ver propuesta':'Ver actual'
 for(const el of proposalBar.children){
  const selected=!actual&&el.dataset.propuesta===casa.userData.propuesta
  el.classList.toggle('on',selected);el.setAttribute('aria-pressed',String(selected))
 }
}
function cambiarPropuesta(id){
 seleccionarPropuesta(casa,id)
 if(scan)scan.visible=false
 casa.visible=true
 actualizarEstado()
}
function alternarPropuesta(){
 const next=propuestas.find(p=>p.id!==casa.userData.propuesta)
 cambiarPropuesta(next.id)
}
for(const {id,nombre} of propuestas){
 const el=document.createElement('button');el.textContent=nombre;el.dataset.propuesta=id
 el.onclick=()=>cambiarPropuesta(id);proposalBar.append(el)
}
actualizarEstado()
function compare(){
 if(!scan)return
 if(casa.visible&&[1,2,3,7].includes(idx))go(6)
 scan.visible=!scan.visible;casa.visible=!scan.visible
 actualizarEstado()
}
toggle.onclick=compare
function go(i,xr=ren.xr.isPresenting){
 if(scan?.visible&&[1,2,3,7].includes(i))compare()
 cut.constant=i===5?1.93:8
 idx=i;const [,x,z,a,b]=views[i],plan=i===5
 for(const name of ['Cielo','Entorno · patio abierto','Entorno · patiecito lateral','Techo bow window'])casa.getObjectByName(name).visible=!plan
 rig.position.set(x,0,z);rig.rotation.y=yaw=plan?0:Math.atan2(x-a,z-b)
 cam.position.set(0,xr?0:plan?Math.max(4,5/cam.aspect):1.6,0)
 cam.rotation.set(pitch=xr?0:plan?-Math.PI/2:(views[i][5]??-.06),0,0)
 ;[...bar.children].forEach((el,j)=>el.classList.toggle('on',i===j))
}
views.forEach(([name],i)=>{let el=document.createElement('button');el.textContent=name;el.onclick=()=>go(i);bar.append(el)})
function size(){if(ren.xr.isPresenting)return;cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
 let h=Math.max(3.12,3.65/cam.aspect)
 ortho.top=h;ortho.bottom=-h;ortho.right=h*cam.aspect;ortho.left=-ortho.right;ortho.updateProjectionMatrix();ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.setSize(innerWidth,innerHeight);if(idx===5)go(5)}
onresize=size;size();go(1)
let canvas=ren.domElement,drag=false,last
canvas.onpointerdown=e=>{drag=true;last=e;canvas.setPointerCapture(e.pointerId)}
canvas.onlostpointercapture=()=>drag=false
canvas.onpointermove=e=>{if(idx===5||!drag||ren.xr.isPresenting)return
 rig.rotation.y=yaw+=(e.clientX-last.clientX)*.004;cam.rotation.x=pitch=T.MathUtils.clamp(pitch+(e.clientY-last.clientY)*.004,-1.57,1.5);last=e}
onkeydown=e=>{if(ren.xr.isPresenting)return
 let k=e.key.toLowerCase()
 if(k==='p')alternarPropuesta();
 if(k==='c')compare();if(k===' '){go((idx+1)%5);e.preventDefault()}
 if('wasd'.includes(k)&&k.length===1){rig.translateZ(k==='w'?-.08:k==='s'?.08:0);rig.translateX(k==='a'?-.08:k==='d'?.08:0)}}
for(let i=0;i<2;i++){const c=ren.xr.getController(i);rig.add(c);c.addEventListener("squeeze",()=>i===0||!scan?alternarPropuesta():compare());c.addEventListener('select',()=>go(scan?.visible?({0:6,6:4,4:0}[idx]??0):(idx+1)%5,true))}
ren.xr.addEventListener('sessionend',()=>{size();go(idx)})
vr.onclick=async()=>{try{
 if(!navigator.xr||!await navigator.xr.isSessionSupported('immersive-vr'))throw Error('Abre esta página en el navegador de las Quest con WebXR.')
 const s=await navigator.xr.requestSession('immersive-vr',{requiredFeatures:['local-floor']})
 go(idx===5?0:idx,true);await ren.xr.setSession(s)
}catch(e){hint.textContent=e.message;go(idx)}}
ren.setAnimationLoop(()=>ren.render(scene,idx===5?ortho:cam))
