var root=document.documentElement;
try{var sv=localStorage.getItem("mlcm-edition-theme");if(sv)root.setAttribute("data-theme",sv);}catch(e){}

document.addEventListener("DOMContentLoaded",function(){
  var toggle=document.getElementById("toggle");
  var DISC='<svg viewBox="0 0 40 40" fill="currentColor" aria-hidden="true"><circle cx="20" cy="20" r="17.75" fill="none" stroke="currentColor" stroke-width="1.55"/><path d="M20 2.25a17.75 17.75 0 0 0 0 35.5Z"/><circle cx="21" cy="5" r="1.47"/><circle cx="24" cy="5" r="1.26"/><circle cx="27" cy="5" r="1.05"/><circle cx="20" cy="8" r="1.54"/><circle cx="23" cy="8" r="1.33"/><circle cx="26" cy="8" r="1.12"/><circle cx="29" cy="8" r="0.9"/><circle cx="32" cy="8" r="0.69"/><circle cx="21" cy="11" r="1.47"/><circle cx="24" cy="11" r="1.26"/><circle cx="27" cy="11" r="1.05"/><circle cx="30" cy="11" r="0.83"/><circle cx="33" cy="11" r="0.62"/><circle cx="20" cy="14" r="1.54"/><circle cx="23" cy="14" r="1.33"/><circle cx="26" cy="14" r="1.12"/><circle cx="29" cy="14" r="0.9"/><circle cx="32" cy="14" r="0.69"/><circle cx="35" cy="14" r="0.48"/><circle cx="21" cy="17" r="1.47"/><circle cx="24" cy="17" r="1.26"/><circle cx="27" cy="17" r="1.05"/><circle cx="30" cy="17" r="0.83"/><circle cx="33" cy="17" r="0.62"/><circle cx="36" cy="17" r="0.41"/><circle cx="20" cy="20" r="1.54"/><circle cx="23" cy="20" r="1.33"/><circle cx="26" cy="20" r="1.12"/><circle cx="29" cy="20" r="0.9"/><circle cx="32" cy="20" r="0.69"/><circle cx="35" cy="20" r="0.48"/><circle cx="21" cy="23" r="1.47"/><circle cx="24" cy="23" r="1.26"/><circle cx="27" cy="23" r="1.05"/><circle cx="30" cy="23" r="0.83"/><circle cx="33" cy="23" r="0.62"/><circle cx="36" cy="23" r="0.41"/><circle cx="20" cy="26" r="1.54"/><circle cx="23" cy="26" r="1.33"/><circle cx="26" cy="26" r="1.12"/><circle cx="29" cy="26" r="0.9"/><circle cx="32" cy="26" r="0.69"/><circle cx="35" cy="26" r="0.48"/><circle cx="21" cy="29" r="1.47"/><circle cx="24" cy="29" r="1.26"/><circle cx="27" cy="29" r="1.05"/><circle cx="30" cy="29" r="0.83"/><circle cx="33" cy="29" r="0.62"/><circle cx="20" cy="32" r="1.54"/><circle cx="23" cy="32" r="1.33"/><circle cx="26" cy="32" r="1.12"/><circle cx="29" cy="32" r="0.9"/><circle cx="32" cy="32" r="0.69"/><circle cx="21" cy="35" r="1.47"/><circle cx="24" cy="35" r="1.26"/><circle cx="27" cy="35" r="1.05"/></svg>';
  function isDark(){var t=root.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;}
  function syncToggle(){var d=isDark();if(!toggle.firstChild)toggle.innerHTML=DISC;toggle.classList.toggle("night",d);toggle.setAttribute("aria-label",d?"Switch to day":"Switch to night");}
  toggle.title="Switch between light and dark";toggle.hidden=false;syncToggle();document.addEventListener("mlcm-theme",syncToggle);

  toggle.addEventListener("click",function(){var n=isDark()?"light":"dark";
    function apply(){root.setAttribute("data-theme",n);try{localStorage.setItem("mlcm-edition-theme",n);}catch(e){}document.dispatchEvent(new CustomEvent("mlcm-theme"));}
    var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(!document.startViewTransition||rm){apply();return;}
    var r=toggle.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    var vt=document.startViewTransition(apply);
    vt.ready.then(function(){root.animate({clipPath:["circle(0px at "+x+"px "+y+"px)","circle("+R+"px at "+x+"px "+y+"px)"]},{duration:900,easing:"cubic-bezier(.22,.8,.2,1)",pseudoElement:"::view-transition-new(root)"});}).catch(function(){});});
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){document.dispatchEvent(new CustomEvent("mlcm-theme"));});

  const nav = document.querySelector('nav');
  const activeLink = nav.querySelector('[aria-current]');
  if (activeLink && nav.scrollWidth > nav.clientWidth) {
    const edge = activeLink.getBoundingClientRect().right - nav.getBoundingClientRect().right;
    if (edge > 0) nav.scrollLeft += edge + 14;
  }
});
