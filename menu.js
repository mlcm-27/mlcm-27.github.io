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
