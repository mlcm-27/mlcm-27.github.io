(function(){
"use strict";

var root=document.documentElement,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var wrap=document.getElementById("loop"),cv=document.getElementById("loopcv"),bg=document.getElementById("loopbg");if(!wrap||!cv||!bg)return;var ctx=cv.getContext("2d"),bctx=bg.getContext("2d");
var list=wrap.querySelector(".stages"),cards=[].slice.call(wrap.querySelectorAll(".stage"));// clockwise: models, simulations, experiments, discovery loops
var W=0,H=0,dpr=1,cx=0,cy=0,R=0,ANG=[0,90,180,270],t0=performance.now(),running=false,visible=false,shown=-1;
var TRAVEL=1.7,REST=1.9,CYCLE=TRAVEL+REST;
function V(n){return getComputedStyle(root).getPropertyValue("--"+n).trim();}
function hex(h){var n=parseInt(h.slice(1),16);return [n>>16&255,n>>8&255,n&255];}
function rgba(h,a){var c=hex(h);return "rgba("+c[0]+","+c[1]+","+c[2]+","+a+")";}
function mix(a,b,t){var A=hex(a),B=hex(b);return "#"+[0,1,2].map(function(i){return Math.round(A[i]+(B[i]-A[i])*t).toString(16).padStart(2,"0");}).join("");}
function colOf(el){return getComputedStyle(el).getPropertyValue("--c").trim()||V("accent");}
function place(el,x,y,w){el.style.width=w+"px";el.style.left=Math.round(x)+"px";el.style.top=Math.round(y)+"px";}
var OVER=26,SOCK=[],PATHS=null,XI=0,XO=0;function socket(el,side){el.setAttribute("data-side",side);}
function layout(){W=wrap.getBoundingClientRect().width;if(!W)return;list.classList.add("placed");var h;
  if(W>=720){PATHS=null;var cw=Math.min(230,Math.max(170,(W-2*190)/2+OVER-8));R=Math.max(130,Math.min(200,(W-2*cw)/2+OVER-8));ANG=[0,90,180,270];
    socket(cards[0],"b","50%","100%");socket(cards[1],"l","0%","50%");socket(cards[2],"t","50%","0%");socket(cards[3],"r","100%","50%");
    cards.forEach(function(el){el.style.width=cw+"px";});
    var h0=cards[0].offsetHeight,h1=cards[1].offsetHeight,h2=cards[2].offsetHeight,h3=cards[3].offsetHeight;
    cx=W/2;cy=h0-OVER+R;var o=R-OVER;
    place(cards[0],cx-cw/2,cy-o-h0,cw);place(cards[1],cx+o,cy-h1/2,cw);place(cards[2],cx-cw/2,cy+o,cw);place(cards[3],cx-o-cw,cy-h3/2,cw);
    H=cy+o+h2;

    SOCK=[[cx,cy-R],[cx+R,cy],[cx,cy+R],[cx-R,cy]];}
  else{var lane=16,gap=14,cwm=W-lane;ANG=null;
    cards.forEach(function(el,i){socket(el,"l");el.style.height="";el.style.width=cwm+"px";});
    var y=0;cards.forEach(function(el){place(el,lane,y,cwm);y+=el.offsetHeight+gap;});H=y-gap;
    var xi=lane+22,xo=7;SOCK=cards.map(function(el){return [xi,parseFloat(el.style.top)+el.offsetHeight/2];});
    PATHS=SOCK.map(function(sk,k){var nx=SOCK[(k+1)%4],pts=[[sk[0],sk[1]]];
      if(k<3){pts.push([xi,nx[1]]);}else{var top=SOCK[0][1]-26,bot=sk[1]+26,r=(xi-xo)/2,mx=(xi+xo)/2;pts.push([xi,bot]);
        for(var i=0;i<=10;i++){var a2=Math.PI*i/10;pts.push([mx+Math.cos(a2)*r,bot+Math.sin(a2)*r]);}
        pts.push([xo,top]);for(i=0;i<=10;i++){var a3=Math.PI+Math.PI*i/10;pts.push([mx+Math.cos(a3)*r,top+Math.sin(a3)*r]);}pts.push([xi,nx[1]]);}
      return pts;});
    XI=xi;XO=xo;}

  cards.forEach(function(el,i){var x=SOCK[i][0]-parseFloat(el.style.left),y=SOCK[i][1]-parseFloat(el.style.top);el.style.setProperty("--sx",x+"px");el.style.setProperty("--sy",y+"px");});
  list.style.height=H+"px";dpr=Math.min(2.5,window.devicePixelRatio||1);[cv,bg].forEach(function(c){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);c.style.height=H+"px";});drawTrack();draw(performance.now());}
function easeIO(f){return f<.5?4*f*f*f:1-Math.pow(-2*f+2,3)/2;}
function state(now){if(reduce)return {k:0,s:0,dock:1};var t=((now-t0)/1000)%(CYCLE*4),k=Math.floor(t/CYCLE),l=t-k*CYCLE;
  if(l<REST){return {k:k,s:0,dock:Math.min(1,l/0.4,(REST-l)/0.4)};}return {k:k,s:easeIO((l-REST)/TRAVEL),dock:0};}

function alongPoly(pts,s){var L=[0];for(var i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));var d=s*L[L.length-1];for(i=1;i<pts.length;i++){if(d<=L[i]){var f=(d-L[i-1])/((L[i]-L[i-1])||1);return [pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f,s];}}var e=pts[pts.length-1];return [e[0],e[1],1];}
function along(k,s){if(PATHS)return alongPoly(PATHS[k],s);var q=pt(ANG[k]+90*s);return [q[0],q[1],s];var A=SOCK[k],B=SOCK[(k+1)%4],a0=ANG[k],e0=pt(a0),e1=pt(a0+90),l1=Math.hypot(A[0]-e0[0],A[1]-e0[1]),l2=R*Math.PI/2,l3=Math.hypot(B[0]-e1[0],B[1]-e1[1]),Lt=l1+l2+l3,d=s*Lt;
  if(d<l1){var f=d/l1;return [A[0]+(e0[0]-A[0])*f,A[1]+(e0[1]-A[1])*f,0];}
  if(d<l1+l2){var f2=(d-l1)/l2;var q=pt(a0+90*f2);return [q[0],q[1],f2];}
  var f3=(d-l1-l2)/l3;return [e1[0]+(B[0]-e1[0])*f3,e1[1]+(B[1]-e1[1])*f3,1];}
function pt(deg){var a=deg*Math.PI/180;return [cx+Math.sin(a)*R,cy-Math.cos(a)*R];}
function drawTrack(){if(!SOCK.length)return;var c=bctx;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);var faint=V("faint");c.setLineDash([2.5,6]);c.lineWidth=1.2;c.strokeStyle=rgba(faint,0.6);c.beginPath();
  if(PATHS){var top=SOCK[0][1]-26,bot=SOCK[3][1]+26,r=(XI-XO)/2,mx=(XI+XO)/2;c.moveTo(XI,top);c.lineTo(XI,bot);c.arc(mx,bot,r,0,Math.PI);c.lineTo(XO,top);c.arc(mx,top,r,Math.PI,2*Math.PI);}
  else c.arc(cx,cy,R,0,6.283);c.stroke();c.setLineDash([]);}
function draw(now){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);var cols=cards.map(colOf);
  if(!SOCK.length)return;var st=state(now),p=along(st.k,st.s),col=st.dock>0?cols[st.k]:mix(cols[st.k],cols[(st.k+1)%4],p[2]);

  var r=5.2-0.9*st.dock,gr=10+12*st.dock,g=ctx.createRadialGradient(p[0],p[1],0.5,p[0],p[1],gr);g.addColorStop(0,rgba(col,0.32+0.3*st.dock));g.addColorStop(1,rgba(col,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(p[0],p[1],gr,0,6.283);ctx.fill();
  var g2=ctx.createRadialGradient(p[0]-r*0.32,p[1]-r*0.38,r*0.08,p[0],p[1],r);g2.addColorStop(0,"#fff7ea");g2.addColorStop(0.5,col);g2.addColorStop(1,rgba(col,0.85));ctx.fillStyle=g2;ctx.beginPath();ctx.arc(p[0],p[1],r,0,6.283);ctx.fill();
  var on=st.dock>0.35?st.k:-1;if(on!==shown){shown=on;cards.forEach(function(el,i){el.classList.toggle("on",i===on);});}}
function tick(now){if(!visible||document.hidden){running=false;return;}draw(now);requestAnimationFrame(tick);}
function start(){if(running||reduce)return;running=true;requestAnimationFrame(tick);}
if("IntersectionObserver" in window)new IntersectionObserver(function(es){visible=es[es.length-1].isIntersecting;if(visible){layout();start();}}).observe(wrap);else visible=true;
var lastW=0;if("ResizeObserver" in window)new ResizeObserver(function(){var w=wrap.getBoundingClientRect().width;if(Math.abs(w-lastW)>0.5){lastW=w;cards.forEach(function(el){el.style.height="";});layout();}}).observe(wrap);else window.addEventListener("resize",layout);
document.addEventListener("mlcm-theme",function(){drawTrack();draw(performance.now());});window.addEventListener("hashchange",function(){setTimeout(layout,50);});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);setTimeout(layout,60);
})();
