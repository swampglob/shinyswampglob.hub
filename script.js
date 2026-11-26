'use strict';
document.documentElement.classList.add('js');
const $=id=>document.getElementById(id);
const menu=$('menu'),nav=$('nav-links');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const audio=$('audioID'),starts=[0,190,305,410,515,670,1111,1356];
audio.volume=.4;
const track=()=>starts.reduce((n,t,i)=>audio.currentTime>=t?i:n,0);
const format=t=>Number.isFinite(t)?`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`:'0:00';
function update(){const d=audio.duration;$('track').textContent=`Track ${track()+1}`;$('time').textContent=`${format(audio.currentTime)} / ${format(d)}`;$('seek').value=Number.isFinite(d)&&d>0?audio.currentTime/d*100:0;$('play').textContent=audio.paused?'▶':'Ⅱ';$('play').setAttribute('aria-label',audio.paused?'Play':'Pause')}
function play(){audio.play().then(()=>{$('audio-status').textContent=''}).catch(()=>{$('audio-status').textContent='Unable to play audio. Try again.'})}
$('play').onclick=()=>audio.paused?play():audio.pause();
function jump(delta){if(!Number.isFinite(audio.duration))return;const valid=starts.filter(t=>t<audio.duration);audio.currentTime=valid[(track()+delta+valid.length)%valid.length];update()}
$('prev').onclick=()=>jump(-1);$('next').onclick=()=>jump(1);
$('seek').oninput=e=>{if(Number.isFinite(audio.duration))audio.currentTime=audio.duration*Number(e.target.value)/100};$('volume').oninput=e=>audio.volume=Number(e.target.value);
['loadedmetadata','timeupdate','play','pause','ended','seeked'].forEach(event=>audio.addEventListener(event,update));audio.addEventListener('error',()=>{$('audio-status').textContent='Playlist unavailable.'});
const dialog=$('lightbox');let gallery=[],index=0,trigger;
function show(){const img=gallery[index].querySelector('img');dialog.querySelector('img').src=img.src;dialog.querySelector('img').alt=img.alt;$('gallery-count').textContent=`${index+1} / ${gallery.length}`}
function move(delta){index=(index+delta+gallery.length)%gallery.length;show()}
document.querySelectorAll('.gallery-button').forEach(b=>b.addEventListener('click',()=>{trigger=b;gallery=[...b.closest('ul').querySelectorAll('.gallery-button')];index=gallery.indexOf(b);show();dialog.showModal()}));
$('close-gallery').onclick=()=>dialog.close();$('gallery-prev').onclick=()=>move(-1);$('gallery-next').onclick=()=>move(1);dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>trigger?.focus());dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)});
