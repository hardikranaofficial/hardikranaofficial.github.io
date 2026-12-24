'use strict';
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('nav');
const closeMenu=()=>{menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.textContent='☰';nav.classList.remove('open')};
menu.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true'){closeMenu()}else{menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close menu');menu.textContent='✕';nav.classList.add('open')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
window.matchMedia('(min-width:721px)').addEventListener?.('change',e=>{if(e.matches)closeMenu()});

const allPhotos=[...document.querySelectorAll('.gallery-tile')],featured=[...document.querySelectorAll('.feature')];
const filters=[...document.querySelectorAll('.filter')],toolbar=document.querySelector('.gallery-toolbar'),count=document.querySelector('.photo-count'),moreWrap=document.querySelector('.more-wrap'),more=document.querySelector('#more-photos');
let category='all',limit=12;
function matches(){return allPhotos.filter(p=>category==='all'||p.dataset.category===category)}
function renderGallery(){
 const current=matches(),visible=new Set(current.slice(0,limit));
 allPhotos.forEach(p=>{p.hidden=!visible.has(p)});
 count.textContent='Showing '+visible.size+' of '+current.length+' photographs';
 moreWrap.hidden=visible.size>=current.length;
 filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));
}
filters.forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;limit=12;renderGallery()}));
more.addEventListener('click',()=>{const old=limit;limit+=12;renderGallery();const next=matches()[old];if(next)next.focus({preventScroll:true})});
toolbar.hidden=false;renderGallery();

const dialog=document.querySelector('#lightbox'),large=document.querySelector('#large-image'),cap=document.querySelector('#image-caption');
let active=0,collection=[],previousFocus;
const show=i=>{active=(i+collection.length)%collection.length;const item=collection[active],source=item.querySelector('img');large.src=source.src;large.alt=source.alt;cap.textContent=item.dataset.caption+' · '+(active+1)+' / '+collection.length};
[...featured,...allPhotos].forEach(item=>item.addEventListener('click',()=>{
 previousFocus=item;collection=item.dataset.category==='featured'?featured:matches();
 show(collection.indexOf(item));dialog.showModal();document.body.style.overflow='hidden';document.querySelector('#close-image').focus();
}));
document.querySelector('#next-image').addEventListener('click',()=>show(active+1));
document.querySelector('#previous-image').addEventListener('click',()=>show(active-1));
document.querySelector('#close-image').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{document.body.style.overflow='';previousFocus?.focus({preventScroll:true})});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(active+1);if(e.key==='ArrowLeft')show(active-1)});
let startX=0;
large.addEventListener('touchstart',e=>{startX=e.changedTouches[0].screenX},{passive:true});
large.addEventListener('touchend',e=>{const delta=e.changedTouches[0].screenX-startX;if(Math.abs(delta)>45)show(active+(delta<0?1:-1))},{passive:true});
