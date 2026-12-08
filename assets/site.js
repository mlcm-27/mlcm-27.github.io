var root=document.documentElement,toggle=document.getElementById("toggle");
var ZIA='<svg class="zia" viewBox="-32 -32 64 64" aria-hidden="true"><circle r="9" fill="currentColor"/><g stroke="currentColor" stroke-width="3" stroke-linecap="round">'+[[1,0],[0,1],[-1,0],[0,-1]].map(function(d){return [-7.5,-2.5,2.5,7.5].map(function(o,i){var L=(i===1||i===2)?28:23,x1=d[0]*13+(d[1]?o:0),y1=d[1]*13+(d[0]?o:0),x2=d[0]*L+(d[1]?o:0),y2=d[1]*L+(d[0]?o:0);return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';}).join("");}).join("")+'</g></svg>';
function isDark(){var t=root.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;}
function syncToggle(){var d=isDark();if(!toggle.firstChild)toggle.innerHTML=ZIA;toggle.classList.toggle("night",d);toggle.setAttribute("aria-label",d?"Zia: switch to day":"Zia: switch to night");}
try{var sv=localStorage.getItem("mlcm-theme");if(sv)root.setAttribute("data-theme",sv);}catch(e){}
toggle.hidden=false;syncToggle();document.addEventListener("mlcm-theme",syncToggle);

toggle.addEventListener("click",function(){var n=isDark()?"light":"dark";
  function apply(){root.setAttribute("data-theme",n);try{localStorage.setItem("mlcm-theme",n);}catch(e){}document.dispatchEvent(new CustomEvent("mlcm-theme"));}
  var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!document.startViewTransition||rm){apply();return;}
  var r=toggle.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  var vt=document.startViewTransition(apply);
  vt.ready.then(function(){root.animate({clipPath:["circle(0px at "+x+"px "+y+"px)","circle("+R+"px at "+x+"px "+y+"px)"]},{duration:900,easing:"cubic-bezier(.22,.8,.2,1)",pseudoElement:"::view-transition-new(root)"});}).catch(function(){});});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){document.dispatchEvent(new CustomEvent("mlcm-theme"));});

const activeLink = document.querySelector('nav [aria-current]');
if (activeLink) activeLink.scrollIntoView({block:'nearest',inline:'nearest'});
