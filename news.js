/* новости v1 */
(function(){
var OWNER='ordensspange-tech',REPO='ordensspange-tech.github.io';
function b64dec(s){var bin=atob(s.replace(/\s/g,''));return new TextDecoder().decode(Uint8Array.from(bin,function(c){return c.charCodeAt(0);}));}
function extract(text){var eq=text.indexOf('='),start=-1;for(var i=eq+1;i<text.length;i++){if(text[i]==='{'||text[i]==='['){start=i;break;}}if(start<0)return null;var depth=0,q=null,esc=false;for(var i=start;i<text.length;i++){var c=text[i];if(esc){esc=false;continue;}if(q){if(c==='\\')esc=true;else if(c===q)q=null;continue;}if(c==='"'||c==="'"||c==='`'){q=c;continue;}if(c==='{'||c==='[')depth++;else if(c==='}'||c===']'){depth--;if(depth===0){try{return JSON.parse(text.slice(start,i+1));}catch(e){return null;}}}}return null;}
function eachNode(v,fn){if(Array.isArray(v)){v.forEach(function(x){eachNode(x,fn);});return;}if(v&&typeof v==='object'){fn(v);Object.keys(v).forEach(function(k){eachNode(v[k],fn);});}}
function childArrays(n){return Object.keys(n).filter(function(k){return Array.isArray(n[k])&&n[k].length&&typeof n[k][0]==='object';});}
function titleMap(data){
  var map={};
  function rec(v,prefix){
    if(Array.isArray(v)){v.forEach(function(x){rec(x,prefix);});return;}
    if(!v||typeof v==='object')return;
    var p=v.path||((v.slug&&prefix)?prefix+'/'+v.slug:null);
    if(p&&v.title)map[p]=v.title;
    childArrays(v).forEach(function(k){v[k].forEach(function(c){rec(c,p||prefix);});});
  }
  rec(data,'');return map;
}
function parse(m){
  var r;
  if((r=m.match(/^Награда:\s*(.+)$/)))return{p:r[1].trim(),t:'new'};
  if((r=m.match(/^Обновл[её]н[а]?\s+награда:\s*(.+)$/)))return{p:r[1].trim(),t:'upd'};
  if((r=m.match(/^Галерея:\s*\+\d+[^:]*:\s*(.+)$/)))return{p:r[1].trim(),t:'gal'};
  if((r=m.match(/^Лот\s*(\d+):\s*(.+)$/)))return{p:r[2].trim(),t:'lot',n:r[1]};
  if((r=m.match(/^(?:Правка статьи|Фото статьи|Обновлён\s+\d+):\s*(.+)$/)))return{p:r[1].trim(),t:'edit'};
  return null;
}
function ago(iso){
  var d=Math.floor((Date.now()-new Date(iso))/864e5);
  if(d<=0)return'сегодня';if(d===1)return'вчера';
  if(d<7)return d+' дн. назад';
  return new Date(iso).toLocaleDateString('ru-RU');
}
async function run(){
  var hs=[].slice.call(document.querySelectorAll('h1,h2,h3'));
  var head=null;hs.forEach(function(h){if(!head&&/новост/i.test(h.textContent))head=h;});
  if(!head)return;
  var box=head.nextElementSibling;
  if(!box||/^(H1|H2|H3|FOOTER)$/.test(box.tagName)){box=document.createElement('div');head.parentNode.insertBefore(box,head.nextSibling);}
  var cs=null,titles={};
  try{var s=sessionStorage.getItem('saNews3');if(s){var j=JSON.parse(s);if(Date.now()-j.t<6e5){cs=j.c;titles=j.m;}}}catch(e){}
  if(!cs){
    var r=await fetch('https://api.github.com/repos/'+OWNER+'/'+REPO+'/commits?per_page=100');
    if(!r.ok)return;
    var commits=await r.json();
    try{
      var cr=await fetch('https://api.github.com/repos/'+OWNER+'/'+REPO+'/contents/catalog.js');
      if(cr.ok){var cj=await cr.json();titles=titleMap(extract(b64dec(cj.content))||{});}
    }catch(e){}
    cs=commits.map(function(c){return{m:c.commit.message.split('\n')[0],d:c.commit.author.date};});
    try{sessionStorage.setItem('saNews3',JSON.stringify({t:Date.now(),c:cs,m:titles}));}catch(e){}
  }
  var groups=[],cur=null;
  cs.forEach(function(c){
    var e=parse(c.m);if(!e)return;
    if(!cur||cur.p!==e.p){cur={p:e.p,d:c.d,types:{},lots:[]};groups.push(cur);}
    cur.types[e.t]=1;
    if(e.t==='lot'&&cur.lots.indexOf(e.n)<0)cur.lots.push(e.n);
  });
  groups=groups.slice(0,15);
  box.innerHTML='';
  if(!groups.length){box.textContent='Пока новостей нет.';return;}
  groups.forEach(function(g){
    var name=titles[g.p]||g.p.split('/').pop().replace(/-/g,' ');
    var label=g.types['new']?'Новая награда':(g.types['lot']?'Новые экземпляры':'Обновление');
    var d=document.createElement('div');
    d.style.cssText='background:#fff;border:1px solid #e3ddd2;border-radius:10px;padding:12px 14px;margin:10px 0;font-size:15px';
    var html='<div style="color:#8a8071;font-size:12px;margin-bottom:4px">'+label+' · '+ago(g.d)+'</div>';
    html+='<a href="/'+g.p+'/" style="color:#8e1f2f;font-weight:bold;text-decoration:none">'+name+'</a>';
    if(g.lots.length){
      html+='<div style="margin-top:6px;font-size:13px">Лоты: ';
      html+=g.lots.map(function(n){return'<a href="/'+g.p+'/lot-'+n+'.html" style="color:#6b6152">'+n+'</a>';}).join(' · ');
      html+='</div>';
    }
    d.innerHTML=html;box.appendChild(d);
  });
}
window.addEventListener('load',function(){setTimeout(function(){run().catch(function(){});},400);});
})();
