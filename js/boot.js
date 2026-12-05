/* OpenShift Visual — js/boot.js
   Carrega só os textos do idioma em uso e, depois deles, a aplicação, nesta ordem. */
(function(){
  var l,q=/[?&]lang=(pt|en)\b/.exec(location.search);
  if(q){l=q[1];try{localStorage.setItem('ocp-lang',l)}catch(e){}}
  else try{l=localStorage.getItem('ocp-lang')}catch(e){}
  if(l!=='pt'&&l!=='en')l=(navigator.language||'pt').toLowerCase().indexOf('pt')===0?'pt':'en';
  window.K8S_LANG=l;
  try{if(localStorage.getItem('ocp-side')==='0')document.body.classList.add('sidecol')}catch(e){}
  function add(src,cb){var s=document.createElement('script');s.src=src;s.async=false;if(cb){s.onload=cb;s.onerror=cb}document.head.appendChild(s)}
  ['i18n/'+l+'.js','js/content.js','js/renderer.js','js/ui.js'].forEach(function(src){add(src)});
  var loaded={};
  window.K8S_load=function(list,cb){
    list=list.filter(function(s){return !loaded[s]});
    if(!list.length){cb();return}
    list.forEach(function(src,i){loaded[src]=1;add(src,i===list.length-1?cb:null)});
  };
  window.K8S_loadLang=function(lang,cb){
    if(window.TXT&&window.TXT[lang]&&window.TXT[lang].les){cb();return}
    add('i18n/'+lang+'.js',cb);
  };
})();
