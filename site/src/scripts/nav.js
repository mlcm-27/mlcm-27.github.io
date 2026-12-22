const root=document.documentElement;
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

  var toggle=document.getElementById("toggle");
  function isDark(){var t=root.getAttribute("data-theme");return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;}
  function syncToggle(){toggle.setAttribute("aria-label",isDark()?"Switch to light theme":"Switch to dark theme");}
  syncToggle();document.addEventListener("mlcm-theme",syncToggle);

  toggle.addEventListener("click",function(){var n=isDark()?"light":"dark";
    function apply(){root.setAttribute("data-theme",n);try{localStorage.setItem("mlcm-edition-theme",n);}catch(e){}document.dispatchEvent(new CustomEvent("mlcm-theme"));}
    var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(!document.startViewTransition||rm){apply();return;}
    var r=toggle.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    var vt=document.startViewTransition(apply);
    vt.ready.then(function(){root.animate({clipPath:["circle(0px at "+x+"px "+y+"px)","circle("+R+"px at "+x+"px "+y+"px)"]},{duration:480,easing:"cubic-bezier(.22,.8,.2,1)",pseudoElement:"::view-transition-new(root)"});}).catch(function(){});});
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change",function(){document.dispatchEvent(new CustomEvent("mlcm-theme"));});
