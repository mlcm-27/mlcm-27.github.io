(function(){
"use strict";
var root=document.documentElement,reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
var cv=document.getElementById("cv"),ctx=cv.getContext("2d"),banner=document.getElementById("banner"),hint=document.getElementById("hint")||{classList:{add:function(){},remove:function(){}}},hits=document.getElementById("hits"),labelsEl=document.getElementById("labels");
function isDark(){var t=root.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;}
function hex2(h){var n=parseInt(h.slice(1),16);return [n>>16&255,n>>8&255,n&255];}
function mixc(a,b,t){return [Math.round(a[0]+(b[0]-a[0])*t),Math.round(a[1]+(b[1]-a[1])*t),Math.round(a[2]+(b[2]-a[2])*t)];}
function css(c,a){return "rgba("+c[0]+","+c[1]+","+c[2]+","+(a==null?1:a)+")";}
function tone(h,f){var c=hex2(h);return css(f>=0?mixc(c,[255,248,236],f):mixc(c,[24,14,18],-f));}
var DARK=false,C={},SPR={};
function setPalette(){DARK=isDark();SPR={};
  C=DARK?{sky:"#1b1730",cloud:"#3a2f4a",cloud2:"#2c2540",mtn:"#1f5a5e",mtnL:"#2d7774",mtnD:"#16403f",ridge:"#3f8c87",mesa:"#3b2c3e",plain:"#5a3a2e",plain2:"#6a4430",plain3:"#7a4a2a",patch:"#8a5a34",
      adobe:"#a86a3e",adobeS:"#6e3f28",adobeT:"#c18256",win:"#2a1810",shrub:"#3a3b2a",shrubL:"#56563a",shadow:"rgba(10,6,14,.38)",
      pad:"#3f7a52",padL:"#5a9a66",fruit:"#c23a6e",cholla:"#5d7a56",yucca:"#4f6f45",bloom:"#e8dcc0",chile:"#c42a22",chileL:"#e05a44",stem:"#5f7a3a",wood:"#5a3a26",
      turq:"#2f9c96",turqL:"#5cc4bb",matrix:"#4a3a30",glass:"rgba(190,220,235,.35)",glassE:"rgba(200,230,240,.8)",steel:"#9aa3b6",steelD:"#6a7286",joint:"#e0743a",zia:"#e9e4f2",
      C:"#a3a1b0",O:"#e0553f",H:"#efe8e0",N:"#6f8fe6",Si:"#e2b25e",Cu:"#4fa0c0",Al:"#c8cfda",P:"#e89a4c",Pb:"#9aa0b6",I:"#a57ae0",Cs:"#4fc0b4",agave:"#4f7f78",agaveD:"#2f5a54",bond:"#8a7e80",cell:"#c9c0cc",liq:["#2a9a96","#e8a92e","#d4577a"]}
    :{sky:"#f6dba8",cloud:"#f0a64e",cloud2:"#fbe8c4",mtn:"#1f8a86",mtnL:"#38a39a",mtnD:"#16706e",ridge:"#5cbab0",mesa:"#d9a27a",plain:"#e9a24a",plain2:"#e38a36",plain3:"#d9702a",patch:"#f2c070",
      adobe:"#e3913f",adobeS:"#a8522a",adobeT:"#f0aa5c",win:"#6a2e16",shrub:"#8a4a22",shrubL:"#a8602c",shadow:"rgba(120,50,20,.28)",
      pad:"#4f8a5a",padL:"#7fae72",fruit:"#c23a6e",cholla:"#6f8a5a",yucca:"#5f7f4a",bloom:"#f6ecd2",chile:"#c0281f",chileL:"#e8553e",stem:"#5f8a3a",wood:"#7a4a2a",
      turq:"#2a9a96",turqL:"#6cc7bf",matrix:"#6b4a3a",glass:"rgba(230,245,250,.45)",glassE:"rgba(80,130,150,.75)",steel:"#7d8798",steelD:"#4d5666",joint:"#e0743a",zia:"#c42a22",
      C:"#4c4a58",O:"#d4452f",H:"#f7f2ea",N:"#4f74d6",Si:"#e2b25e",Cu:"#3f8fb0",Al:"#c3cad6",P:"#e08a3c",Pb:"#5b5f73",I:"#8a5cc6",Cs:"#3fa89e",agave:"#5f8f86",agaveD:"#3f6a64",bond:"#b9a594",cell:"#4a4458",liq:["#2a9a96","#e8a92e","#d4577a"]};}
function sprite(h){var k=h+(DARK?"d":"l");if(SPR[k])return SPR[k];var c=document.createElement("canvas"),S=48;c.width=c.height=S;var g=c.getContext("2d"),b=hex2(h),gr=g.createRadialGradient(S*0.36,S*0.32,S*0.04,S*0.5,S*0.5,S*0.5);
  gr.addColorStop(0,css(mixc(b,[255,250,240],0.55)));gr.addColorStop(0.38,css(b));gr.addColorStop(0.82,css(mixc(b,[40,20,20],DARK?0.45:0.3)));gr.addColorStop(1,css(mixc(b,[30,15,15],DARK?0.6:0.45)));
  g.fillStyle=gr;g.beginPath();g.arc(S/2,S/2,S/2-0.5,0,Math.PI*2);g.fill();SPR[k]=c;return c;}


var W=1,H=1,dpr=1,s=1,ox=0,oy=0,mobile=false;
function layout(){mobile=W<760;s=Math.max(W/1600,H/900);ox=W/2-800*s;oy=H-900*s;}
function X(x){return ox+x*s;}function Y(y){return oy+y*s;}

var RA={H:0.2,C:0.34,N:0.33,O:0.32,Si:0.42,P:0.4,Al:0.42,Cu:0.4,Pb:0.47,I:0.45,Cs:0.5};
function mol(atoms,cut,scale,tilt,unitA,bonds){var pxA=scale/(unitA||1);var P=[],B=[],cx=0,cy=0,cz=0,ca=Math.cos(tilt),sa=Math.sin(tilt),mr=0;atoms.forEach(function(a){cx+=a[1];cy+=a[2];cz+=a[3];});cx/=atoms.length;cy/=atoms.length;cz/=atoms.length;
  atoms.forEach(function(a){var x=a[1]-cx,y=a[2]-cy,z=a[3]-cz,p={x:x*scale,y:(y*ca-z*sa)*scale,z:(y*sa+z*ca)*scale,r:RA[a[0]]*pxA,el:a[0]};mr=Math.max(mr,Math.hypot(p.x,p.y,p.z));P.push(p);});
  for(var i=0;i<atoms.length;i++)for(var j=i+1;j<atoms.length;j++){var o1=atoms[i],o2=atoms[j],d=Math.hypot(o1[1]-o2[1],o1[2]-o2[2],o1[3]-o2[3]),lim=(o1[0]==="H"||o2[0]==="H")?1.25:cut;if(d<lim)B.push([i,j]);}
  if(bonds)B=bonds.map(function(x){return x.slice();});return {P:P,B:B,mr:mr||1};}
function M_silicate(){var A=[["Si", 3.222, 0.0, 0.0], ["Si", 1.611, 2.791, 0.0], ["Si", -1.611, 2.791, 0.0], ["Si", -3.222, 0.0, 0.0], ["Si", -1.611, -2.791, 0.0], ["Si", 1.611, -2.791, 0.0], ["O", 2.27, 1.311, 0.0], ["O", 0.0, 2.621, 0.0], ["O", -2.27, 1.311, 0.0], ["O", -2.27, -1.311, 0.0], ["O", -0.0, -2.621, 0.0], ["O", 2.27, -1.311, 0.0], ["O", 4.141, 0.0, 1.334], ["O", 4.141, 0.0, -1.334], ["O", 2.07, 3.586, 1.334], ["O", 2.07, 3.586, -1.334], ["O", -2.07, 3.586, 1.334], ["O", -2.07, 3.586, -1.334], ["O", -4.141, 0.0, 1.334], ["O", -4.141, 0.0, -1.334], ["O", -2.07, -3.586, 1.334], ["O", -2.07, -3.586, -1.334], ["O", 2.07, -3.586, 1.334], ["O", 2.07, -3.586, -1.334]],B=[[0, 6], [0, 11], [0, 12], [0, 13], [1, 7], [1, 6], [1, 14], [1, 15], [2, 8], [2, 7], [2, 16], [2, 17], [3, 9], [3, 8], [3, 18], [3, 19], [4, 10], [4, 9], [4, 20], [4, 21], [5, 11], [5, 10], [5, 22], [5, 23]];return mol(A,0,19,1.0,1,B);}

function M_water(){var a=[],R=2.62,O=[],i;for(i=0;i<6;i++){var t=i*Math.PI/3;O.push([R*Math.cos(t),R*Math.sin(t),i%2?0.33:-0.33]);}
  var hb=[];for(i=0;i<6;i++){var o=O[i],n=O[(i+1)%6],u=[n[0]-o[0],n[1]-o[1],n[2]-o[2]],ul=Math.hypot(u[0],u[1],u[2]);u=u.map(function(v){return v/ul;});
    var rad=[o[0]/R,o[1]/R,0],zs=i%2?1:-1,p=[rad[0]*0.45,rad[1]*0.45,zs*0.9],d=p[0]*u[0]+p[1]*u[1]+p[2]*u[2];p=[p[0]-d*u[0],p[1]-d*u[1],p[2]-d*u[2]];var pl=Math.hypot(p[0],p[1],p[2]);p=p.map(function(v){return v/pl;});
    var th=104.5*Math.PI/180,h1=[o[0]+0.96*u[0],o[1]+0.96*u[1],o[2]+0.96*u[2]],h2=[o[0]+0.96*(Math.cos(th)*u[0]+Math.sin(th)*p[0]),o[1]+0.96*(Math.cos(th)*u[1]+Math.sin(th)*p[1]),o[2]+0.96*(Math.cos(th)*u[2]+Math.sin(th)*p[2])];
    a.push(["O",o[0],o[1],o[2]]);a.push(["H",h1[0],h1[1],h1[2]]);a.push(["H",h2[0],h2[1],h2[2]]);}
  var m=mol(a,0,22,0.9);m.hb=[];for(i=0;i<6;i++)m.hb.push([i*3+1,((i+1)%6)*3]);return m;}
function M_caps(){var A=[["C", -4.163, 0.207, 3.009], ["O", -4.767, 0.989, 1.989], ["C", -4.466, 0.669, 0.691], ["C", -3.626, -0.376, 0.296], ["C", -3.374, -0.628, -1.065], ["C", -2.441, -1.743, -1.464], ["N", -1.063, -1.332, -1.323], ["C", -0.324, -1.646, -0.203], ["O", -0.73, -2.375, 0.695], ["C", 1.052, -1.004, -0.21], ["C", 1.84, -1.315, 1.061], ["C", 3.181, -0.579, 1.141], ["C", 4.187, -1.036, 0.082], ["C", 5.516, -0.358, 0.27], ["C", 6.07, 0.465, -0.635], ["C", 7.401, 1.18, -0.535], ["C", 8.259, 0.808, 0.678], ["C", 7.173, 2.693, -0.565], ["C", -3.97, 0.19, -2.034], ["C", -4.814, 1.233, -1.653], ["C", -5.057, 1.466, -0.299], ["O", -5.884, 2.493, 0.074]],B=[[0, 1], [1, 2], [2, 3], [3, 4, 2], [4, 5], [5, 6], [6, 7], [7, 8, 2], [7, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 14, 2], [14, 15], [15, 16], [15, 17], [4, 18], [18, 19, 2], [19, 20], [20, 21], [20, 2, 2]];return mol(A,0,15,0.25,1,B);}
function M_c60(){var p=(1+Math.sqrt(5))/2,base=[[0,1,3*p],[1,2+p,2*p],[p,2,2*p+1]],V=[],seen={};base.forEach(function(b){for(var q=0;q<8;q++){var v=[b[0]*(q&1?-1:1),b[1]*(q&2?-1:1),b[2]*(q&4?-1:1)];for(var c=0;c<3;c++){var w=[v[c%3],v[(c+1)%3],v[(c+2)%3]],k=w.map(function(z){return z.toFixed(3);}).join();if(!seen[k]){seen[k]=1;V.push(w);}}}});
  return mol(V.map(function(v){return ["C",v[0]*0.71,v[1]*0.71,v[2]*0.71];}),1.6,16,0.4);}
function M_vitc(){var A=[["O", -3.765, 0.362, -0.736], ["C", -2.585, 0.699, -0.002], ["C", -1.551, -0.414, -0.18], ["O", -2.192, -1.654, 0.199], ["C", -0.284, -0.214, 0.666], ["O", 0.587, -1.349, 0.418], ["C", 1.782, -0.911, -0.068], ["O", 2.729, -1.599, -0.403], ["C", 1.763, 0.555, -0.126], ["O", 2.798, 1.349, -0.526], ["C", 0.569, 0.942, 0.303], ["O", 0.15, 2.234, 0.455]],B=[[0, 1], [1, 2], [2, 3], [2, 4], [4, 5], [5, 6], [6, 7, 2], [6, 8], [8, 9], [8, 10, 2], [10, 11], [10, 4]];return mol(A,0,17,0.3,1,B);}
function M_caff(){var A=[["C", -3.168, -1.243, 0.0], ["N", -2.216, -0.162, -0.0], ["C", -2.511, 1.176, -0.0], ["N", -1.419, 1.914, -0.0], ["C", -0.399, 1.011, -0.0], ["C", -0.855, -0.272, -0.0], ["C", 0.004, -1.404, 0.0], ["O", -0.417, -2.557, 0.0], ["N", 1.358, -1.056, -0.0], ["C", 2.338, -2.124, -0.0], ["C", 1.869, 0.259, -0.0], ["O", 3.086, 0.467, 0.0], ["N", 0.943, 1.303, 0.0], ["C", 1.387, 2.685, 0.0]],B=[[0, 1], [1, 2], [2, 3, 2], [3, 4], [4, 5, 2], [5, 6], [6, 7, 2], [6, 8], [8, 9], [8, 10], [10, 11, 2], [10, 12], [12, 13], [5, 1], [12, 4]];return mol(A,0,17,0.25,1,B);}
function M_gluc(){var A=[["O", -3.454, 0.276, -0.449], ["C", -2.421, -0.347, 0.317], ["C", -1.091, -0.315, -0.453], ["O", -0.677, 1.041, -0.733], ["C", 0.278, 1.578, 0.169], ["O", -0.255, 1.6, 1.481], ["C", 1.6, 0.778, 0.12], ["O", 2.502, 1.306, -0.872], ["C", 1.356, -0.698, -0.223], ["O", 2.372, -1.531, 0.361], ["C", -0.016, -1.146, 0.272], ["O", -0.194, -2.542, 0.011]],B=[[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [4, 6], [6, 7], [6, 8], [8, 9], [8, 10], [10, 11], [10, 2]];return mol(A,0,20,0.4,1,B);}
function M_benz(){var A=[["C", -1.286, 0.54, -0.0], ["C", -0.175, 1.384, -0.0], ["C", 1.111, 0.844, -0.0], ["C", 1.286, -0.54, -0.0], ["C", 0.175, -1.384, -0.0], ["C", -1.111, -0.844, 0.0], ["H", -2.288, 0.961, 0.0], ["H", -0.312, 2.462, 0.0], ["H", 1.976, 1.501, 0.0], ["H", 2.288, -0.961, 0.0], ["H", 0.312, -2.462, -0.0], ["H", -1.976, -1.501, 0.0]],B=[[0, 1], [1, 2, 2], [2, 3], [3, 4, 2], [4, 5], [5, 0, 2], [0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11]];return mol(A,0,22,0.9,1,B);}
function M_co2(){return mol([["O",-1.16,0,0],["C",0,0,0],["O",1.16,0,0]],0,26,0.3,1,[[0,1,2],[1,2,2]]);}
function M_nh3(){var A=[["N", -0.0, 0.0, -0.296], ["H", 0.868, 0.359, 0.099], ["H", -0.745, 0.572, 0.099], ["H", -0.123, -0.932, 0.099]],B=[[0, 1], [0, 2], [0, 3]];return mol(A,0,30,0.6,1,B);}
function M_perov(){var a=[],i,j,k;for(i=0;i<2;i++)for(j=0;j<2;j++)for(k=0;k<2;k++)a.push(["Cs",i*2-1,j*2-1,k*2-1]);a.push(["Pb",0,0,0]);[[0,0,-1],[0,0,1],[0,-1,0],[0,1,0],[-1,0,0],[1,0,0]].forEach(function(f){a.push(["I",f[0],f[1],f[2]]);});
  var m=mol(a,1.05,46,0,3.2);m.box=[];for(i=0;i<8;i++)for(j=i+1;j<8;j++){var d=Math.abs((i>>2)-(j>>2))+Math.abs(((i>>1)&1)-((j>>1)&1))+Math.abs((i&1)-(j&1));if(d===1)m.box.push([i,j]);}
  m.B=m.B.filter(function(b){return a[b[0]][0]==="Pb"||a[b[1]][0]==="Pb";});return m;}
function M_cell(){var a=[],i,j,k;for(i=0;i<2;i++)for(j=0;j<2;j++)for(k=0;k<2;k++)a.push(["Cu",i*2-1,j*2-1,k*2-1]);[[0,0,-1],[0,0,1],[0,-1,0],[0,1,0],[-1,0,0],[1,0,0]].forEach(function(f){a.push(["Al",f[0],f[1],f[2]]);});
  a.push(["P",0,0,0]);[[0.296,0.296,0.296],[-0.296,-0.296,0.296],[-0.296,0.296,-0.296],[0.296,-0.296,-0.296]].forEach(function(q){a.push(["O",q[0],q[1],q[2]]);});
  var m=mol(a,0.6,44,0,3.0);m.box=[];for(i=0;i<8;i++)for(j=i+1;j<8;j++){var d=Math.abs((i>>2)-(j>>2))+Math.abs(((i>>1)&1)-((j>>1)&1))+Math.abs((i&1)-(j&1));if(d===1)m.box.push([i,j]);}
  m.B=m.B.filter(function(b){return a[b[0]][0]==="P"||a[b[1]][0]==="P";});return m;}
function rot(q,a){var ca=Math.cos(a),sa=Math.sin(a),x=q.x*ca+q.z*sa,z=-q.x*sa+q.z*ca,t=0.32,y=q.y*Math.cos(t)-z*Math.sin(t),z2=q.y*Math.sin(t)+z*Math.cos(t);return [x,y,z2];}


function poly(pts,fill){ctx.beginPath();ctx.moveTo(X(pts[0][0]),Y(pts[0][1]));for(var i=1;i<pts.length;i++)ctx.lineTo(X(pts[i][0]),Y(pts[i][1]));ctx.closePath();ctx.fillStyle=fill;ctx.fill();}
function capsule(x,y,w,h,fill){var r=h/2;ctx.beginPath();ctx.moveTo(X(x+r),Y(y));ctx.lineTo(X(x+w-r),Y(y));ctx.arc(X(x+w-r),Y(y+r),r*s,-Math.PI/2,Math.PI/2);ctx.lineTo(X(x+r),Y(y+h));ctx.arc(X(x+r),Y(y+r),r*s,Math.PI/2,Math.PI*1.5);ctx.fillStyle=fill;ctx.fill();}
function ell(x,y,rx,ry,fill,rotA){ctx.beginPath();ctx.ellipse(X(x),Y(y),rx*s,ry*s,rotA||0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();}
function sunX(){var c=ziaCenter();return (c[0]-ox)/s;}

var GY=null,LIFT=0;
function shadowAt(x,y,w,len){if(GY!=null){var kk=Math.max(0.55,1-LIFT/50);w*=kk;len*=kk;y=GY+LIFT;}var dir=x<sunX()?-1:1,sx=sunX(),dist=Math.min(1,Math.abs(x-sx)/700),L=len*(0.9+0.9*dist),k=DARK?0.55:1,tint=DARK?"8,4,16":"110,40,10";

  var ex=dir*L,ey=L*0.18,ang=Math.atan2(ey*s,ex*s),half=Math.hypot(ex,ey)/2+w*0.35,cxs=X(x+ex*0.45),cys=Y(y+ey*0.45);
  ctx.save();ctx.translate(cxs,cys);ctx.rotate(ang);ctx.scale(half*s,w*0.5*s);
  var g=ctx.createRadialGradient(-0.55,0,0,-0.2,0,1);g.addColorStop(0,"rgba("+tint+","+(0.32*k)+")");g.addColorStop(0.5,"rgba("+tint+","+(0.16*k)+")");g.addColorStop(1,"rgba("+tint+",0)");
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,1,0,6.283);ctx.fill();ctx.restore();

  ctx.save();ctx.translate(X(x),Y(y));ctx.scale(w*0.62*s,w*0.15*s);var c2=ctx.createRadialGradient(0,0,0,0,0,1);c2.addColorStop(0,"rgba("+tint+","+(0.34*k)+")");c2.addColorStop(1,"rgba("+tint+",0)");ctx.fillStyle=c2;ctx.beginPath();ctx.arc(0,0,1,0,6.283);ctx.fill();ctx.restore();}

var DX=14,DY=-8;
function block(x,y,w,h,d){var dx=DX*(d||1),dy=DY*(d||1);
  poly([[x+w,y],[x+w+dx,y+dy],[x+w+dx,y-h+dy],[x+w,y-h]],tone(C.adobe,0.16));poly([[x,y-h],[x+w,y-h],[x+w+dx,y-h+dy],[x+dx,y-h+dy]],tone(C.adobeT,0.1));
  var g=ctx.createLinearGradient(X(x),0,X(x+w),0);g.addColorStop(0,tone(C.adobeS,0.25));g.addColorStop(1,tone(C.adobe,-0.06));poly([[x,y],[x+w,y],[x+w,y-h],[x,y-h]],g);

  var og=ctx.createLinearGradient(0,Y(y-8),0,Y(y));og.addColorStop(0,"rgba(60,20,10,0)");og.addColorStop(1,"rgba(60,20,10,.22)");poly([[x,y],[x+w,y],[x+w,y-8],[x,y-8]],og);}
function winRect(x,y,w,h){poly([[x,y],[x+w,y],[x+w,y-h],[x,y-h]],C.win);}


var CLOUDS=[[20,60,200,18,1],[640,70,150,14,0],[880,80,140,14,0],[1420,140,150,16,1],[700,250,120,14,1],[860,228,110,12,1],[1110,262,90,12,0],[60,330,160,18,1],[1190,300,160,16,1],[1240,96,140,14,0],[1330,190,150,16,1],[1420,262,90,12,0]];
var FW=[[700,24,560,0.5],[786,30,660,2.0],[874,26,760,3.4]];
function fwY(i,x){var L=FW[i];return L[0]-L[1]*(0.62*Math.sin(x/L[2]*Math.PI*2+L[3])+0.38*Math.sin(x/(L[2]*0.47)+L[3]*1.7));}

var STARS=[],SEED=7;function rnd(){SEED=(SEED*9301+49297)%233280;return SEED/233280;}
for(var i=0;i<74;i++)STARS.push({x:rnd()*1600,y:20+rnd()*430,r:rnd()<0.22?2.2:1.4,a:0,tw:rnd()*6.28});
var NN=[],EDGES=[],PULSES=[],LOOSE=[];
function buildNet(){if(buildNet.done)return;buildNet.done=true;
  function skyline(x){var y=520;for(var i=0;i<MTN.length-2;i++){var a=MTN[i],b=MTN[i+1];if(x>=a[0]&&x<=b[0]){y=Math.min(y,a[1]+(b[1]-a[1])*(x-a[0])/((b[0]-a[0])||1));}}return y;}
  var NETS=[[960,118,[3,4,2]],[1130,262,[2,3,3,1]],[1470,320,[3,3,2]],[700,104,[2,3,2]]],nnNodes=[];
  NETS.forEach(function(N){var L=N[2],dx=34,dy=22,x0=N[0]-(L.length-1)*dx/2,layers=[];
    L.forEach(function(n,l){var layer=[];for(var i=0;i<n;i++)layer.push({x:x0+l*dx+(rnd()-0.5)*6,y:N[1]+(i-(n-1)/2)*dy+(rnd()-0.5)*5,a:0,f:false,r:2.4,nn:true,tw:rnd()*6.28});layers.push(layer);nnNodes=nnNodes.concat(layer);});
    for(var l=0;l<layers.length-1;l++)layers[l].forEach(function(p){layers[l+1].forEach(function(q){EDGES.push({a:p,b:q,w:0.35+rnd()*0.65});});});NN.push(layers);});
  STARS=STARS.filter(function(p){if(p.y>skyline(p.x)-14)return false;return !nnNodes.some(function(q){return Math.hypot(p.x-q.x,p.y-q.y)<42;});});
  var ALL=STARS.concat(nnNodes);ALL.forEach(function(p){if(p.nn)return;var d=ALL.map(function(q,j){return [Math.hypot(p.x-q.x,(p.y-q.y)*1.3),j];}).sort(function(a,b){return a[0]-b[0];});
    [1,2].forEach(function(k){if(!d[k])return;var q=ALL[d[k][1]];if(d[k][0]<190&&!LOOSE.some(function(l){return (l[0]===q&&l[1]===p)||(l[0]===p&&l[1]===q);}))LOOSE.push([p,q]);});});
  STARS=ALL;}
function fire(p,amp){if(p.f)return;p.f=true;EDGES.forEach(function(e){if(e.a===p)PULSES.push({e:e,t:0,amp:amp*e.w});});}
function drawSky(){
  var SUN=[1060,178],CLEAR=110;CLOUDS.forEach(function(c){var nx=Math.max(c[0],Math.min(SUN[0],c[0]+c[2])),ny=Math.max(c[1],Math.min(SUN[1],c[1]+c[3]));if(Math.hypot(nx-SUN[0],ny-SUN[1])<CLEAR)return;capsule(c[0],c[1],c[2],c[3],c[4]?C.cloud:C.cloud2);});}
var mtnShadow=null;var MTN=[[380,620],[560,520],[700,430],[820,360],[900,312],[980,296],[1030,320],[1080,350],[1140,330],[1200,360],[1320,430],[1460,500],[1600,540],[1600,620]];
function drawMountain(){var g=ctx.createLinearGradient(0,Y(290),0,Y(620));g.addColorStop(0,C.mtnL);g.addColorStop(1,C.mtn);poly(MTN,g);

  poly([[380,620],[560,520],[700,430],[820,360],[900,312],[980,296],[960,360],[930,430],[900,520],[860,620]],C.mtnD);poly([[980,296],[1030,320],[1080,350],[1140,330],[1100,420],[1040,500],[1000,620],[940,620],[960,470]],tone(C.mtnD,-0.04));

  ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle=C.ridge;ctx.lineWidth=7*s;
  [[[900,312],[860,400],[800,470]],[[980,296],[940,380],[960,460],[900,540]],[[1140,330],[1110,420],[1150,500]],[[820,360],[760,440],[700,500]]].forEach(function(L){ctx.beginPath();ctx.moveTo(X(L[0][0]),Y(L[0][1]));for(var i=1;i<L.length;i++)ctx.lineTo(X(L[i][0]),Y(L[i][1]));ctx.stroke();});

  ctx.save();ctx.beginPath();ctx.moveTo(X(MTN[0][0]),Y(MTN[0][1]));for(var i=1;i<MTN.length;i++)ctx.lineTo(X(MTN[i][0]),Y(MTN[i][1]));ctx.closePath();ctx.clip();
  ctx.lineWidth=1.2*s;for(var k=0;k<9;k++){var yy=340+k*32;ctx.strokeStyle=DARK?"rgba(160,230,220,.12)":"rgba(255,255,255,.16)";ctx.beginPath();for(var x=380;x<=1600;x+=20){var w=yy+12*Math.sin(x/90+k)+8*Math.sin(x/37-k*0.7);if(x===380)ctx.moveTo(X(x),Y(w));else ctx.lineTo(X(x),Y(w));}ctx.stroke();}
  ctx.restore();}
function drawMesas(){var sg=ctx.createLinearGradient(0,Y(600),0,Y(690));sg.addColorStop(0,DARK?'rgba(6,2,12,.35)':'rgba(110,40,10,.22)');sg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.moveTo(X(300),Y(608));ctx.lineTo(X(980),Y(608));ctx.lineTo(X(700),Y(690));ctx.lineTo(X(80),Y(690));ctx.closePath();mtnShadow=sg;
poly([[0,620],[0,560],[60,552],[90,560],[200,560],[230,548],[330,548],[360,566],[460,580],[500,620]],C.mesa);
  poly([[1430,620],[1450,560],[1520,556],[1540,566],[1600,566],[1600,620]],tone(C.mesa,-0.08));}
var WAVES=[[546,34,460,0.0],[574,28,340,1.4],[598,22,270,2.7],[622,15,210,4.1]];
function waveY(L,x){return L[0]-L[1]*(0.62*Math.sin(x/L[2]*Math.PI*2+L[3])+0.38*Math.sin(x/(L[2]*0.47)+L[3]*1.7));}
function drawHoodoo(x,y,h){var w=h*0.3,lit=x<sunX()?1:-1,tuff=DARK?"#7a5a52":"#ecd2ae",shade=DARK?"#4e3940":"#c79d76",cap=DARK?"#3e2e34":"#9a6e52";
  shadowAt(x,y,w*1.8,h*0.45);

  var top=y-h,tw=w*0.16;function side(sg){return [[x+sg*w,y],[x+sg*(w*0.72),y-h*0.5],[x+sg*tw,top]];}
  var L=side(-1),Rr=side(1);ctx.beginPath();ctx.moveTo(X(L[0][0]),Y(L[0][1]));ctx.quadraticCurveTo(X(L[1][0]),Y(L[1][1]),X(L[2][0]),Y(L[2][1]));ctx.lineTo(X(Rr[2][0]),Y(Rr[2][1]));ctx.quadraticCurveTo(X(Rr[1][0]),Y(Rr[1][1]),X(Rr[0][0]),Y(Rr[0][1]));ctx.closePath();
  var g=ctx.createLinearGradient(X(x-w),0,X(x+w),0);g.addColorStop(0,lit>0?shade:tuff);g.addColorStop(0.55,lit>0?tone(tuff,-0.04):tone(tuff,-0.02));g.addColorStop(1,lit>0?tuff:shade);ctx.fillStyle=g;ctx.fill();

  ctx.save();ctx.clip();ctx.strokeStyle=DARK?"rgba(0,0,0,.18)":"rgba(120,70,40,.16)";ctx.lineWidth=1*s;[0.3,0.55,0.75].forEach(function(f){ctx.beginPath();ctx.moveTo(X(x-w),Y(y-h*f+1));ctx.quadraticCurveTo(X(x),Y(y-h*f-1.5),X(x+w),Y(y-h*f+1));ctx.stroke();});ctx.restore();

  ell(x,top+0.5,tw*2.6,Math.max(1.6,h*0.05),cap);ell(x+lit*tw*0.6,top-0.3,tw*1.4,Math.max(0.9,h*0.025),tone(cap,0.25));}
function drawHills(){var cl=DARK?["#4f3540","#5a3a3a","#664036","#6e4632"]:["#efc48c","#e9ad6c","#e39a55","#dc8846"];
  WAVES.forEach(function(L,i){var col=cl[i],pts=[];for(var x=-20;x<=1620;x+=16)pts.push([x,waveY(L,x)]);
    ctx.beginPath();ctx.moveTo(X(pts[0][0]),Y(pts[0][1]));pts.forEach(function(p){ctx.lineTo(X(p[0]),Y(p[1]));});ctx.lineTo(X(1620),Y(L[0]+70));ctx.lineTo(X(-20),Y(L[0]+70));ctx.closePath();
    var g=ctx.createLinearGradient(0,Y(L[0]-L[1]),0,Y(L[0]+60));g.addColorStop(0,tone(col,DARK?0.1:0.18));g.addColorStop(0.45,col);g.addColorStop(1,tone(col,DARK?-0.3:-0.16));ctx.fillStyle=g;ctx.fill();
    ctx.strokeStyle=DARK?"rgba(255,220,200,.16)":"rgba(255,248,236,.7)";ctx.lineWidth=1.4*s;ctx.beginPath();pts.forEach(function(p,j){if(j)ctx.lineTo(X(p[0]),Y(p[1]));else ctx.moveTo(X(p[0]),Y(p[1]));});ctx.stroke();});

  var F=WAVES[WAVES.length-1];[[70,62],[96,44],[118,28],[470,54],[494,36],[760,34],[1410,66],[1436,46],[1585,50]].forEach(function(h){drawHoodoo(h[0],waveY(F,h[0])+4,h[1]);});}
function drawPlain(){var g=ctx.createLinearGradient(0,Y(620),0,Y(900));g.addColorStop(0,C.plain);g.addColorStop(1,C.plain3);ctx.fillStyle=g;ctx.fillRect(0,Y(620),W,H-Y(620)+2);
  var fc=DARK?["#6a4434","#5e3a2e","#52322a"]:["#eaa25a","#e18c46","#d57636"];
  FW.forEach(function(L,i){ctx.beginPath();for(var x=-20;x<=1620;x+=14){var y=fwY(i,x);if(x<0)ctx.moveTo(X(x),Y(y));else ctx.lineTo(X(x),Y(y));}ctx.lineTo(X(1620),Y(1000));ctx.lineTo(X(-20),Y(1000));ctx.closePath();
    var gg=ctx.createLinearGradient(0,Y(L[0]-L[1]),0,Y(L[0]+90));gg.addColorStop(0,tone(fc[i],DARK?0.12:0.2));gg.addColorStop(0.35,fc[i]);gg.addColorStop(1,tone(fc[i],DARK?-0.3:-0.15));ctx.fillStyle=gg;ctx.fill();
    ctx.strokeStyle=DARK?"rgba(255,220,200,.14)":"rgba(255,246,230,.65)";ctx.lineWidth=1.4*s;ctx.beginPath();for(x=-20;x<=1620;x+=14){y=fwY(i,x);if(x<0)ctx.moveTo(X(x),Y(y));else ctx.lineTo(X(x),Y(y));}ctx.stroke();

    ctx.strokeStyle=DARK?"rgba(255,220,200,.05)":"rgba(255,236,200,.28)";ctx.lineWidth=1*s;for(var k=1;k<=2;k++){ctx.beginPath();for(x=-20;x<=1620;x+=14){y=fwY(i,x)+k*18+4*Math.sin(x/90+k+i);if(x<0)ctx.moveTo(X(x),Y(y));else ctx.lineTo(X(x),Y(y));}ctx.stroke();}});

  [[260,690,220,22],[700,700,320,18],[1140,690,260,22],[420,770,300,18],[960,780,360,22],[1380,760,240,18],[180,850,280,20],[820,860,360,22]].forEach(function(p){ell(p[0],p[1],p[2]/2,p[3]/2,C.patch);ell(p[0]+p[2]*0.1,p[1]+4,p[2]*0.36,p[3]*0.36,tone(C.plain2,0.05));});
  [[120,720],[340,800],[560,690],[880,840],[1240,820],[1460,710],[1520,850],[640,880],[1080,720]].forEach(function(r){ell(r[0],r[1],7,4,tone(C.plain3,-0.15));});
  [[90,880],[600,830],[1180,860],[1500,800],[300,760],[1340,690]].forEach(function(t){tuft(t[0],t[1],0.9);});}
function pageBg(){var v=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()||"#f6efe6";return v;}

function blurBand(){var y0=Y(740),h=H-y0;if(h<=4)return;var c=document.createElement("canvas");c.width=Math.round(W*dpr);c.height=Math.round(h*dpr);var t=c.getContext("2d");
  if(!("filter" in t))return;t.filter="blur("+Math.round(12*dpr)+"px)";t.drawImage(ctx.canvas,0,Math.round(y0*dpr),c.width,c.height,0,0,c.width,c.height);t.filter="none";
  t.globalCompositeOperation="destination-in";var g=t.createLinearGradient(0,0,0,c.height);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(0.55,"rgba(0,0,0,1)");g.addColorStop(1,"rgba(0,0,0,1)");t.fillStyle=g;t.fillRect(0,0,c.width,c.height);
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(c,0,Math.round(y0*dpr));ctx.restore();}
function drawGroundFade(){var y0=Y(730),y1=H;var g=ctx.createLinearGradient(0,y0,0,y1);for(var i=0;i<=12;i++){var f=i/12,e=f*f*f*(f*(f*6-15)+10);g.addColorStop(f,"rgba(0,0,0,"+e.toFixed(3)+")");}ctx.save();ctx.globalCompositeOperation="destination-out";ctx.fillStyle=g;ctx.fillRect(0,y0,W,y1-y0+2);ctx.restore();}
function drawGroundShade(){var k=DARK?0.6:1;

  var g=ctx.createLinearGradient(X(900),Y(604),X(300),Y(700));g.addColorStop(0,"rgba("+(DARK?"6,2,12":"110,40,10")+","+(0.2*k)+")");g.addColorStop(1,"rgba(0,0,0,0)");
  ctx.beginPath();ctx.moveTo(X(380),Y(604));ctx.lineTo(X(1000),Y(604));ctx.lineTo(X(640),Y(690));ctx.lineTo(X(120),Y(690));ctx.closePath();ctx.fillStyle=g;ctx.fill();

  [[340,740,180,26],[1080,800,220,30],[760,880,260,28]].forEach(function(c){var cg=ctx.createRadialGradient(X(c[0]),Y(c[1]),2,X(c[0]),Y(c[1]),c[2]*s);cg.addColorStop(0,"rgba("+(DARK?"6,2,12":"110,40,10")+","+(0.1*k)+")");cg.addColorStop(1,"rgba(0,0,0,0)");
    ctx.save();ctx.translate(X(c[0]),Y(c[1]));ctx.scale(1,c[3]/c[2]);ctx.translate(-X(c[0]),-Y(c[1]));ctx.fillStyle=cg;ctx.fillRect(X(c[0])-c[2]*s,Y(c[1])-c[2]*s,c[2]*2*s,c[2]*2*s);ctx.restore();});

  var v=ctx.createLinearGradient(0,Y(760),0,H);v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,DARK?"rgba(4,2,10,.35)":"rgba(120,40,10,.18)");ctx.fillStyle=v;ctx.fillRect(0,Y(760),W,H-Y(760));}
function tuft(x,y,k){shadowAt(x,y,24*k,16*k);ctx.strokeStyle=C.shrub;ctx.lineCap="round";ctx.lineWidth=4*s*k;for(var i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(X(x),Y(y));ctx.lineTo(X(x+i*7*k),Y(y-(16-Math.abs(i)*2.5)*k));ctx.stroke();}}


function drawPueblo(o){var x=o.x,y=o.y;shadowAt(x+120,y,240,160);
  block(x+150,y,90,40,1.1);block(x+40,y,120,52,1.2);block(x-20,y,80,40,1);block(x+20,y-52,110,40,1);block(x+130,y-40,70,46,1);block(x+50,y-92,80,36,1);block(x+80,y-128,46,30,0.9);
  [[x-6,y-10,10,16],[x+20,y,13,25],[x+100,y-22,10,12],[x+170,y-12,12,20],[x+210,y-22,10,12],[x+40,y-62,10,14],[x+92,y-66,10,16],[x+150,y-60,10,14],[x+70,y-100,10,12],[x+96,y-136,8,10]].forEach(function(q){winRect(q[0],q[1],q[2],q[3]);});

  ctx.lineCap="round";[[x+62,y-46],[x+98,y-46],[x+134,y-46],[x+38,y-86],[x+74,y-86],[x+110,y-86],[x+150,y-80],[x+184,y-80]].forEach(function(v){var ex=v[0]-DX*0.62,ey=v[1]-DY*0.62;
    ctx.strokeStyle=C.win;ctx.lineWidth=3.4*s;ctx.beginPath();ctx.moveTo(X(v[0]),Y(v[1]));ctx.lineTo(X(ex),Y(ey));ctx.stroke();
    ctx.strokeStyle=tone(C.wood,0.25);ctx.lineWidth=1.1*s;ctx.beginPath();ctx.moveTo(X(v[0]),Y(v[1]-1));ctx.lineTo(X(ex),Y(ey-1));ctx.stroke();
    ell(ex,ey,1.9,1.9,tone(C.wood,0.35));});
  ctx.strokeStyle=C.wood;ctx.lineWidth=2.5*s;[[x+188,y-40],[x+198,y-40]].forEach(function(l){ctx.beginPath();ctx.moveTo(X(l[0]),Y(l[1]));ctx.lineTo(X(l[0]+4),Y(l[1]-62));ctx.stroke();});for(var r=0;r<5;r++){ctx.beginPath();ctx.moveTo(X(x+189+r*0.6),Y(y-50-r*11));ctx.lineTo(X(x+199+r*0.6),Y(y-50-r*11));ctx.stroke();}}
function drawHorno(o){var x=o.x,y=o.y;shadowAt(x+10,y,70,70);var g=ctx.createRadialGradient(X(x+12),Y(y-34),2,X(x-6),Y(y-16),44*s);g.addColorStop(0,tone(C.adobeT,0.12));g.addColorStop(1,C.adobeS);
  ctx.beginPath();ctx.ellipse(X(x),Y(y),36*s,40*s,0,Math.PI,0);ctx.closePath();ctx.fillStyle=g;ctx.fill();ctx.beginPath();ctx.ellipse(X(x-4),Y(y),10*s,14*s,0,Math.PI,0);ctx.closePath();ctx.fillStyle=C.win;ctx.fill();ell(x+16,y-36,4,3,C.win);}
var PARTS={fruit:[[-30,-80],[28,-86],[6,-118],[-4,-120]],pad:[[-38,-50],[38,-44]],flower:[[14,-112],[-16,-104]]};
var pearG=null;function pearReset(){pearG={fruit:[1,1,1,1],pad:[1,1],flower:[1,1]};}pearReset();
function partList(k){return k===0?"fruit":k===1?"pad":"flower";}
function drawPear(o,k,live){var x=o.x,y=o.y;k=k||1;shadowAt(x+10*k,y,60*k,70*k);
  [[0,-24,20,26,0],[-24,-60,17,22,-0.5],[24,-66,16,22,0.45],[2,-100,14,19,0.1]].forEach(function(p){var px=x+p[0]*k,py=y+p[1]*k,g=ctx.createLinearGradient(X(px-p[2]*k),0,X(px+p[2]*k),0);g.addColorStop(0,tone(C.pad,-0.14));g.addColorStop(0.6,C.pad);g.addColorStop(1,C.padL);ell(px,py,p[2]*k,p[3]*k,g,p[4]);
    ctx.fillStyle=tone(C.pad,0.35);for(var q=0;q<5;q++)ctx.fillRect(X(px+(q-2)*6*k),Y(py+((q*7)%5-2)*5*k),1.6*s,1.6*s);});
  var G=live?pearG:{fruit:[1,1,1,1],pad:[1,1],flower:[1,1]};
  PARTS.pad.forEach(function(f,i){var g=G.pad[i];if(g<=0.02)return;var gg=ctx.createLinearGradient(X(x+f[0]*k-8),0,X(x+f[0]*k+8),0);gg.addColorStop(0,tone(C.pad,-0.1));gg.addColorStop(1,C.padL);ell(x+f[0]*k,y+f[1]*k,7*k*g,9*k*g,gg,f[0]<0?-0.9:0.9);});
  PARTS.fruit.forEach(function(f,i){var g=G.fruit[i];if(g<=0.02)return;var fx=x+f[0]*k,fy=y+f[1]*k,gr=ctx.createRadialGradient(X(fx+1.5*k),Y(fy-2*k),0.5,X(fx),Y(fy),6*k*s*g);gr.addColorStop(0,tone(C.fruit,0.35));gr.addColorStop(1,tone(C.fruit,-0.15));ell(fx,fy,5*k*g,6*k*g,gr);});
  PARTS.flower.forEach(function(f,i){var g=G.flower[i];if(g<=0.02||!live)return;var fx=x+f[0]*k,fy=y+f[1]*k;for(var q=0;q<5;q++){var an=q/5*6.283;ell(fx+Math.cos(an)*3.6*g,fy+Math.sin(an)*3.6*g,3.2*g,2*g,"#e8c040",an);}ell(fx,fy,2*g,2*g,"#c98a2e");});}
function drawCholla(x,y,k){shadowAt(x+8*k,y,40*k,60*k);ctx.lineCap="round";ctx.lineJoin="round";
  [[[0,0],[0,-50]],[[0,-50],[-24,-74]],[[0,-50],[20,-80]],[[0,-50],[2,-92]],[[-24,-74],[-36,-96]],[[20,-80],[34,-98]],[[-24,-74],[-14,-104]]].forEach(function(L){
    ctx.strokeStyle=tone(C.cholla,-0.2);ctx.lineWidth=9*s*k;ctx.beginPath();ctx.moveTo(X(x+L[0][0]*k-1.5),Y(y+L[0][1]*k));ctx.lineTo(X(x+L[1][0]*k-1.5),Y(y+L[1][1]*k));ctx.stroke();
    ctx.strokeStyle=C.cholla;ctx.lineWidth=6.5*s*k;ctx.beginPath();ctx.moveTo(X(x+L[0][0]*k),Y(y+L[0][1]*k));ctx.lineTo(X(x+L[1][0]*k),Y(y+L[1][1]*k));ctx.stroke();});
  [[-36,-96],[34,-98],[2,-92],[-14,-104]].forEach(function(t){ell(x+t[0]*k,y+t[1]*k,4*k,4*k,"#d6c46a");});}
function drawYucca(x,y,k){shadowAt(x,y,50*k,60*k);ctx.lineCap="round";for(var i=0;i<13;i++){var a=(-1+2*i/12)*1.2,L=(38+10*Math.cos(a))*k;ctx.strokeStyle=i%2?C.yucca:tone(C.yucca,0.15);ctx.lineWidth=3.2*s*k;ctx.beginPath();ctx.moveTo(X(x),Y(y));ctx.lineTo(X(x+Math.sin(a)*L),Y(y-Math.cos(a)*L));ctx.stroke();}
  ctx.strokeStyle=C.wood;ctx.lineWidth=2.4*s*k;ctx.beginPath();ctx.moveTo(X(x),Y(y-20*k));ctx.lineTo(X(x+3*k),Y(y-104*k));ctx.stroke();for(i=0;i<9;i++)ell(x+(i%2?5:-3)*k,y-(70+i*4)*k,4*k,3.4*k,C.bloom);}
function drawChile(o){var x=o.x,y=o.y;shadowAt(x+4,y,34,46);var cy=y-22;
  ctx.beginPath();ctx.moveTo(X(x-8),Y(cy-70));ctx.bezierCurveTo(X(x-20),Y(cy-36),X(x-8),Y(cy-6),X(x+18),Y(cy+4));ctx.bezierCurveTo(X(x+14),Y(cy-18),X(x+18),Y(cy-46),X(x+10),Y(cy-70));ctx.closePath();
  var g=ctx.createLinearGradient(X(x-14),0,X(x+16),0);g.addColorStop(0,tone(C.chile,-0.2));g.addColorStop(1,C.chileL);ctx.fillStyle=g;ctx.fill();
  ell(x+1,cy-72,11,5,C.stem);ctx.strokeStyle=C.stem;ctx.lineWidth=3.2*s;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(X(x+1),Y(cy-74));ctx.quadraticCurveTo(X(x+4),Y(cy-86),X(x+12),Y(cy-88));ctx.stroke();
  ell(x+9,cy-44,2.6,10,"rgba(255,255,255,.42)",-0.2);}
function drawChileC(o,body,light,k){var x=o.x,y=o.y;shadowAt(x+3,y,26*k,30*k);var cy=y-4*k;
  ctx.beginPath();ctx.moveTo(X(x-6*k),Y(cy-52*k));ctx.bezierCurveTo(X(x-15*k),Y(cy-26*k),X(x-6*k),Y(cy-4*k),X(x+13*k),Y(cy+2*k));ctx.bezierCurveTo(X(x+10*k),Y(cy-14*k),X(x+13*k),Y(cy-34*k),X(x+7*k),Y(cy-52*k));ctx.closePath();
  var g=ctx.createLinearGradient(X(x-10*k),0,X(x+12*k),0);g.addColorStop(0,tone(body,-0.2));g.addColorStop(1,light);ctx.fillStyle=g;ctx.fill();
  ell(x+0.5*k,cy-53*k,8*k,3.6*k,"#5f8a3a");ctx.strokeStyle="#5f8a3a";ctx.lineWidth=2.4*s*k;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(X(x+0.5*k),Y(cy-55*k));ctx.quadraticCurveTo(X(x+3*k),Y(cy-64*k),X(x+9*k),Y(cy-65*k));ctx.stroke();
  ell(x+6*k,cy-32*k,2*k,7*k,"rgba(255,255,255,.42)",-0.2);}
function drawIRed(o){drawChileC(o,C.chile,C.chileL,1.3);}
function drawIGreen(o){drawChileC(o,"#3f8a32","#7cc25a",1.3);}
function drawIPear(o){return drawPear(o,0.82,false);var x=o.x,y=o.y;shadowAt(x+3,y,30,30);[[0,-12,11,13,0],[-11,-31,9,11,-0.5],[11,-34,8.5,11,0.45]].forEach(function(p){var px=x+p[0],py=y+p[1],g=ctx.createLinearGradient(X(px-p[2]),0,X(px+p[2]),0);g.addColorStop(0,tone(C.pad,-0.14));g.addColorStop(1,C.padL);ell(px,py,p[2],p[3],g,p[4]);});
  [[-14,-41],[13,-45],[1,-24]].forEach(function(f){ell(x+f[0],y+f[1],3.6,4.4,C.fruit);});}
function drawTurq(o){var x=o.x,y=o.y;shadowAt(x+6,y,50,40);var pts=[];for(var i=0;i<14;i++){var a=Math.PI+i/13*Math.PI,r=1+0.12*Math.sin(i*2.3);pts.push([x+Math.cos(a)*26*r,y-4+Math.sin(a)*20*r]);}pts.push([x+26,y]);pts.push([x-26,y]);
  var g=ctx.createLinearGradient(X(x+26),Y(y-24),X(x-26),Y(y));g.addColorStop(0,C.turqL);g.addColorStop(1,tone(C.turq,-0.15));poly(pts,g);
  ctx.strokeStyle=C.matrix;ctx.lineWidth=1.6*s;[[[-18,-6],[-6,-14],[4,-10],[14,-20]],[[-10,-2],[2,-6],[18,-4]]].forEach(function(L){ctx.beginPath();ctx.moveTo(X(x+L[0][0]),Y(y+L[0][1]));for(var i=1;i<L.length;i++)ctx.lineTo(X(x+L[i][0]),Y(y+L[i][1]));ctx.stroke();});}
function drawFlask(o){var x=o.x,y=o.y,lc=C.liq[lab.liq];shadowAt(x+6,y,50,40);
  ctx.beginPath();ctx.moveTo(X(x-30),Y(y));ctx.lineTo(X(x+30),Y(y));ctx.lineTo(X(x+8),Y(y-46));ctx.lineTo(X(x+8),Y(y-66));ctx.lineTo(X(x-8),Y(y-66));ctx.lineTo(X(x-8),Y(y-46));ctx.closePath();ctx.fillStyle=C.glass;ctx.fill();
  ctx.beginPath();ctx.moveTo(X(x-30),Y(y));ctx.lineTo(X(x+30),Y(y));ctx.lineTo(X(x+16),Y(y-26));ctx.lineTo(X(x-16),Y(y-26));ctx.closePath();ctx.fillStyle=lc;ctx.fill();
  ctx.beginPath();ctx.moveTo(X(x-30),Y(y));ctx.lineTo(X(x+30),Y(y));ctx.lineTo(X(x+8),Y(y-46));ctx.lineTo(X(x+8),Y(y-66));ctx.lineTo(X(x-8),Y(y-66));ctx.lineTo(X(x-8),Y(y-46));ctx.closePath();ctx.strokeStyle=C.glassE;ctx.lineWidth=2*s;ctx.stroke();
  ell(x-10,y-14,3,6,"rgba(255,255,255,.5)",0.4);}
function drawAgave(o){var x=o.x,y=o.y;shadowAt(x+4,y,90,60);
  var L=[[-1.25,46],[1.2,48],[-0.9,62],[0.95,60],[-0.5,70],[0.55,72],[-0.15,74],[0.2,70],[0,58]];
  L.forEach(function(l,i){var a=l[0],len=l[1],tx=x+Math.sin(a)*len,ty=y-Math.cos(a)*len*0.95,w=11;var nx=Math.cos(a)*w,ny=Math.sin(a)*w;
    ctx.beginPath();ctx.moveTo(X(x-nx),Y(y-2-ny*0.3));ctx.quadraticCurveTo(X((x+tx)/2-nx*0.7),Y((y+ty)/2),X(tx),Y(ty));ctx.quadraticCurveTo(X((x+tx)/2+nx*0.7),Y((y+ty)/2),X(x+nx),Y(y-2+ny*0.3));ctx.closePath();
    var g=ctx.createLinearGradient(X(x-nx),0,X(x+nx),0);g.addColorStop(0,tone(C.agaveD,0));g.addColorStop(1,tone(C.agave,a>0?0.18:0.04));ctx.fillStyle=g;ctx.fill();
    ell(tx,ty,1.6,1.6,C.agaveD);});}
var OBJ={cholla:function(o){drawCholla(o.x,o.y,o.k)},yucca:function(o){drawYucca(o.x,o.y,o.k)},dpear:function(o){drawPear(o,o.k,false)},pueblo:drawPueblo,horno:drawHorno,pear:drawPear,chile:drawChile,turq:drawTurq,agave:drawAgave,ipear:drawIPear,igreen:drawIGreen,ired:drawIRed};


var DEFS=[
  {k:"pueblo",name:"Pueblo",m:M_silicate,x:850,y:640,bb:[-30,-170,280,175],mx:960,my:500},
  {k:"horno",name:"Horno",m:M_c60,x:648,y:668,bb:[-40,-48,80,52],mx:648,my:575},
  {k:"agave",name:"Agave",m:M_water,x:1050,band:0,bb:[-60,-80,120,84],lift:92},
  {k:"turq",name:"Turquoise",m:M_cell,x:590,band:1,bb:[-32,-40,64,44],lift:110},
  {k:"ired",name:"Red chile",m:M_caps,x:716,band:1,bb:[-24,-92,48,96],lift:118},
  {k:"igreen",name:"Green chile",m:M_vitc,x:820,band:1,bb:[-24,-92,48,96],lift:130},
  {k:"ipear",name:"Prickly pear",m:M_perov,x:920,band:1,bb:[-36,-110,72,112],lift:175}];

var PLANTS=[["cholla",250,null,574,0.42,M_benz],["yucca",420,null,592,0.38,M_co2],["dpear",150,null,604,0.3,M_nh3],["cholla",1240,null,590,0.4,M_gluc],["yucca",1360,null,578,0.36,M_co2],["dpear",1470,null,600,0.3,M_nh3],["cholla",540,null,606,0.34,M_benz],
  ["cholla",1330,0,0,0.9,M_gluc],["yucca",1250,0,-2,0.6,M_caff],["cholla",1480,1,0,0.8,M_benz],["yucca",1210,1,0,0.8,M_gluc],["dpear",1400,1,0,0.6,M_caff],["yucca",320,0,0,0.7,M_caff],["cholla",420,1,0,0.6,M_gluc]];
PLANTS.forEach(function(p){var k=p[4],y=p[2]==null?p[3]:fwY(p[2],p[1])+p[3],hb=p[0]==="cholla"?[-40,-108,80,110]:p[0]==="yucca"?[-48,-112,96,114]:[-46,-132,92,134];
  DEFS.push({k:p[0],name:p[0]==="dpear"?"Prickly pear":p[0]==="cholla"?"Cholla":"Yucca",m:p[5],x:p[1],y:y,sk:k,bb:hb.map(function(v){return v*k;}),mx:p[1],my:y-hb[3]*k-60});});
DEFS.forEach(function(D){if(D.band!=null){D.y=fwY(D.band,D.x)+4;D.mx=D.x;D.my=D.y-D.lift;}});
var ents=DEFS.map(function(D,i){return {D:D,state:"obj",m:0,mt:0,P:[],M:null,spin:i*1.2,label:0,bond:0};});
var lab={t:-1,next:performance.now()+5000,k:0,cycle:0,bx:812,by:836,lv:[0.22,0.22,0.22],fx:[886,944,912],fy:[806,828,876],fk:[1.2,1.28,1.42],ret:[]};
var bubbles=[];
function bboxPoint(D){var b=D.bb;return [D.x+b[0]+Math.random()*b[2],D.y+b[1]+Math.random()*b[3]];}
function collapseNear(e){var D=e.D;ents.forEach(function(o){if(o===e||o.busy||o.state!=="mol")return;var d=Math.hypot(o.D.mx-D.mx,o.D.my-D.my);if(d<260)setState(o,"obj");});}
function setState(e,st){if(st==="mol")collapseNear(e);if(!e.M)e.M=e.D.m();var now=performance.now()/1000,n=e.M.P.length;e.state=st;e.label=2.8;e.bond=0;
  if(st==="mol"){e.mt=1;if(!e.P.length)for(var i=0;i<n;i++){var p=bboxPoint(e.D);e.P.push({x:p[0],y:p[1],vx:0,vy:0,r:2,z:0,d:now+Math.random()*0.3,el:e.M.P[i].el});}
    e.P.forEach(function(p){p.home=false;p.d=now+Math.random()*0.3;p.vy-=60+Math.random()*80;});}
  else{e.mt=0;e.P.forEach(function(p){var b=bboxPoint(e.D);p.hx=b[0];p.hy=b[1];p.home=true;p.d=now+Math.random()*0.2;});}
  if(reduce){e.m=e.mt;if(st==="obj")e.P=[];}
  wake();}


var L1=88,L2=84;
function item(k){return ents[4+k];}
function keysFor(k){var D=item(k).D,sx=D.sx-lab.bx,gh=(lab.by-D.sy)+56*(D.dk||1),fx=lab.fx[k]-lab.bx,fh=(lab.by-lab.fy[k])+46*lab.fk[k],m=item(k).M,up=(m?m.mr*1.5:80)+30;return [[0,[10,124]],[0.8,[sx,gh]],[1.05,[sx,gh]],[1.7,[sx*0.6,gh+up]],[2.6,[fx,fh+up]],[3.3,[fx,fh+up*0.55]],[4.0,[fx,fh+up*0.55]],[4.7,[10,124]]];}
function keyAt(t){var K=keysFor(lab.k);for(var i=0;i<K.length-1;i++){var a=K[i],b=K[i+1];if(t<=b[0]){var f=(t-a[0])/(b[0]-a[0]);f=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;return [a[1][0]+(b[1][0]-a[1][0])*f,a[1][1]+(b[1][1]-a[1][1])*f];}}return K[K.length-1][1];}
function ik(tx,ty){var by=26,dx=tx,dy=ty-by,d=Math.min(L1+L2-1,Math.hypot(dx,dy)),a=Math.atan2(dy,dx),c=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d)))),a1=Math.sin(a+c)>Math.sin(a-c)?a+c:a-c;
  return [[0,by],[Math.cos(a1)*L1,by+Math.sin(a1)*L1],[Math.cos(a)*d,by+Math.sin(a)*d]];}
function itemFree(k){var e=item(k);return e.state==="obj"&&e.m<0.05&&!e.busy;}
function runLab(){if(lab.t>=0)return;lab.touched=lab.sucked=lab.filled=false;for(var q=0;q<3;q++){if(itemFree(lab.k))break;lab.k=(lab.k+1)%3;}if(!itemFree(lab.k)){scheduleLab();return;}item(lab.k).busy=true;lab.t=0;lab.packed=false;wake();}
function gripPos(){var g=keyAt(lab.t),J=ik(g[0],g[1]);return [lab.bx+J[2][0],lab.by-J[2][1]];}
function labStep(dt){var now=performance.now(),moving=false;
  if(lab.t<0)return moving;lab.t+=dt;var t=lab.t,e=item(lab.k),D=e.D,k=lab.k;

  var G=gripPos(),hang=(e.M?e.M.mr*0.75:40)+14;
  if(t>=0.95&&!lab.touched){lab.touched=true;D.mx=G[0];D.my=G[1]+hang;setState(e,"mol");e.label=0;}
  if(lab.touched&&!lab.sucked){D.mx=G[0];D.my=G[1]+hang;}

  if(!item(lab.k).M)item(lab.k).M=item(lab.k).D.m();
  if(t>=3.0&&!lab.sucked){lab.sucked=true;var fx=lab.fx[k],fy=lab.fy[k],mouth=[fx,fy-46*lab.fk[k]],T0=now/1000;e.bond=0;e.state="suck";
    e.P.forEach(function(p,i){p.sk=mouth;p.d=T0+i*0.018+Math.random()*0.04;});lab.suckEnd=now+600+e.P.length*18;}
  if(lab.sucked&&!lab.filled&&now>lab.suckEnd){lab.filled=true;var fx2=lab.fx[k],fy2=lab.fy[k];lab.lv[k]=Math.min(0.8,lab.lv[k]+0.16);if(lab.lv[k]>=0.8)lab.lv[k]=0.22;
    for(var q=0;q<8;q++)bubbles.push({x:fx2+(Math.random()-0.5)*24,y:fy2-10,v:20+Math.random()*25,a:1,r:1.6+Math.random()*2.2});

    e.P=[];e.state="obj";e.mt=0;e.m=1;D.mx=D.smx;D.my=D.smy;setTimeout(function(){e.busy=false;},1500);}
  if(t>=4.7){lab.t=-1;lab.cycle++;lab.k=(lab.k+1)%3;lab.touched=lab.sucked=lab.filled=false;lab.next=now+2600+Math.random()*1800;scheduleLab();return moving;}return true;}
function pieceCol(k){return k===0?C.fruit:k===1?"#6cb44e":C.chileL;}
function drawLabBack(){var by=lab.by;

  var g=ctx.createRadialGradient(X(722),Y(846),4,X(722),Y(846),86*s);g.addColorStop(0,tone(C.adobe,0.1));g.addColorStop(1,tone(C.adobe,-0.12));ctx.save();ctx.translate(X(722),Y(846));ctx.scale(1,0.34);ctx.beginPath();ctx.arc(0,0,82*s,0,6.283);ctx.fillStyle=g;ctx.fill();
  ctx.strokeStyle="rgba(110,50,20,.22)";ctx.lineWidth=2*s/0.34*0.34;for(var r=20;r<82;r+=14){ctx.beginPath();ctx.arc(0,0,r*s,0,6.283);ctx.stroke();}ctx.restore();}
function drawArmBase(){var bx=lab.bx,by=lab.by;shadowAt(bx+4,by,44,34);poly([[bx-18,by],[bx+18,by],[bx+18,by-18],[bx-18,by-18]],C.steelD);poly([[bx+18,by],[bx+25,by-5],[bx+25,by-23],[bx+18,by-18]],tone(C.steelD,-0.2));poly([[bx-18,by-18],[bx+18,by-18],[bx+25,by-23],[bx-11,by-23]],tone(C.steelD,0.22));}
function drawArm(){var bx=lab.bx,by=lab.by,t=lab.t<0?0:lab.t,g=keyAt(t),J=ik(g[0],g[1]);function P(q){return [bx+q[0],by-q[1]];}
  ctx.lineCap="round";var A=P(J[0]),B=P(J[1]),E=P(J[2]);
  [[A,B,13],[B,E,11]].forEach(function(L){var x1=L[0][0],y1=L[0][1],x2=L[1][0],y2=L[1][1],nx=-(y2-y1),ny=x2-x1,nl=Math.hypot(nx,ny)||1;nx/=nl;ny/=nl;if(nx<0){nx=-nx;ny=-ny;}
    ctx.strokeStyle=C.steelD;ctx.lineWidth=(L[2]+2)*s;ctx.beginPath();ctx.moveTo(X(x1),Y(y1));ctx.lineTo(X(x2),Y(y2));ctx.stroke();
    ctx.strokeStyle=C.steel;ctx.lineWidth=L[2]*s;ctx.beginPath();ctx.moveTo(X(x1),Y(y1));ctx.lineTo(X(x2),Y(y2));ctx.stroke();
    ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=L[2]*0.28*s;ctx.beginPath();ctx.moveTo(X(x1+nx*L[2]*0.28),Y(y1+ny*L[2]*0.28));ctx.lineTo(X(x2+nx*L[2]*0.28),Y(y2+ny*L[2]*0.28));ctx.stroke();});
  [[A,9],[B,8]].forEach(function(j){var gg=ctx.createRadialGradient(X(j[0][0]+2.5),Y(j[0][1]-2.5),0.5,X(j[0][0]),Y(j[0][1]),j[1]*s);gg.addColorStop(0,tone(C.joint,0.4));gg.addColorStop(1,tone(C.joint,-0.2));ell(j[0][0],j[0][1],j[1],j[1],gg);});
  var open=(t>0.75&&t<1.15)||(t>3.25&&t<3.6)?9:5;ctx.strokeStyle=C.steelD;ctx.lineWidth=3*s;ctx.beginPath();ctx.moveTo(X(E[0]-open),Y(E[1]));ctx.lineTo(X(E[0]-open),Y(E[1]+12));ctx.moveTo(X(E[0]+open),Y(E[1]));ctx.lineTo(X(E[0]+open),Y(E[1]+12));ctx.stroke();
  bubbles.forEach(function(b){ctx.globalAlpha=b.a*0.8;ell(b.x,b.y,b.r,b.r,"rgba(255,255,255,.9)");ctx.globalAlpha=1;});}

function flaskR(h){return h<26?18-13*(h/26):5;}
function flask3(fx,y,lv,col,k){k=k||1;ctx.save();var px=X(fx),py=Y(y);ctx.translate(px,py);ctx.scale(k,k);ctx.translate(-px,-py);flask3b(fx,y,lv,col);ctx.restore();}
function flask3b(fx,y,lv,col){var H=46,er=0.3;shadowAt(fx+4,y,40,30);
  function side(sign){var pts=[];for(var h=0;h<=H;h+=2)pts.push([fx+sign*flaskR(h),y-h]);return pts;}
  var L=side(-1),Rr=side(1);
  function body(){ctx.beginPath();ctx.moveTo(X(L[0][0]),Y(L[0][1]));L.forEach(function(p){ctx.lineTo(X(p[0]),Y(p[1]));});Rr.slice().reverse().forEach(function(p){ctx.lineTo(X(p[0]),Y(p[1]));});ctx.ellipse(X(fx),Y(y),18*s,18*er*s,0,0,Math.PI,false);ctx.closePath();}

  body();var gb=ctx.createLinearGradient(X(fx-18),0,X(fx+18),0);gb.addColorStop(0,DARK?"rgba(160,190,210,.18)":"rgba(255,255,255,.28)");gb.addColorStop(0.7,DARK?"rgba(190,220,240,.28)":"rgba(255,255,255,.5)");gb.addColorStop(1,DARK?"rgba(160,190,210,.16)":"rgba(255,255,255,.3)");ctx.fillStyle=gb;ctx.fill();

  var lh=Math.max(2,26*lv*1.1),lr=flaskR(lh);ctx.beginPath();ctx.moveTo(X(fx-18),Y(y));for(var h=0;h<=lh;h+=2)ctx.lineTo(X(fx-flaskR(h)),Y(y-h));ctx.ellipse(X(fx),Y(y-lh),lr*s,lr*er*s,0,Math.PI,0,true);for(h=lh;h>=0;h-=2)ctx.lineTo(X(fx+flaskR(h)),Y(y-h));ctx.ellipse(X(fx),Y(y),18*s,18*er*s,0,0,Math.PI,false);ctx.closePath();
  var gl=ctx.createLinearGradient(X(fx-18),0,X(fx+18),0);gl.addColorStop(0,tone(col,-0.25));gl.addColorStop(0.65,col);gl.addColorStop(1,tone(col,0.2));ctx.fillStyle=gl;ctx.fill();
  ell(fx,y-lh,lr,lr*er,tone(col,0.32));

  ctx.strokeStyle=C.glassE;ctx.lineWidth=1.6*s;body();ctx.stroke();
  ctx.beginPath();ctx.ellipse(X(fx),Y(y-H),5*s,5*er*s,0,0,Math.PI*2);ctx.stroke();
  ctx.beginPath();ctx.ellipse(X(fx),Y(y),18*s,18*er*s,0,Math.PI,Math.PI*2);ctx.strokeStyle=DARK?"rgba(200,230,240,.25)":"rgba(80,130,150,.3)";ctx.stroke();

  ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=2*s;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(X(fx+11),Y(y-5));ctx.lineTo(X(fx+4.5),Y(y-24));ctx.stroke();ctx.lineWidth=1.2*s;ctx.beginPath();ctx.moveTo(X(fx+3),Y(y-30));ctx.lineTo(X(fx+3),Y(y-42));ctx.stroke();}
function pieceCol(k){return k===0?C.fruit:k===1?C.padL:"#e8c040";}

var zia={P:[],x:0,y:0};
function ziaPts(){var P=[],i,ga=Math.PI*(3-Math.sqrt(5)),n=64;for(i=0;i<n;i++){var rr=28*Math.sqrt((i+0.5)/n),t=i*ga;P.push([Math.cos(t)*rr,Math.sin(t)*rr,4.2]);}
  [[1,0],[0,1],[-1,0],[0,-1]].forEach(function(d){[-18,-6,6,18].forEach(function(o,oi){var len=(oi===1||oi===2)?40:28;for(var q=0;q<=len/5.2;q++){var r2=36+q*5.2;P.push([d[0]*r2+(d[1]?o:0),d[1]*r2+(d[0]?o:0),2.9]);}});});return P;}
var ZP=ziaPts();
function ziaCenter(){return [X(1060),Y(178)];}
function ziaScale(){return s*1.12;}
function ziaInit(){var c=ziaCenter(),k=ziaScale();zia.P=ZP.map(function(q){return {x:c[0]+q[0]*k,y:c[1]+q[1]*k,vx:0,vy:0,r:q[2]*k,ox:q[0],oy:q[1],d:0};});}
function ziaSpin(){var c=ziaCenter(),now=performance.now()/1000;zia.P.forEach(function(p,i){var dx=p.x-c[0],dy=p.y-c[1];p.vx+=-dy*7;p.vy+=dx*7;p.d=now+i*0.002;});wake();}


var running=false,last=0;
function wake(){if(running)return;running=true;last=performance.now();requestAnimationFrame(tick);}
var floatOn=false,lastDraw=0;
function tick(now){if(document.hidden||!banner.offsetParent||!onScreen){running=false;return;}var dt=Math.min(0.04,(now-last)/1000),T=now/1000,moving=false;last=now;var damp=Math.exp(-7*dt);
  ents.forEach(function(e){e.hv=(e.hv||0)+((e.hvT||0)-(e.hv||0))*Math.min(1,dt*8);if(Math.abs((e.hvT||0)-e.hv)>0.01)moving=true;});
  ents.forEach(function(e){if(!e.M)return;e.m+=(e.mt-e.m)*Math.min(1,dt*(e.mt>e.m?4:(e.D.item!=null?1.2:2.6)));if(Math.abs(e.mt-e.m)>0.002)moving=true;
    if(!reduce&&e.state==="mol"){e.spin+=dt*0.45;moving=true;}if(e.label>0){e.label-=dt;moving=true;}if(e.state==="mol"&&e.bond<1&&e.m>0.7){e.bond=Math.min(1,e.bond+dt*1.5);}
    var n=e.M.P.length;e.P.forEach(function(p,i){if(T<p.d){moving=true;return;}var tx,ty;
      if(p.sk){tx=p.sk[0];ty=p.sk[1];var dd=Math.hypot(tx-p.x,ty-p.y);p.rt=Math.max(0,Math.min(p.rt||3,dd/6));if(dd<3)p.gone=true;}else if(p.home){tx=p.hx;ty=p.hy;}else{var q=e.M.P[i%n],r=rot(q,e.spin);tx=e.D.mx+r[0];ty=e.D.my-r[1];p.z=r[2];p.rt=q.r*(1+0.25*r[2]/e.M.mr);}
      var kk=p.sk?90:55;p.vx+=(tx-p.x)*kk*dt;p.vy+=(ty-p.y)*kk*dt;p.vx*=damp;p.vy*=damp;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=((p.home&&!p.sk?3:p.rt)-p.r)*Math.min(1,dt*(p.sk?12:6));if(p.vx*p.vx+p.vy*p.vy>0.5)moving=true;});
    if(e.state==="obj"&&e.m<0.02&&e.P.length){e.P=[];}});
  var c=ziaCenter(),k=ziaScale();zia.P.forEach(function(p){if(T<p.d)return;p.vx+=(c[0]+p.ox*k-p.x)*40*dt;p.vy+=(c[1]+p.oy*k-p.y)*40*dt;p.vx*=Math.exp(-6*dt);p.vy*=Math.exp(-6*dt);p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.vx*p.vx+p.vy*p.vy>0.5)moving=true;});
  if(netStep(dt,now))moving=true;bubbles=bubbles.filter(function(b){b.y-=b.v*dt;b.a-=dt*1.1;return b.a>0;});if(bubbles.length)moving=true;
  var busy=moving;if(floatOn)moving=true;if(busy||now-lastDraw>33){draw();labels();lastDraw=now;}if(moving)requestAnimationFrame(tick);else{running=false;updateHits();}if(!busy&&!tick.h){tick.h=1;updateHits();}if(busy)tick.h=0;}
var onScreen=true;if("IntersectionObserver" in window)new IntersectionObserver(function(es){onScreen=es[es.length-1].isIntersecting;if(onScreen)wake();}).observe(banner);
var bg=document.createElement("canvas"),bgDirty=true;
function renderBG(){bg.width=cv.width;bg.height=cv.height;var main=ctx;ctx=bg.getContext("2d");ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  var zc=ziaCenter(),zk=ziaScale(),gr=160*zk,zg=ctx.createRadialGradient(zc[0],zc[1],30*zk,zc[0],zc[1],gr);

  if(DARK){zg.addColorStop(0,"rgba(200,210,255,.22)");zg.addColorStop(0.5,"rgba(200,210,255,.07)");zg.addColorStop(1,"rgba(200,210,255,0)");}
  else{zg.addColorStop(0,"rgba(255,246,222,.75)");zg.addColorStop(0.45,"rgba(255,236,196,.3)");zg.addColorStop(1,"rgba(255,236,196,0)");}
  ctx.save();ctx.globalCompositeOperation="screen";ctx.fillStyle=zg;ctx.fillRect(zc[0]-gr,zc[1]-gr,gr*2,gr*2);ctx.restore();
  var sr=44*zk;if(DARK){ctx.fillStyle="#ece6f4";ctx.beginPath();ctx.arc(zc[0],zc[1],sr*0.8,0,6.283);ctx.fill();ctx.fillStyle="#1b1730";ctx.beginPath();ctx.arc(zc[0]+sr*0.32,zc[1]-sr*0.2,sr*0.7,0,6.283);ctx.fill();}
  else{var sg=ctx.createRadialGradient(zc[0]-sr*0.3,zc[1]-sr*0.3,2,zc[0],zc[1],sr);sg.addColorStop(0,"#ffcf6a");sg.addColorStop(1,"#f0a23a");ctx.fillStyle=sg;ctx.beginPath();ctx.arc(zc[0],zc[1],sr,0,6.283);ctx.fill();}
  drawSky();drawMesas();drawMountain();drawPlain();drawHills();drawGroundShade();blurBand();drawGroundFade();


  ctx=main;bgDirty=false;}
function drawNet(T){if(!DARK)return;buildNet();ctx.lineCap="round";
  LOOSE.forEach(function(l){var act=Math.max(l[0].a,l[1].a);ctx.strokeStyle="rgba(190,205,255,"+(0.05+0.28*act)+")";ctx.lineWidth=(0.6+0.6*act)*s;ctx.beginPath();ctx.moveTo(X(l[0].x),Y(l[0].y));ctx.lineTo(X(l[1].x),Y(l[1].y));ctx.stroke();});
  EDGES.forEach(function(e){var act=Math.max(e.a.a,e.b.a)*e.w;ctx.strokeStyle="rgba(170,190,255,"+(0.06+0.24*act)+")";ctx.lineWidth=(0.5+0.5*act)*s;ctx.beginPath();ctx.moveTo(X(e.a.x),Y(e.a.y));ctx.lineTo(X(e.b.x),Y(e.b.y));ctx.stroke();});
  PULSES.forEach(function(p){var e=p.e,x=e.a.x+(e.b.x-e.a.x)*p.t,y=e.a.y+(e.b.y-e.a.y)*p.t,r=(1.1+0.8*p.amp)*s,g=ctx.createRadialGradient(X(x),Y(y),0.5,X(x),Y(y),r*2.6);g.addColorStop(0,"rgba(230,236,255,"+(0.45*p.amp)+")");g.addColorStop(1,"rgba(230,236,255,0)");ctx.fillStyle=g;ctx.fillRect(X(x)-r*2.6,Y(y)-r*2.6,r*5.2,r*5.2);});
  STARS.forEach(function(p){var q=[X(p.x),Y(p.y)],tw=reduce?0.75:0.6+0.4*Math.sin(T*1.3+p.tw),r=p.r*s*(p.nn?0.72:0.7)*(1+0.5*p.a);
    if(p.a>0.04){var g=ctx.createRadialGradient(q[0],q[1],0.5,q[0],q[1],r*4);g.addColorStop(0,"rgba(200,215,255,"+(0.22*p.a)+")");g.addColorStop(1,"rgba(200,215,255,0)");ctx.fillStyle=g;ctx.fillRect(q[0]-r*4,q[1]-r*4,r*8,r*8);}
    if(p.nn){ctx.fillStyle="rgba(28,26,52,.9)";ctx.beginPath();ctx.arc(q[0],q[1],r,0,6.283);ctx.fill();ctx.strokeStyle="rgba(225,232,255,"+(0.38+0.3*p.a)+")";ctx.lineWidth=0.9*s;ctx.stroke();if(p.a>0.05){ctx.fillStyle="rgba(240,244,255,"+(0.7*p.a)+")";ctx.beginPath();ctx.arc(q[0],q[1],r*0.55,0,6.283);ctx.fill();}}
    else{ctx.fillStyle="rgba(240,244,255,"+Math.min(0.85,tw*0.55+0.5*p.a)+")";ctx.beginPath();ctx.arc(q[0],q[1],r,0,6.283);ctx.fill();}});
  if(trail.length>1){for(var i=1;i<trail.length;i++){var A=trail[i-1],B=trail[i],al=(i/trail.length)*0.28;ctx.strokeStyle="rgba(220,228,255,"+al+")";ctx.lineWidth=(0.8+1*i/trail.length)*s;ctx.beginPath();ctx.moveTo(A[0],A[1]);ctx.lineTo(B[0],B[1]);ctx.stroke();}}}
var trail=[],netT=0;
function netStep(dt,now){if(!DARK){trail.length=0;return false;}buildNet();var busy=false;
  trail=trail.filter(function(p){return now-p[2]<650;});if(trail.length)busy=true;
  var add=new Map();function bump(p,v){if(v>p.a&&(!add.has(p)||add.get(p)<v))add.set(p,v);}
  LOOSE.forEach(function(l){var a=l[0].a,b=l[1].a;if(a>0.35&&b<a*0.7)bump(l[1],a*0.72);if(b>0.35&&a<b*0.7)bump(l[0],b*0.72);});add.forEach(function(v,p){p.a=v;});
  STARS.forEach(function(p){if(p.nn){if(p.a>0.5)fire(p,p.a);if(p.a<0.15)p.f=false;}});
  PULSES=PULSES.filter(function(p){p.t+=dt*1.7;if(p.t>=1){var b=p.e.b;b.a=Math.min(1,Math.max(b.a,0.25+p.amp*0.8));return false;}return true;});if(PULSES.length)busy=true;
  STARS.forEach(function(p){p.a=Math.max(0,p.a-dt*0.85);if(p.a>0.01)busy=true;});return busy;}
banner.addEventListener("pointermove",function(e){if(!DARK||reduce)return;var r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,now=performance.now();trail.push([x,y,now]);if(trail.length>40)trail.shift();
  var dx=(x-ox)/s,dy=(y-oy)/s;buildNet();STARS.forEach(function(p){var d=Math.hypot(p.x-dx,p.y-dy);if(d<70)p.a=Math.max(p.a,1-d/70);});wake();});
function draw(){if(bgDirty)renderBG();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(bg,0,0);ctx.setTransform(dpr,0,0,dpr,0,0);drawNet(performance.now()/1000);

  var order=ents.slice().sort(function(a,b){return a.D.y-b.D.y;});
  var T=performance.now()/1000;
  order.forEach(function(e){var a=1-e.m;if(a<=0.01)return;var D=e.D,lift=(e.hv||0)*8,sw=0,sx=1;
    ctx.globalAlpha=a;var sc=(1-0.12*e.m)*(1-0.6*(e.pack||0))*(D.dk||1);ctx.save();var cx=X(D.x),cy=Y(D.y);ctx.translate(cx,cy);ctx.scale(sc,sc);ctx.translate(-cx,-cy);
    GY=D.y;LIFT=lift;ctx.save();ctx.translate(cx,cy-lift*s);ctx.rotate(sw);ctx.scale(sx,1);ctx.translate(-cx,-cy);

    OBJ[D.k]({x:D.x,y:D.y,k:D.sk||1},1,true);ctx.restore();GY=null;LIFT=0;ctx.restore();ctx.globalAlpha=1;});

  order.forEach(function(e){if(!e.P.length)return;var sh=Math.min(1,e.m)*(DARK?0.55:1),r=(e.M.mr+14);var cg=ctx.createRadialGradient(X(e.D.mx),Y(e.D.y),1,X(e.D.mx),Y(e.D.y),r*s);cg.addColorStop(0,'rgba('+(DARK?'6,2,12':'110,40,10')+','+(0.28*sh)+')');cg.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.translate(X(e.D.mx),Y(e.D.y));ctx.scale(1,0.2);ctx.translate(-X(e.D.mx),-Y(e.D.y));ctx.fillStyle=cg;ctx.fillRect(X(e.D.mx)-r*s,Y(e.D.y)-r*s,2*r*s,2*r*s);ctx.restore();});
  order.forEach(function(e){if(!e.P.length)return;var M=e.M;
    if(e.state==="mol"&&e.bond>0){ctx.lineCap="round";if(M.hb){ctx.strokeStyle=css(hex2(C.bond),0.75*e.bond);ctx.lineWidth=Math.max(1,1.3*s);ctx.setLineDash([2.5*s,3.5*s]);ctx.beginPath();M.hb.forEach(function(b){var p=e.P[b[0]],q=e.P[b[1]];if(p&&q){ctx.moveTo(X(p.x),Y(p.y));ctx.lineTo(X(q.x),Y(q.y));}});ctx.stroke();ctx.setLineDash([]);}if(M.box){ctx.strokeStyle=css(hex2(C.cell),0.55*e.bond);ctx.lineWidth=Math.max(1,1.4*s);ctx.setLineDash([5,5]);ctx.beginPath();M.box.forEach(function(b){var p=e.P[b[0]],q=e.P[b[1]];ctx.moveTo(X(p.x),Y(p.y));ctx.lineTo(X(q.x),Y(q.y));});ctx.stroke();ctx.setLineDash([]);}
    }
    var fade=e.state==="obj"?Math.max(0,e.m*1.4-0.2):1,items=[];
    if(e.state==="mol"&&e.bond>0)M.B.forEach(function(b){var p=e.P[b[0]],q=e.P[b[1]];if(p&&q)items.push({z:((p.z||0)+(q.z||0))/2-0.5,p:p,q:q,o:b[2]||1});});
    e.P.forEach(function(p){if(!p.gone)items.push({z:p.z||0,a:p});});items.sort(function(u,v){return u.z-v.z;});
    ctx.globalAlpha=Math.min(1,fade);ctx.lineCap="round";var bw=Math.max(1.6,3.6*s);
    items.forEach(function(it){if(it.a){var p=it.a,r=p.r*s;if(r<0.5)return;ctx.drawImage(sprite(C[p.el]),X(p.x)-r,Y(p.y)-r,2*r,2*r);return;}
      var p=it.p,q=it.q,x1=X(p.x),y1=Y(p.y),x2=X(q.x),y2=Y(q.y),mx=(x1+x2)/2,my=(y1+y2)/2,ba=e.bond*Math.min(1,fade);
      ctx.globalAlpha=ba;ctx.strokeStyle=DARK?"rgba(0,0,0,.55)":"rgba(60,30,20,.35)";ctx.lineWidth=bw+1.6;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
      var dbl=it.o===2,offs=dbl?[-0.62,0.62]:[0],nl0=Math.hypot(y2-y1,x2-x1)||1,ux=-(y2-y1)/nl0,uy=(x2-x1)/nl0;
      offs.forEach(function(o){var ox2=ux*o*bw,oy2=uy*o*bw;ctx.lineWidth=dbl?bw*0.6:bw;ctx.strokeStyle=tone(C[p.el],-0.08);ctx.beginPath();ctx.moveTo(x1+ox2,y1+oy2);ctx.lineTo(mx+ox2,my+oy2);ctx.stroke();ctx.strokeStyle=tone(C[q.el],-0.08);ctx.beginPath();ctx.moveTo(mx+ox2,my+oy2);ctx.lineTo(x2+ox2,y2+oy2);ctx.stroke();});
      ctx.lineWidth=bw*0.34;ctx.strokeStyle="rgba(255,250,240,.55)";var nx=-(y2-y1),ny=x2-x1,nl=Math.hypot(nx,ny)||1;nx=nx/nl*bw*0.22;ny=ny/nl*bw*0.22;ctx.beginPath();ctx.moveTo(x1-nx,y1-ny);ctx.lineTo(x2-nx,y2-ny);ctx.stroke();
      ctx.globalAlpha=Math.min(1,fade);});
    ctx.globalAlpha=1;});}
var tags=[];
function labels(){return;ents.forEach(function(e,k){var t=tags[k];if(!t){t=document.createElement("div");t.className="tag glass";labelsEl.appendChild(t);tags[k]=t;}
  if(e.label<=0){t.style.opacity=0;return;}var y=e.state==="mol"?e.D.my-(e.M?e.M.mr:60)-24:e.D.y+e.D.bb[1]-14;t.textContent=e.state==="mol"?e.D.name+" → "+e.D.mol:e.D.mol+" → "+e.D.name;
  t.style.left=X(e.state==="mol"?e.D.mx:e.D.x+e.D.bb[0]+e.D.bb[2]/2)+"px";t.style.top=Y(y)+"px";t.style.opacity=Math.min(1,e.label);});}


function placeHits(){hits.innerHTML="";ents.forEach(function(e,k){var b=document.createElement("button");b.className="hit";b.type="button";b.addEventListener("click",function(){if(e.busy)return;lastUser=performance.now();setState(e,e.state==="obj"?"mol":"obj");hint.classList.add("gone");updateHits();});b.addEventListener("pointerenter",function(){e.hvT=1;wake();});b.addEventListener("pointerleave",function(){e.hvT=0;wake();});b.addEventListener("focus",function(){e.hvT=1;wake();});b.addEventListener("blur",function(){e.hvT=0;wake();});hits.appendChild(b);e.btn=b;});
  if(false){var lb=document.createElement("button");lb.className="hit";lb.type="button";lb.setAttribute("aria-label","Have the robot pack the next item into a flask");lb.addEventListener("click",function(){lastUser=performance.now();runLab();hint.classList.add("gone");});hits.appendChild(lb);lab.btn=lb;}
updateHits();}
function box(btn,x,y,w,h){var mw=Math.max(48,w),mh=Math.max(48,h);btn.style.cssText="left:"+(x+w/2-mw/2)+"px;top:"+(y+h/2-mh/2)+"px;width:"+mw+"px;height:"+mh+"px";}
function updateHits(){ents.forEach(function(e){var D=e.D;if(e.state==="mol"){var r=(e.M?e.M.mr:60)*s;box(e.btn,X(D.mx)-r,Y(D.my)-r,2*r,2*r);}else box(e.btn,X(D.x+D.bb[0]),Y(D.y+D.bb[1]),D.bb[2]*s,D.bb[3]*s);
    e.btn.setAttribute("aria-label",e.state==="obj"?"Show the chemistry of the "+D.name.toLowerCase():"Turn it back into the "+D.name.toLowerCase());});
}


function toggleTheme(){var n=isDark()?"light":"dark";root.setAttribute("data-theme",n);try{localStorage.setItem("mlcm-theme",n);}catch(e){}document.dispatchEvent(new CustomEvent("mlcm-theme"));}
document.addEventListener("mlcm-theme",function(){setPalette();bgDirty=true;if(banner.offsetParent&&W>1){try{draw();}catch(e){}}if(isDark()&&!reduce){buildNet();setTimeout(function(){NN.forEach(function(n){n[0].forEach(function(p){p.a=1;});});wake();},500);}updateHits();wake();});
var lastUser=0,cadT=0,labT=0;
function scheduleCad(){clearTimeout(cadT);if(reduce)return;cadT=setTimeout(function(){if(!document.hidden&&banner.offsetParent&&performance.now()-lastUser>5000){
    var mols=ents.filter(function(e){return e.state==="mol";}),objs=ents.filter(function(e){return e.state==="obj"&&e.m<0.05;});
    if(mols.length>=3||(mols.length>=2&&Math.random()<0.5)){var r=mols[Math.floor(Math.random()*mols.length)];setState(r,"obj");}
    else if(objs.length>2){var o=objs[Math.floor(Math.random()*objs.length)];setState(o,"mol");}updateHits();}scheduleCad();},5200+Math.random()*2400);}
function scheduleCadOld(){clearTimeout(cadT);return;cadT=setTimeout(function(){if(!document.hidden&&banner.offsetParent&&performance.now()-lastUser>6000){var c=ents.slice(),e=c[Math.floor(Math.random()*c.length)];setState(e,e.state==="obj"?"mol":"obj");updateHits();}scheduleCad();},9000+Math.random()*3000);}
function scheduleLab(){clearTimeout(labT);return;labT=setTimeout(function(){if(!document.hidden&&banner.offsetParent)runLab();else scheduleLab();},Math.max(800,lab.next-performance.now()));}
function resize(){var r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;dpr=Math.min(2.5,window.devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);layout();ziaInit();bgDirty=true;placeHits();draw();}
var rt;window.addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(resize,120);});
document.addEventListener("visibilitychange",function(){if(!document.hidden)wake();});
setPalette();
window.__dish={show:function(){setPalette();resize();wake();scheduleCad();if(!window.__dish.started&&!reduce){window.__dish.started=true;setTimeout(function(){setState(ents[4],"mol");setTimeout(function(){setState(ents[2],"mol");updateHits();},900);updateHits();},1400);}}};

window.__dish.mini=function(c2,w,h,dl,t,hv){var sv=[ctx,ox,oy,s,W,H];ctx=c2;W=w;H=h;s=Math.max(w/470,h/280);ox=w/2-930*s;oy=h/2-560*s;
  ctx.setTransform(dl,0,0,dl,0,0);ctx.clearRect(0,0,w,h);var g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,DARK?"#0f0d1c":"#fbe9c6");g.addColorStop(1,DARK?"#2a2038":"#f5cf92");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  drawSky();drawMountain();drawPlain();drawHills();
  var f=reduce?0:1,lift=hv*(4+3*Math.sin(t*1.6))*f;GY=640;LIFT=lift;ctx.save();ctx.translate(0,-lift*s);drawPueblo({x:850,y:640+lift});ctx.restore();
  GY=662;LIFT=hv*3*f;ctx.save();ctx.translate(0,-LIFT*s);drawHorno({x:790,y:662+LIFT});ctx.restore();
  var cl=6+hv*(4*Math.sin(t*1.9+1))*f,sx=1-hv*f*(0.22-0.22*Math.cos(t*1.2));GY=684;LIFT=cl;ctx.save();var cx=X(1080),cy=Y(684);ctx.translate(cx,cy-cl*s);ctx.scale(sx,1);ctx.translate(-cx,-cy);drawChile({x:1080,y:684+cl});ctx.restore();GY=null;LIFT=0;
  ctx=sv[0];ox=sv[1];oy=sv[2];s=sv[3];W=sv[4];H=sv[5];};
})();


window.__dish?.show();
