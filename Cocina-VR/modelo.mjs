import * as T from 'three'
import {mergeBufferGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export function modelo(){
const scene=new T.Group(), H=2.34, oak=0xc69059, dark=0x303635, wall=0xfff6e4, quartz=0xf9f5e9, sage=0x78938b, steel=0xb6bdbc, walnut=0x774c36, black=0x202528
let parts=[]
function add(g,x,y,z,c){
 if(g.index)g=g.toNonIndexed()
 g.deleteAttribute('uv');g.translate(x,y,z)
 const a=[],col=new T.Color(c).convertSRGBToLinear()
 for(let i=0;i<g.attributes.position.count;i++)a.push(col.r,col.g,col.b)
 g.setAttribute('color',new T.Float32BufferAttribute(a,3));parts.push(g)
}
function group(name){
 let m=new T.Mesh(mergeBufferGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.78}))
 m.name=name;scene.add(m);parts=[]
}
// Metros. Esquina del horno actual (despensa futura) = 0,0. Z crece hacia el jardín.
function b(x,z,w,d,y,h,c){add(new T.BoxGeometry(w,h,d),x+w/2,y+h/2,z+d/2,c)}
function r(x,z,y,rad,h,c,top=rad){add(new T.CylinderGeometry(top,rad,h,32),x,y+h/2,z,c)}
function ball(x,z,y,w,d,h,c){add(new T.SphereGeometry(1,16,10).scale(w,h,d),x,y,z,c)}
for(const [x,z,w,d] of [[0,0,3.02,2.03],[3.02,0,3.35,4.03],[2.43,2.17,.59,1.86]]){
 b(x,z,w,d,-.09,.08,0xa39c90)
 for(let i=0;i<w;i+=1.2)for(let j=0;j<d;j+=.6)b(x+i,z+j,Math.min(1.2,w-i)-.004,Math.min(.6,d-j)-.004,-.012,.012,[0xd7cfc0,0xdcd4c6,0xd9d2c4][Math.round(i*5+j*5+i/.6)%3])
}
group('Porcelanato')
b(0,-.12,3.02,.12,0,H,wall);b(3.86,-.12,2.51,.12,0,H,dark)
b(3.02,-.12,.84,.12,2.1,H-2.1,wall)
b(6.37,-.12,.12,4.27,0,H,wall);b(2.43,4.03,3.94,.12,0,H,wall)
b(-.12,0,.12,2.03,0,H,wall)
b(0,2.03,.79,.14,0,H,wall);b(1.76,2.03,1.26,.14,0,H,wall);b(.79,2.03,.97,.14,2.12,H-2.12,wall)
b(2.91,0,.11,2.03,H-.24,.24,walnut)
for(let [x,z,w] of [[3.02,-.07,.84],[.79,2.07,.97]]){
 b(x,z,w,.045,0,2.1,walnut)
 for(let i=0;i<5;i++)b(x+.085,z-.005,w-.17,.055,.16+i*.39,.31,0xc3d8d9)
 b(x+w-.07,z-.02,.035,.1,.95,.2,steel)
}
b(0,.65,.035,.72,0,2.1,steel);b(.035,.7,.01,.62,.22,1.73,0xcfe1dd)
b(2.43,2.17,.09,1.86,0,.9,wall);b(2.43,2.17,.09,1.86,2.22,H-2.22,wall)
for(let z of [2.17,3.08,3.97])b(2.43,z,.08,.06,.9,1.32,dark)
b(2.4,2.17,.39,1.86,.87,.03,quartz)
group('Muros y vanos')
b(.79,2.17,1.64,1.86,-.1,.08,0xa7ad88)
b(.69,2.17,.1,1.86,0,H,wall);b(.79,4.03,1.64,.1,0,H,wall)
r(1.99,3.37,0,.21,.49,0xbf7049,.3)
for(let i=0;i<21;i++)ball(1.99+.24*Math.cos(i*3),3.37+.24*Math.sin(i*3),.56+i*.047,.15,.13,.3,[0x587249,0x91aa70,0x426854][i%3])
group('Jardín')
function front(x,z,w,d,n,c,side=1,y=.1,h=.76){
 b(x,z,w,d,y,h,dark)
 for(let i=0;i<n;i++){
 let a=x+i*w/n+.004,t=z+(side>0?d:-.02)
 b(a,t,w/n-.008,.02,y+.005,h-.01,c)
 b(a+w/n*.25,t+(side>0?.02:-.02),w/n*.5,.02,y+Math.min(h-.055,1),.015,black)
 }}
front(0,0,.52,.59,1,walnut,1,0,2.23)
front(.52,0,2.4,.55,4,walnut);b(.52,0,2.4,.6,.86,.04,dark)
front(.52,0,2.4,.33,4,walnut,1,1.47,.76)
for(let i=0;i<4;i++)b(.55+i*.6,.352,.54,.012,1.54,.49,0xa7b5ab)
front(0,1.45,.79,.58,2,sage,-1,0,2.22);front(1.76,1.45,.82,.58,2,sage,-1,0,2.22)
front(2.58,1.45,.44,.58,1,wall,-1,0,2.22)
group('Despensas y mesón existente')
front(3.02,3.47,2.75,.56,6,sage,-1)
b(3.02,3.43,3.35,.6,.86,.04,quartz)
b(5.81,1.86,.56,1.61,.01,.85,dark)
for(let i=0;i<3;i++)b(5.79,1.86+i*.53,.02,.522,.1,.755,sage)
b(5.77,1.86,.6,1.57,.86,.04,quartz)
front(3.02,3.68,3.35,.35,7,wall,-1,1.52,.72)
b(6.02,1.86,.35,1.81,1.52,.72,wall)
b(3.04,3.69,3.3,.025,1.508,.012,0xffdf94)
b(3.37,3.51,.6,.42,.9,.01,steel);b(3.4,3.54,.54,.36,.91,.004,0x647375)
r(3.67,3.96,.9,.022,.34,steel);b(3.65,3.73,.04,.25,1.21,.04,steel);r(3.67,3.74,1.15,.02,.07,steel)
b(4.93,3.46,.6,.54,.9,.014,black)
for(let x of [5.09,5.37])for(let z of [3.6,3.86]){r(x,z,.914,.105,.005,steel);r(x,z,.919,.096,.004,dark)}
group('Lavaplatos y encimera')
for(let [z,d,c] of [[0,.19,oak],[.19,1.03,steel],[1.22,.64,oak]]){
 b(5.77,z,.6,d,0,2.24,c)
 if(c===steel){b(5.68,z,.09,d,0,1.92,c);b(5.67,z+.51,.01,.009,.49,1.43,dark);b(5.67,z,.01,d,.48,.01,dark)}
 if(c===oak&&z)for(let y of [.62,1.25]){b(5.74,z+.02,.035,.6,y,.59,black);b(5.71,z+.08,.045,.48,y+.46,.025,steel);b(5.73,z+.09,.01,.46,y+.06,.32,0x40484a)}
}
for(let y=.21;y<2.2;y+=.2)b(5.75,0,.02,.19,y,.02,walnut)
group('Cava, refrigerador y hornos')
b(3.96,.83,.9,1.6,.855,.045,oak)
b(4.22,.86,.38,1.54,.07,.785,sage);b(4.25,.9,.32,1.46,0,.07,dark)
for(let i=0;i<12;i++)b(4.215,.9+i*.12,.39,.018,.08,.76,0x536f66)
group('Isla 90 × 160')
for(let x of [3.96,4.86])for(let z of [1.38,2.06]){
 r(x,z,.625,.195,.045,oak);r(x,z,.59,.165,.035,black)
 for(let a of [-.105,.105])for(let k of [-.105,.105])r(x+a,z+k,0,.015,.59,dark)
 r(x,z,.19,.155,.013,dark)
}
group('Pisos')
r(4.41,1.63,1.84,.006,H-1.84,dark);r(4.41,1.63,1.67,.22,.18,0xb96c3f,.05);r(4.41,1.63,1.665,.21,.005,0xffe6ab)
group('Colgante')
b(0,0,6.37,2.03,H,.09,wall);b(3.02,2.03,3.35,2,H,.09,wall);b(2.43,2.17,.59,1.86,H,.09,wall)
for(let x of [.8,2.16,3.45,5.3])for(let z of x>3?[1,3]:[1])r(x,z,H-.015,.063,.015,0xfffada)
group('Cielo')
return scene}
