const $=s=>document.querySelector(s), cv=$('canvas'),g=cv.getContext('2d'),pic=$('#plate')
const pi=Math.PI,tau=pi*2,teal='#103777',rust='#103777',ink='#242529',gold='#6486ae'
const steps=[
["Cerebro", "Dos rutas", "Serotonina <br><i>y psilocina</i>", "La serotonina y la psilocina se parecen. ¿Cómo logran activar el mismo receptor en el cerebro?", "", "Corteza cerebral · Vista lateral", "Comenzar el recorrido"],
["Triptófano", "Ruta de la serotonina", "El <i>triptófano</i>", "Al comer, obtenemos triptófano. Algunas neuronas lo usan para fabricar serotonina.", "Fíjate en los dos anillos unidos. Juntos forman el indol.", "L-triptófano · C₁₁H₁₂N₂O₂", "Añadir el grupo –OH"],
["5-HTP", "Ruta de la serotonina", "Un nuevo <br><i>grupo –OH</i>", "Una enzima añade un oxígeno y un hidrógeno al triptófano. Así se forma el 5-HTP.", "El círculo marca el oxígeno del nuevo grupo –OH.", "5-hidroxitriptófano · C₁₁H₁₂N₂O₃", "Liberar CO₂"],
["Serotonina", "Ruta de la serotonina", "Nace la <br><i>serotonina</i>", "Otra enzima hace que el 5-HTP libere dióxido de carbono. Lo que queda es serotonina.", "También se llama 5-HT.", "Serotonina · C₁₀H₁₂N₂O", "Entrar en la sinapsis"],
["Sinapsis", "Comunicación neuronal", "El espacio <br><i>entre células</i>", "La neurona guarda serotonina en pequeñas bolsas llamadas vesículas. Cuando llega un impulso, la libera.", "Sigue los puntos azules. Representan la serotonina que viaja hacia otra célula.", "Terminal nerviosa y hendidura sináptica", "Explorar la otra ruta"],
["Psilocibina", "Ruta de la psilocina", "La <i>psilocibina</i>", "Algunos hongos producen psilocibina. En el cuerpo, unas enzimas le quitan una parte llamada fosfato.", "Así se forma la psilocina. ¿Ves los dos anillos que también tiene el triptófano?", "Psilocibina · C₁₂H₁₇N₂O₄P", "Comparar las moléculas"],
["Psilocina", "Psilocina y serotonina", "Dos <i>llaves</i>", "La psilocina y la serotonina comparten dos anillos. Mira qué cambia en los extremos.", "El grupo –OH cambia de lugar. En la psilocina también aparecen dos grupos –CH₃ junto al nitrógeno.", "Psilocina · C₁₂H₁₆N₂O", "Acercarse al receptor"],
["Receptor", "Reconocimiento molecular", "Un mismo <br><i>receptor</i>", "Imagina dos llaves distintas que abren la misma cerradura. Tanto la serotonina como la psilocina pueden activar el receptor 5-HT₂A.", "Elige una molécula para ver cómo encaja. El receptor es flexible y cada llave puede producir una respuesta distinta.", "Unión al receptor · Esquema sin escala", "Ver la señal celular"],
["Señal", "Dentro de la neurona", "La señal <br><i>continúa</i>", "Al activarse, el receptor cambia de forma y transmite la señal al interior de la célula.", "La proteína Gq puede iniciar una cadena de cambios que libera calcio dentro de la neurona.", "Activación de la vía Gq/11 · Esquema", "Volver al inicio"]
]
const names=['L-triptófano','5-HTP','Serotonina','Psilocibina','Psilocina']
const media={};let step=0,choice=4,time=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,previous=0,drag=null,theta=0,tilt=0
const clip=x=>Math.max(0,Math.min(x,1)),ease=x=>clip(x)**2*(3-2*clip(x))
function line(pts,color=gold,width=1,dash=[]){
 g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineWidth=width;g.strokeStyle=color;g.setLineDash(dash);g.stroke();g.setLineDash([])
}
function circle(x,y,r,fill,stroke,width=1){
 g.beginPath();g.arc(x,y,r,0,tau)
 if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke()}
}
function txt(t,x,y,size=19,c=ink,align='center',font='Georgia'){
 g.fillStyle=c;g.font=size+'px '+font;g.textAlign=align;g.textBaseline='middle';if(step===0||step===4){g.strokeStyle='#fff';g.lineWidth=6;g.lineJoin='round';g.strokeText(t,x,y)}
 g.fillText(t,x,y)
}
function pulse(x,y,t,c=teal){
 const r=(t%2)/2
 g.save();g.globalAlpha=1-r;circle(x,y,11+28*r,null,c,2);g.restore()
 circle(x,y,8,c,'white',2)
}
function brain(t){
 const x=242,y=165
 pulse(x,y,t)
 line([[x,y],[x-71,69],[28,69]],teal,1.3)
 txt('Corteza cerebral',28,50,23,teal,'left')
 line([[539,473],[604,565],[733,565]],ink)
 circle(539,473,4,ink);txt('Cerebelo',730,547,22,ink,'right')
}
const color={C:['#f6f6f3','#878681','#222120'],O:['#fde7d8','#be6b50','#663b32'],N:['#e7f2ff','#507fc0','#193b72'],H:['#fff','#faf6e9','#aa9b83'],P:['#ffe5a3','#db9e34','#79411a']}
function bead(x,y,r,k){
 const shades=color[k]
 const v=g.createRadialGradient(x-r*.32,y-r*.43,r*.06,x,y,r)
 v.addColorStop(0,shades[0]);v.addColorStop(.66,shades[1]);v.addColorStop(1,shades[2])
 circle(x,y,r,v,shades[2],.85)
 if(r>12){
  g.save();g.translate(x,y);g.clip()
  for(let pass=0;pass<2;pass++){
   g.rotate(pass?1.38:-.51);g.globalAlpha=pass?.39:.68
   for(let j=-r;j<=r;j+=2.4){
    let h=Math.sqrt(Math.max(0,r*r-j*j))
    line([[j,h*(pass?.43:.08)+Math.sin(j)*2],[j+1.4,h*.63],[j-1,h+2]],shades[2],.85)
   }
  }
  g.restore()
  g.beginPath();g.ellipse(x+.6,y-.4,r*.97,r*1.03,.34,0,tau)
  g.lineWidth=.65;g.strokeStyle=shades[2];g.stroke()
 }
}
function mol(id,x,y,scale,ay=0,ax=0,mark=-1){
 const m=models[id],r={H:.265,O:.46,N:.46,P:.55,C:.425}
 const p=m.atoms.map(([k,u,v,w])=>{
  const a=u*Math.cos(ay)+w*Math.sin(ay),b=w*Math.cos(ay)-u*Math.sin(ay)
  return [x+a*scale,y+(v*Math.cos(ax)-b*Math.sin(ax))*scale,b*Math.cos(ax)+v*Math.sin(ax),k]
 })
 renderAtoms(m,p,scale,r)
 if(mark>=0){
  const [a,b]=p[mark];circle(a,b,scale*.67,null,rust,2.3)
  if(id!==3&&mark===10&&step===2){
   const travel=1-ease((time-.37)/1.47)
   const xx=a-85*travel,yy=b-92*travel
   if(travel>.02){g.save();g.globalAlpha=travel;bead(xx,yy,scale*.44,'O');bead(xx-17,yy-28,scale*.26,'H');g.restore()}
  }
 }
}
function legend(phos){
 const items=[['C','Carbono'],['H','Hidrógeno'],['N','Nitrógeno'],['O','Oxígeno']]
 if(phos)items.push(['P','Fósforo'])
 const w=phos?142:166
 items.forEach(([k,s],i)=>{const x=380-(items.length*w)/2+12+i*w;bead(x,621,9,k);txt(s,x+17,621,18,ink,'left','Arial')})
}
function chemical(t){
 const id=step===6?choice:[0,0,1,2][step],a=theta+.32*Math.sin(t*.66),b=tilt+.2*Math.cos(t*.56)
 const f=step===1||step===6&&id===2?1:ease((t-.48)/1.34)
 const old=step===6?3:id-1
 if(f<1){g.save();g.globalAlpha=1-f;mol(old,380,320,old===3?51:59,a,b,old===3?14:old===1?13:-1);g.restore()}
 if(f>0){g.save();g.globalAlpha=f;mol(id,380,320,id===4?52:57,a,b,id===1||step===6&&id===2?10:id===4?13:-1);g.restore()}
 if(step!==1){
  txt(step===6&&id===2?'Serotonina   ·   –OH en C5':names[old]+'   →   '+names[id],380,59,31,teal)
  if(step===3||step===6&&id===4){
   g.save();g.globalAlpha=clip(f*2);let x=553+110*f,y=223-81*f
   if(step===3){line([[x-28,y],[x+28,y]],ink,6);bead(x,y,12,'C');for(let d of [-28,28])bead(x+d,y,13,'O');txt('CO₂',x,y+37,21,rust)}
   else{txt('+ fosfato',678,61,23,rust)}
   g.restore()
  }
 }else txt('Anillo de indol',380,60,28,teal)
 txt('Arrastra para girar',380,562,19,teal,'center','Arial');legend(false)
}
function synapse(t){
 const v=t%5
 if(v<2.25){
  const y=416+ease(v/2)*65
  g.save();g.globalAlpha=1-ease((v-1.9)/.35)
  circle(386,y,16,'#b5d9edcc',teal,1.8)
  for(let i=0;i<6;i++)circle(386+Math.sin(i)*9,y+Math.cos(i)*9,3,teal)
  g.restore()
 }
 for(let i=0;i<20;i++){
  let z=clip((v-1.98-i*.025)/2.5)
  if(z<=0)continue
  g.save();g.globalAlpha=clip((1-z)*5)
  circle(386+Math.sin(i*3.8)*z*163+Math.sin(z*11+i)*7,484+z*23+Math.sin(z*10+i)*4,3.8,teal,'#faf1d0');g.restore()
 }
 line([[269,362],[114,297],[20,297]],teal,1.5);circle(269,362,5,teal)
 txt('Vesícula',19,276,23,teal,'left')
 line([[461,496],[545,573],[734,573]],teal,1.5);circle(461,496,4,teal)
 txt('Hendidura sináptica',736,596,22,teal,'right')
}
function fungus(t){
 mol(3,493,300,37,theta+.28*Math.sin(t*.6),tilt+.15,14)
 txt('Psilocibina',494,51,32,teal)
 txt('Grupo fosfato',497,535,23,rust)
 legend(true)
}
function helix(x,y,dx,h,i){
 g.save();g.translate(x,y);g.transform(1,0,dx/h,1,0,0)
 const grad=g.createLinearGradient(-25,0,25,0)
 const palette=i%2?['#282725','#91908b','#fffefa','#565451']:['#434241','#afada9','#fffefa','#696762']
 palette.forEach((a,j)=>grad.addColorStop([0,.32,.55,1][j],a))
 for(let j=0;j<10;j++){
  const z=h*j/10
  g.beginPath();g.moveTo(-25,z+10);g.bezierCurveTo(-27,z-13,23,z+20,25,z+6)
  g.lineTo(25,z+h/10+6);g.bezierCurveTo(20,z+h/10+20,-25,z+h/10-12,-25,z+h/10+10)
  g.closePath();g.fillStyle=grad;g.fill();g.lineWidth=1;g.strokeStyle=palette[0];g.stroke()
  for(let k=-22;k<=22;k+=4)line([[k,z+9+k*.12],[k-5,z+h/10+2+k*.12]],'#24232077',.9)
 }
 g.restore()
}
function membrane(){
 for(let n=0;n<38;n++){
  let x=10+n*20,s=6*Math.sin(x/44)
  for(const dir of [1,-1]){
   let y=331-dir*83+s
   g.save();g.globalAlpha=clip(Math.min(x,760-x)/90)*.8
   for(let d of [-4,4]){
    const a=[]
    for(let j=0;j<10;j++)a.push([x+d+Math.sin(j*1.6+n)*2.2,y+dir*(j*7.2+8)])
    line(a,'#585650',3);line(a,'#eeece6',1.5)
   }
   const v=g.createRadialGradient(x-3,y-4,1,x,y,10)
   v.addColorStop(0,'#fffefa');v.addColorStop(1,'#a5a39e')
   circle(x,y,9.7,v,'#555451');g.restore()
  }
 }
}
function protein(t){
 const active=step===8, f=active?1:ease((t-.25)/2.55),on=active?ease(t/1.9):ease((t-2.3)/1.2)
 membrane()
 const rods=[[243,222,25,216],[299,211,-17,226],[360,230,-20,198],[433,227,13,203],[495,204,-27,236],[317,318,-2-32*on,140],[434,323,7+16*on,132]]
 for(let j=0;j<6;j++){
  const [a,b,c,d]=rods[j],[h,k,l,m]=rods[j+1],bottom=j%2===0
  const y=bottom?b+d:b,z=bottom?k+m:k,x=bottom?a+c:a,w=bottom?h+l:h
  const bend=bottom?Math.max(y,z)+42:Math.min(y,z)-48
  g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x,bend,w,bend,w,z)
  g.lineWidth=11;g.strokeStyle='#383733';g.stroke();g.lineWidth=7;g.strokeStyle='#c9c7bf';g.stroke()
 }
 rods.slice(0,5).forEach((a,i)=>helix(...a,i))
 g.beginPath();g.ellipse(384,270,65,78,0,0,tau);g.fillStyle='#171614bb';g.fill()
 mol(choice,382+Math.sin(t)*3,95+178*f,choice===4?12:13,.23+.32*f,.13)
 rods.slice(5).forEach((a,i)=>helix(...a,i+5))
 txt(names[choice],380,29,24,teal)
 txt('Exterior',53,179,21,ink,'left');txt('Interior',53,477,21,ink,'left')
 line([[510,258],[590,160],[709,160]],ink);circle(510,258,4,ink)
 txt('5-HT₂A',711,133,27,ink,'right')
 if(active){
  const v=ease((t-1.2)/1.5)
  g.save();g.translate(380,534-43*on+27*v)
  for(const [x,y,r] of [[-35,2,43],[26,0,29],[55,-29,21]]){
   const l=g.createRadialGradient(x-10,y-15,2,x,y,r)
   l.addColorStop(0,'#9dbce9');l.addColorStop(1,'#214880');circle(x,y,r,l,'#112f5d')
  }
  txt('Gq',-34,3,24,'white');g.restore()
  if(v>.2){
   for(let j=0;j<4;j++)pulse(531+38*j,544+Math.sin(j*11+t)*10,t+j*.35,rust)
   txt('Ca²⁺',591,597,25,rust)
  }
  txt('Vía Gq/11',381,620,23,teal)
 }else{
  line([[385,294],[546,512],[731,512]],rust,1.2,[4,3]);circle(385,294,4,rust)
  txt('Sitio de unión',728,539,23,rust,'right')
  txt(f<.97?'Aproximación':'Molécula unida',380,604,24,teal)
 }
}
function renderAtoms(m,p,scale,r){
 const list=[]
 for(const [i,j] of m.bonds){
  let a=p[i],b=p[j]
  for(let l=0;l<8;l++){
   let f=l/8,h=(l+1)/8
   const point=q=>[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q]
   list.push([a[2]+(b[2]-a[2])*(f+h)/2-.105,()=>{line([point(f),point(h)],'#353531',scale*.145);line([point(f),point(h)],'#e3e1dc',scale*.077)}])
  }
 }
 p.forEach(([a,b,z,k])=>list.push([z,()=>bead(a,b,r[k]*scale,k)]))
 list.sort((a,b)=>a[0]-b[0]).forEach(v=>v[1]())
}
// Proyección didáctica. Cada posición corresponde al índice del átomo en el
// modelo tridimensional. Los enlaces y los elementos proceden del mismo modelo.
const rings=[[373,0],[411,64],[359,117],[292,77],[223,116],[155,77],[155,0],[223,-39],[292,0]]
const tail=[[583,0],[511,-39],[443,0]]
const sideH=[[517,-85,1],[481,-73,1],[446,43,1],[475,30,1]]
const ringH=[[462,72],[367,162],[223,162],[113,102]]
const flat={
 2:[...tail,...rings.slice(0,7),[90,-38],...rings.slice(7),
    [620,-34],[624,27],...sideH,...ringH,[50,-13],[223,-86]],
 4:[[647,32],[583,0],[607,-68],...tail.slice(1),...rings.slice(0,8),[223,-104],rings[8],
    [645,78],[692,24],[680,65,1],[575,-102],[648,-89],[629,-35,1],
    ...sideH,...ringH,[114,-25],[192,-131]]
}
let shared=false
const core={2:[0,1,2,3,4,5,6,7,8,9,11,12],4:[1,3,4,5,6,7,8,9,10,11,12,14]}
function compare(t){
 for(const id of [2,4]){
  const ps=id===4, base=ps?475:150
  const m=models[id],p=m.atoms.map(([k],i)=>{
   const [x,y,z=0]=flat[id][i]
   return [x,base+y*.92,z,k]
  })
  txt(names[id],36,base-115,30,ink,'left')
  const reveal=ease(t/.9)
  if(shared){
   g.save();g.lineCap='round';g.globalAlpha=.16+.09*reveal
   g.beginPath()
   for(const [a,b] of m.bonds)if(core[id].includes(a)&&core[id].includes(b)){
    g.moveTo(p[a][0],p[a][1]);g.lineTo(p[b][0],p[b][1])
   }
   g.strokeStyle=teal;g.lineWidth=62;g.stroke()
   g.restore()
  }
  if(!shared){
   const groups=ps?[[13,30],[0,15,16,17],[2,18,19,20]]:[[10,23],[0,13,14]]
   for(const group of groups){
    const avg=d=>group.reduce((sum,i)=>sum+p[i][d],0)/group.length
    const [x,y]=p[group[0]]
    const [u,v]=p[group[1]]
    g.save();g.translate(avg(0),avg(1))
    const small=group.length===2
    g.beginPath()
    g.ellipse(0,0,small?52:group.length===3?57:61,small?32:group.length===3?46:53,small?Math.atan2(v-y,u-x):group.length===3?1.45:group[0]===2?.79:-.48,0,tau)
    g.fillStyle='#10377712';g.fill()
    g.strokeStyle=teal;g.lineWidth=2;g.globalAlpha=.45+.45*reveal;g.stroke()
    g.restore()
   }
  }
  renderAtoms(m,p,46,{H:.246,O:.46,N:.46,C:.425})
  if(!shared){
   txt(ps?'–OH en C4':'–OH en C5',38,base+32,21,teal,'left')
   txt(ps?'Dos grupos –CH₃':'Dos hidrógenos',722,base+129,24,teal,'right')
  }
 }
 line([[36,322],[724,322]],'#10377755',1)
}
function draw(){
 g.clearRect(0,0,760,660)
 if(step===0)brain(time)
 else if(step===4)synapse(time)
 else if(step===5)fungus(time)
 else if(step>=7)protein(time)
 else if(step===6&&choice===-1)compare(time);else chemical(time)
}
function frame(now){
 if(!paused&&!drag&&now-previous>32){time+=Math.min(.1,(now-previous)/1000);previous=now;draw()}
 requestAnimationFrame(frame)
}
function reset(){
 time=paused?3.8:0;theta=tilt=0;draw()
}
function toggle(v){
 paused=v;$('#stop').textContent=paused?'▶':'Ⅱ';$('#stop').setAttribute('aria-label',paused?'Reproducir animación':'Pausar animación')
}
function btn(title,fn,el){
 const b=document.createElement('button');b.textContent=title;b.onclick=fn;el.append(b);return b
}
const tabs=steps.map((s,i)=>{
 const b=btn('',()=>show(i),$('#steps'))
 b.innerHTML='<b>'+(i+1)+'</b><span>'+s[0]+'</span>';b.setAttribute('aria-label','Paso '+(i+1)+' · '+s[0]);return b
})
function switchChoice(id){
 choice=id
 $('#focus').hidden=id!==-1
 shared=false
 $('#focus').textContent='Ver lo que comparten'
 Array.from($('.choices').children).forEach((b,j)=>b.setAttribute('aria-pressed',String((step===6?[-1,2,4]:[2,4])[j]===id)))
 $('.caption em').textContent=id===-1?'Diferencias marcadas en azul':step===6&&id===2?steps[3][5]:steps[step][5]
 cv.setAttribute('aria-label',$('.caption em').textContent);if(id===-1)cv.setAttribute('aria-label',steps[6][4]);if(step===6)cv.style.cursor=id===-1?'default':'grab'
 reset()
}
function show(n){
 if(document.body.classList.contains('reading'))location.hash='atlas';step=n;let s=steps[n]
 $('.kicker').textContent='0'+(n+1)+' / 09   ·   '+s[1]
 $('h1').innerHTML=s[2];$('#body').textContent=s[3];$('#note').textContent=s[4]
 $('#go').innerHTML=s[6]+' <span>'+(step===8?'↺':'→')+'</span>'
 $('#before').disabled=n===0;$('#after').disabled=n===8
 tabs.forEach((b,i)=>b.setAttribute('aria-current',n===i?'step':'false'))
 const file={0:'b139',4:'407c',5:'hongo'}[n]
 pic.hidden=!file;if(file)pic.src=media[file]||file+'.webp'
 pic.alt=({0:'Ilustración lateral del cerebro humano',4:'Vesículas de una terminal nerviosa frente a otra célula',5:'Hongos ilustrados con fines educativos'})[n]||''
 pic.style.cssText=n===5?'width:38%;height:62%;top:19%;left:0':''
 cv.setAttribute('aria-label',s[5]);cv.style.cursor=[1,2,3,5,6].includes(n)?'grab':'default'
 $('.choices').replaceChildren()
 if(n===6)btn("Comparar",()=>switchChoice(-1),$(".choices"))
 if(n>=6)for(const k of [2,4])btn(names[k],()=>switchChoice(k),$('.choices'))
 switchChoice(n===6?-1:n>=7&&choice===2?2:4)
 for(const q of ['article','#figure']){const a=$(q);a.classList.remove('enter');void a.offsetWidth;a.classList.add('enter')}
 if(window.scrollY>5)window.scrollTo(0,0)
}
$('#focus').onclick=()=>{
 shared=!shared
 $('#focus').textContent=shared?'Ver las diferencias':'Ver lo que comparten'
 $('.caption em').textContent=shared?'En azul, la estructura compartida':'Diferencias marcadas en azul'
 cv.setAttribute('aria-label',shared?'Los dos anillos y la cadena con nitrógeno coinciden.':steps[6][4])
 reset()
}
$('#go').onclick=()=>show((step+1)%9)
$('#before').onclick=()=>show(Math.max(0,step-1));$('#after').onclick=()=>show(Math.min(8,step+1))
$('#again').onclick=()=>{toggle(false);reset()};$('#stop').onclick=()=>toggle(!paused)
cv.onpointerdown=e=>{
 if(choice===-1||![1,2,3,5,6].includes(step))return
 cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,theta,tilt]
}
cv.onpointermove=e=>{if(drag){theta=drag[2]+(e.clientX-drag[0])*.013;tilt=drag[3]-(e.clientY-drag[1])*.013;draw()}}
cv.onlostpointercapture=()=>drag=null
const dialog=$('dialog')
$('#close').onclick=()=>dialog.close()
$('#index').onclick=()=>{
 $('h2').textContent='Índice';$('#content').replaceChildren()
 steps.forEach((s,i)=>btn('0'+(i+1)+'   ·   '+s[0]+'  —  '+s[1],()=>{dialog.close();show(i)},$('#content')))
 dialog.showModal()
}
$('#refs').onclick=()=>{$('h2').textContent='Fuentes y método';$('#content').innerHTML=$('#sources').innerHTML;dialog.showModal()}
document.addEventListener('keydown',e=>{
 if(dialog.open||document.body.classList.contains("reading"))return
 if(e.key==='ArrowLeft'&&step)show(step-1)
 if(e.key==='ArrowRight'&&step<8)show(step+1)
})
function resize(){
 const d=Math.max(1,Math.min(devicePixelRatio,2))
 cv.width=760*d;cv.height=660*d;g.setTransform(d,0,0,d,0,0);draw()
}
window.onresize=resize
resize();toggle(paused);show(location.hash==="#comparar"?6:0);requestAnimationFrame(frame)
window.addEventListener("hashchange",()=>show(location.hash==="#comparar"?6:0))
