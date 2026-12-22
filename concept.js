let menu=document.getElementById('menu'),mast=menu.closest('header')
function openNav(yes){menu.setAttribute('aria-expanded',yes);menu.firstChild.textContent=yes?'Close':'Menu';mast.classList.toggle('open',yes)}
menu.onclick=()=>openNav(!mast.classList.contains('open'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mast.classList.contains('open')){openNav(false);menu.focus()}})
document.addEventListener('click',e=>{if(!mast.contains(e.target))openNav(false)})

const navEl=mast.querySelector('nav')
if(navEl&&navEl.compareDocumentPosition(menu)&Node.DOCUMENT_POSITION_FOLLOWING){
 const anchor=document.createComment('nav')
 navEl.before(anchor)
 const mobileNav=matchMedia('(max-width:900px)')
 function arrange(){if(mobileNav.matches)menu.after(navEl);else anchor.after(navEl);openNav(false)}
 mobileNav.addEventListener('change',arrange);arrange()
}

const poster=document.getElementById('poster')
if(poster){
 const canvas=poster.querySelector('canvas'),ctx=canvas.getContext('2d')

// The print screen is fixed in space. Each depth sample controls one ink dot.
const N=180,depth=new Float32Array(N*N),inkMap=new Float32Array(N*N)
const {sin,cos,sqrt,min,max,PI}=Math
let rx,ry,rz,sx,sy,sz,tx,ty,zoom
function camera(x,y,z,scale,bob){
 rx=cos(x);ry=cos(y);rz=cos(z)
 sx=sin(x);sy=sin(y);sz=sin(z)
 zoom=scale;tx=90;ty=90+bob
}
function project(x,y,z){
 const a=x*ry+z*sy,c=z*ry-x*sy,b=y*rx-c*sx,d=c*rx+y*sx
 const k=zoom*355/(355-d)
 return [tx+(a*rz-b*sz)*k,ty+(b*rz+a*sz)*k,d,k]
}
function sphere(p,r,white=0){
 const a=p[0],b=p[1],c=p[2]
 r*=p[3]
 const y0=max(0,Math.floor(b-r)),y1=min(N,Math.ceil(b+r))
 for(let y=y0;y<y1;y++){
  const dy=y+.5-b,rr=r*r-dy*dy
  if(rr<=0)continue
  const l=sqrt(rr),x1=min(N,Math.ceil(a+l))
  for(let x=max(0,Math.floor(a-l));x<x1;x++){
   const dx=x+.5-a,t=rr-dx*dx
   if(t<0)continue
   const dz=sqrt(t),h=c+dz/p[3],i=y*N+x
   if(h<=depth[i])continue
   depth[i]=h
   const shine=max(0,(-.6*dx-.68*dy+.46*dz)/r)
   inkMap[i]=max(.025,1.025-.98*shine-.1*dz/r-white)
  }
 }
}
function bond(a,b,r,shade=.69){
 const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=sqrt(dx*dx+dy*dy)
 if(l<.1)return
 const nx=dx/l,ny=dy/l,bright=(nx-ny)*.29
 r*=.5*(a[3]+b[3])
 const left=max(0,Math.floor(min(a[0],b[0])-r)),right=min(N,Math.ceil(max(a[0],b[0])+r))
 const bot=min(N,Math.ceil(max(a[1],b[1])+r))
 for(let y=max(0,Math.floor(min(a[1],b[1])-r));y<bot;y++){
  const v=y+.5-a[1]
  let x0=left,x1=right
  if(Math.abs(ny)>.15){
   const mid=a[0]+v*nx/ny,w=r/Math.abs(ny)
   x0=max(left,Math.floor(mid-w));x1=min(right,Math.ceil(mid+w))
  }
  for(let x=x0;x<x1;x++){
   const u=x+.5-a[0],d=(u*ny-v*nx)/r
   if(d*d>1)continue
   const f=(u*nx+v*ny)/l
   if(f<0||f>1)continue
   const i=y*N+x,k=sqrt(1-d*d),h=a[2]+dz*f+r*k
   if(h<=depth[i])continue
   depth[i]=h
   inkMap[i]=shade<0?.04:max(.1,shade+.3-.43*k+bright*d)
  }
 }
}
function molecule(t){
 camera(.69*cos(t*1.08)+.15,.93*sin(.88*t),-.72+t*.41,1.01,3*sin(t*1.7))
 const point=(i,r)=>project(r*cos(i*PI/3+.16),r*sin(i*PI/3+.16),0)
 for(let i=0;i<6;i++){
  const a=point(i,45),b=point(i,76)
  bond(a,b,4.2);bond(a,point(i+1,45),4.65)
  if(i%2===1)bond(point(i,32.5),point(i+1,32.5),2.6)
  sphere(a,15.8);sphere(b,9.9)
 }
}
function model(t){
 camera(.34*sin(t*1.35),.78*sin(t*1.04),-.04+.17*sin(t*1.1),1.04,3*sin(t*1.52))
 let last=[]
 for(let j=0;j<3;j++){
  let row=[],count=[3,4,2][j]
  for(let k=0;k<count;k++){
   const d=k-(count-1)/2
   const p=project((j-1)*56,d*38,5*cos(k*2+j))
   row.push(p)
   for(let i=0;i<last.length;i++){
    const a=last[i]
    if(Math.abs(i/(last.length-1)-k/(count-1))>.69)continue
    bond(a,p,1.78,.72)
    let f=(t*1.13-j*.44)%2.4
    if(f<0)f+=2.4
    if(f<1&&i===Math.round(k*(last.length-1)/(count-1)))sphere(a.map((u,n)=>u+(p[n]-u)*f),3.5)
   }
   sphere(p,j===2?13.5:11.2)
  }
  last=row
 }
}
function lattice(t){
 camera(-.57+.16*sin(t*1.37),.54+t*.70,.18*sin(t*1.05),.95,2.4*sin(t*1.5))
 for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++){
  let a=x*46,b=y*46,c=z*46,p=project(a,b,c)
  const lit=.68+.003*p[2]
  if(x<1)bond(p,project(a+46,b,c),2.05,lit)
  if(y<1)bond(p,project(a,b+46,c),2.05,lit)
  if(z<1)bond(p,project(a,b,c+46),2.05,lit)
  sphere(p,(x+y+z)%2?8.35:11.85,max(0,-.003*p[2]))
 }
}
// Project glass and ceramic surfaces from rings around the vessel axis.
function triangle(A,B,C,s0,s1,s2){
 const ax=A[0],ay=A[1],ux=B[0]-ax,uy=B[1]-ay,vx=C[0]-ax,vy=C[1]-ay
 const det=ux*vy-uy*vx
 if(Math.abs(det)<.0001)return
 const x0=max(0,Math.floor(min(ax,B[0],C[0]))),x1=min(N,Math.ceil(max(ax,B[0],C[0])))
 const y1=min(N,Math.ceil(max(ay,B[1],C[1])))
 for(let y=max(0,Math.floor(min(ay,B[1],C[1])));y<y1;y++){
  const dy=y+.5-ay
  for(let x=x0;x<x1;x++){
   const dx=x+.5-ax,u=(dx*vy-dy*vx)/det,v=(dy*ux-dx*uy)/det
   if(u<0||v<0||u+v>1)continue
   const i=y*N+x,h=A[2]+u*(B[2]-A[2])+v*(C[2]-A[2])
   if(h<=depth[i])continue
   depth[i]=h;inkMap[i]=s0+u*(s1-s0)+v*(s2-s0)
  }
 }
}
function flask(t){
 const tilt=.16+.29*cos(t*1.33), yaw=.81*sin(t*1.2),lift=3*sin(t*1.62)
 camera(-.31+.12*cos(t),yaw,tilt,.965,lift-1)
 const rings=[[0,-67,1],[15,-69,1],[16,-72,.85],[23,-72,.15],[24,-70,.41],[24,-65,.75],[19,-63,.95],[19,-24,1],[20,-19,1],[59,50,1],[60,55,1],[57,60,.88],[52,61,.84],[0,61,.9]]
 let prev
 for(let j=0;j<rings.length;j++){
  const [r,h,k]=rings[j],row=[]
  for(let i=0;i<=64;i++){
   const a=i*PI/32,c=sin(a+yaw),gloss=Math.exp(-((c+.48)**2)*6),shine=Math.exp(-((c-.85)**2)*180)
   const p=project(r*sin(a),h,r*cos(a))
   p.push(j<=2?k:max(.055,k*(1-.94*gloss-.6*shine)))
   row.push(p)
   if(i&&prev){
    const l=row[i-1],b=prev[i],a=prev[i-1]
    triangle(a,b,p,a[4],b[4],p[4]);triangle(a,l,p,a[4],l[4],p[4])
   }
  }
  prev=row
 }
 const level=104+lift
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const i=y*N+x
  if(depth[i]===-500)continue
  const h=y-level+sin(x*.09+t*3)*1.35+.035*(x-90)*sin(2*t)
  if(h>0){
   inkMap[i]=h<2?.23:h<6?.69:.99
   if((inkMap[i-5]===0||inkMap[i+5]===0)&&h>6)inkMap[i]=.25
  }
 }
 for(let j=0;j<6;j++){
  const y=-7+8.7*j,r=21+.56*(y+18)
  let prev
  for(let k=0;k<8;k++){
   const a=.26+k*(j%2?.035:.067),p=project(r*sin(a),y,r*cos(a))
   if(prev)bond(prev,p,1.46,p[1]>level?-.19:.94)
   prev=p
  }
 }
 for(let j=0;j<8;j++){
  const phase=(t*.55+j*.317)%1
  const y=level+37*(1-phase),x=85-32*tilt+sin(j*5.13+2*phase)*18
  sphere([x,y,119,1],(2+j%4)*sin(phase*PI),.46)
 }
 for(let j=0;j<3;j++){
  const f=(t*.42+j*.333)%1
  sphere([77*sin(tilt)+84-15*f+8*cos(j*3+t),ty-55-f*29,125,1],5*sin(PI*f))
 }
}
// Two rigid links reach for a sample. Joint angles follow the wrist target.
function robot(t){
 const ease=(a,b)=>{const s=max(0,min(1,(t-a)/(b-a)));return s*s*(3-2*s)}
 const descend=ease(.04,.78),close=ease(.78,1.06),lift=ease(1.07,1.92),swing=ease(1.34,2.28)
 camera(-.21,-.34+.16*sin(1.25*t),0,.996,-2)
 const bx=-36,by=28,sampleX=39,sampleY=23.5
 const wristX=sampleX-5+5*descend-17*swing,wristY=sampleY-38-27*(1-descend)-36*lift
 let baseAngle=-.13+.16*descend+.29*swing
 function point(x,y,z=0){
  return project(bx+(x-bx)*cos(baseAngle)-z*sin(baseAngle),y,(x-bx)*sin(baseAngle)+z*cos(baseAngle))
 }
 function quad(a,b,c,d,l,r=l){
  triangle(a,b,c,l,r,r);triangle(a,c,d,l,r,l)
 }
 // Turned parts are defined by radius, axial distance and surface tone.
 function drum(x,y,side,profile){
  let last
  for(const [r,z,tone] of profile){
   const row=[]
   for(let j=0;j<=32;j++){
    const angle=j*PI/16,u=r*cos(angle),v=r*sin(angle)
    const p=side?point(x+u,y+v,z):point(x+u,y+z,v)
    const n=side?.71*cos(angle)+.68*sin(angle):.88*cos(angle)-.26*sin(angle)
    p.push(tone<0?-tone:min(1,max(.045,tone+.47*n)))
    row.push(p)
    if(j&&last)quad(last[j-1],last[j],p,row[j-1],last[j-1][4],last[j][4])
   }
   last=row
  }
 }
 function joint(x,y,r,d){
  drum(x,y,true,[[0,-d,-.95],[r,-d,.73],[r,d-2,.73],[r-2,d,-.79],[r*.73,d,-.88],[r*.67,d+1,.6],[r*.65,d+2,-.21],[r*.36,d+2,-.29],[r*.32,d+3,-.96],[0,d+3,-.96]])
 }
 function link(x,y,u,v,r,s,d){
  const len=Math.hypot(u-x,v-y),nx=(y-v)/len,ny=(u-x)/len
  const p=(f,w,z)=>point(x+f*(u-x)+w*nx,y+f*(v-y)+w*ny,z)
  quad(p(0,-r,d),p(0,r,d),p(1,s,d),p(1,-s,d),r<4?.8:.25,r<4?1:.76)
  for(const sign of [-1,1])quad(p(0,r*sign,-d),p(0,r*sign,d),p(1,s*sign,d),p(1,s*sign,-d),sign>0?.96:.26)
  quad(p(.2,-.43*r,d+.35),p(.2,-.07*r,d+.35),p(.83,-.07*s,d+.35),p(.83,-.43*s,d+.35),.89)
 }
 drum(bx,0,false,[[0,65,-1],[26,65,.78],[26,58,.78],[24,56,-.32],[17,56,-.4],[17,53,.59],[21,52,.82],[21,46,.86],[14,38,.52],[11,30,.5],[0,30,-.55]])
 const dx=wristX-bx,dy=wristY-by,l=Math.hypot(dx,dy)
 const dist=(l*l+71**2-65**2)/(2*l),h=sqrt(71**2-dist**2)
 const ex=bx+(dist*dx+h*dy)/l,ey=by+(dist*dy-h*dx)/l
 link(bx,by,ex,ey,15,10,9)
 link(ex,ey,wristX,wristY,11,7,7)
 joint(bx,by,17,14);joint(ex,ey,15,13);joint(wristX,wristY,10,9)
 // A narrow hydraulic actuator follows the lower link.
 const px=ex+(wristX-ex)*.28,py=ey+(wristY-ey)*.28
 bond(point(bx+14,by,0),point(px,py,0),2.2,.95)
 bond(point(bx+14,by,0),point(bx+14+(px-bx-14)*.56,by+(py-by)*.56,0),4.7,.62)
 drum(wristX,wristY,false,[[6,6,.7],[6,14,.51],[11,14,-.23],[11,20,.74],[0,20,-.97]])
 const gap=15.7-5.5*close
 for(const sign of [-1,1]){
  const x=wristX+sign*gap
  link(wristX+6*sign,wristY+18,x,wristY+28,2.6,2.3,3)
  link(x,wristY+27,x,wristY+40,2,2,3)
  joint(x,wristY+28,3.3,3.5)
 }
 // The water molecule rests on its hydrogens until the jaws grip the oxygen.
 const pose=baseAngle
 baseAngle=.03
 drum(sampleX,0,false,[[0,58,-.9],[17,58,.75],[17,54,.75],[15,53,-.25],[11,53,-.25],[11,47,.7],[24,47,-.65],[25,46,.8],[25,43,-.09],[0,43,-.09]])
 const held=close>=1
 if(held)baseAngle=pose
 const x=held?wristX:sampleX,y=held?wristY+38:sampleY
 const oxygen=point(x,y)
 for(const sign of [-1,1]){
  const hydrogen=point(x+sign*17.5,y+13.5)
  bond(oxygen,hydrogen,2.1,.84)
  sphere(hydrogen,6,.07)
 }
 sphere(oxygen,8.15,.14)
}
const shapes=[molecule,model,flask,lattice,robot]
const pool=Array.from({length:16200},()=>[0,0,0])
const tones=Float32Array.from({length:257},(_,i)=>{const c=i/256;return .808*sqrt(c)+.36*c**6})
let count=0
function render(index,t){
 depth.fill(-500);inkMap.fill(0)
 shapes[index](t)
 count=0
 for(let y=1;y<N-1;y++)for(let x=1+(y&1);x<N-1;x+=2){
  const j=y*N+x
  const shade=(inkMap[j]*4+inkMap[j+1]+inkMap[j-1]+inkMap[j+N]+inkMap[j-N])*.125
  if(shade<.02)continue
  const p=pool[count++]
  p[0]=x+.5;p[1]=y+.5;p[2]=tones[min(256,Math.round(shade*256))]
 }
 return pool.slice(0,count)
}

 const play=document.getElementById('play')
 const motion=matchMedia('(prefers-reduced-motion:reduce)')
 let visible=false,paused=false,ink=getComputedStyle(poster).getPropertyValue('--print')
 const canRun=()=>visible&&!paused&&!document.hidden&&!motion.matches
 // Split both shapes along the same axis so nearby dots travel together.
 function pair(a,b,pairs,axis=0){
  if(a.length===1){pairs.push([a[0],b[0]]);return}
  const sort=(u,v)=>u[axis]-v[axis]||u[1-axis]-v[1-axis]
  a.sort(sort);b.sort(sort)
  let n=a.length>>1
  pair(a.slice(0,n),b.slice(0,n),pairs,1-axis)
  pair(a.slice(n),b.slice(n),pairs,1-axis)
 }
 function expand(a,n){
  return Array.from({length:n},(_,i)=>{
   let pos=Math.floor(i*a.length/n),v=a[pos]
   return pos===Math.floor((i-1)*a.length/n)?[v[0],v[1],0]:v
  })
 }
 // Reuse antialiased dots at quarter-pixel positions.
 let raster,stamps
 function prepare(){
  const size=canvas.width
  raster=ctx.createImageData(size,size)
  const rgb=parseInt(ink.trim().slice(1),16)
  const pixels=raster.data
  for(let i=0;i<pixels.length;i+=4){pixels[i]=rgb>>16;pixels[i+1]=(rgb>>8)&255;pixels[i+2]=rgb&255}
  stamps=[]
  for(let q=0;q<=Math.ceil(size*1.24/45);q++){
   for(let dy=0;dy<4;dy++)for(let dx=0;dx<4;dx++){
    let r=q/4,arr=[],limit=Math.ceil(r+1)
    for(let y=-limit;y<=limit;y++)for(let x=-limit;x<=limit;x++){
     let a=r+.5-Math.sqrt((x+.5-dx/4)**2+(y+.5-dy/4)**2)
     if(a>0)arr.push((x+y*size)*4,Math.round(Math.min(1,a)*255))
    }
    stamps.push(new Int32Array(arr))
   }
  }
 }
 function paintMotion(points){
  if(!raster)prepare()
  const width=canvas.width,scale=width/45,bytes=raster.data
  for(let i=3;i<bytes.length;i+=4)bytes[i]=0
  for(let j=0;j<points.length;j++){
   const p=points[j]
   let x=p[0],y=p[1],radius=p[2]
   if(pressure>.002){
    const dx=x-pointerX,dy=y-pointerY,q=(dx*dx+dy*dy)/800
    if(q<1){
     const push=pressure*(1-q)*(1-q)
     x+=push*(dx*.36-dy*.18+1.55*sin(j*17))
     y+=push*(dy*.36+dx*.18+1.55*cos(j*29))
     radius*=1-.4*push
    }
   }
   const r=Math.round(radius*scale)
   if(r<1)continue
   x=Math.round(x*scale);y=Math.round(y*scale)
   if(x<0||y<0||x>=width*4||y>=width*4)continue
   const at=((x>>2)+(y>>2)*width)*4+3
   const dot=stamps[16*r+(x&3)+4*(y&3)]
   for(let i=0;i<dot.length;i+=2){
    const pos=at+dot[i]
    bytes[pos]=Math.max(bytes[pos],dot[i+1])
   }
  }
  ctx.putImageData(raster,0,0)
 }
 let pointerX=90,pointerY=90,pressure=0,hover=0
 let index=location.hash==="#automation"?shapes.indexOf(robot):0,frame=0,previous=0,elapsed=0,travel=null
 let current=render(index,0)
 function resize(){
  const size=min(760,Math.ceil(canvas.clientWidth*max(1.32,devicePixelRatio)))
  if(!size||size===canvas.width)return
  raster=null;canvas.width=canvas.height=size
  paintMotion(current)
 }
 let duration=840
 function turn(dir,automatic=false){
  duration=automatic?2520:840
  index=(index+dir+shapes.length)%shapes.length
  elapsed=0
  if(!canRun()){
   travel=null;current=render(index,0);paintMotion(current)
   return
  }
  const from=current.map(p=>p.slice()),to=render(index,0)
  const n=max(from.length,to.length)
  travel=[]
  pair(expand(from,n),expand(to,n),travel)
  current=Array.from({length:n},()=>[0,0,0])
 }
 function tick(now){
  frame=requestAnimationFrame(tick)
  const dt=now-previous
  if(dt<31)return
  elapsed+=min(68,dt)
  previous=now
  pressure+=(hover-pressure)*(1-Math.exp(-dt/96))
  if(travel){
   const u=min(1,elapsed/duration),t=u*u*(3-2*u),wave=4*t*(1-t)
   for(let i=0;i<travel.length;i++){
    const a=travel[i][0],b=travel[i][1],v=current[i]
    v[0]=a[0]+t*(b[0]-a[0])+.23*wave*(a[1]-b[1])
    v[1]=a[1]+t*(b[1]-a[1])+.23*wave*(b[0]-a[0])
    v[2]=(a[2]+t*(b[2]-a[2]))*(1-.25*wave)
   }
   if(u===1){travel=null;elapsed=0}
  }else if(elapsed>=7000){
   turn(1,true);return
  }else current=render(index,elapsed/3000)
  paintMotion(current)
 }
 function sync(){
  const run=canRun()
  poster.classList.toggle('still',!run)
  if(run&&!frame){previous=performance.now();frame=requestAnimationFrame(tick)}
  if(!run){
   cancelAnimationFrame(frame);frame=0
   pressure=hover=0
   if(motion.matches){travel=null;elapsed=0;current=render(index,0)}
   paintMotion(current)
  }
 }
 play.onclick=()=>{
  paused=!paused
  play.classList.toggle('paused',paused)
  play.setAttribute('aria-label',paused?'Resume artwork':'Pause artwork')
  sync()
 }
 poster.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||!canRun())return
  const box=canvas.getBoundingClientRect()
  pointerX=(e.clientX-box.left)*N/box.width
  pointerY=(e.clientY-box.top)*N/box.height
  hover=1
 })
 poster.addEventListener('pointerleave',()=>hover=0)
 window.addEventListener('hashchange',()=>{
  if(location.hash!=='#automation')return
  poster.scrollIntoView({block:'center',behavior:'instant'})
  index=shapes.indexOf(robot)
  elapsed=0;travel=null;current=render(index,0)
  paintMotion(current)
 })
 poster.onclick=()=>turn(1)
 poster.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}
 }
 new ResizeObserver(resize).observe(canvas)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(poster)
 document.addEventListener('visibilitychange',sync)
 window.addEventListener('pagehide',()=>{visible=false;sync()})
 window.addEventListener('pageshow',()=>{visible=poster.getBoundingClientRect().bottom>0&&poster.getBoundingClientRect().top<innerHeight;sync()})
 motion.addEventListener('change',sync)
 document.addEventListener('mlcm-theme',()=>{raster=null;ink=getComputedStyle(poster).getPropertyValue('--print'); paintMotion(current)})
 resize();sync()

}
