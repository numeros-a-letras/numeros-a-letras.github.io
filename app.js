(function(){"use strict";
var U="cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve".split(" ");
var T=["","","","treinta","cuarenta","cincuenta","sesenta","setenta","ochenta","noventa"],C=["","ciento","doscientos","trescientos","cuatrocientos","quinientos","seiscientos","setecientos","ochocientos","novecientos"];
function h(n){if(n<30)return U[n];if(n<100)return T[n/10|0]+(n%10?" y "+U[n%10]:"");if(n===100)return"cien";return C[n/100|0]+(n%100?" "+h(n%100):"");}
function apo(s){return s.replace(/veintiuno$/,"veintiún").replace(/uno$/,"un");}
function th(n){var m=Math.floor(n/1000),r=n%1000;return(m?(m===1?"mil":apo(h(m))+" mil"):"")+(r||!m?(m?" ":"")+h(r):"");}
function words(n){var m=Math.floor(n/1e6),r=n%1e6;return(m?(m===1?"un millón":apo(th(m))+" millones"):"")+(r||!m?(m?" ":"")+th(r):"");}
function parse(s){s=String(s).replace(/[\s€]/g,"");var i,d="";
if(/^\d{1,3}(\.\d{3})+(,\d*)?$/.test(s)){s=s.replace(/\./g,"");}else if(/^\d{1,3}(,\d{3})+\.\d+$/.test(s)){s=s.replace(/,/g,"");}
var m=/^(\d+)(?:[.,](\d*))?$/.exec(s);if(!m)return null;i=m[1].replace(/^0+(?=\d)/,"");d=m[2]||"";return i.length>12?null:{i:+i,d:d};}
function euros(p){if(/[1-9]/.test(p.d.slice(2)))return null;var c=+(p.d+"00").slice(0,2),n=p.i;
var e=n===1?"un euro":apo(words(n))+(n>=1e6&&n%1e6===0?" de":"")+" euros",k=c===1?"un céntimo":apo(h(c))+" céntimos";return c?(n?e+" con "+k:k):e;}
function plain(p){var d=p.d,z=/^0*/.exec(d)[0].length;if(!d||z===d.length)return words(p.i);return words(p.i)+" coma "+"cero ".repeat(z)+(d.length-z>12?"":words(+d.slice(z)));}
if(typeof module!=="undefined"){module.exports={words:words,parse:parse,euros:euros,plain:plain};return;}
var $=function(i){return document.getElementById(i);},eur=true,cap=false;
function render(){var v=$("n").value,p=parse(v),r=p&&(eur?euros(p):p.d.length>12?null:plain(p));
$("me").setAttribute("aria-pressed",eur);$("mn").setAttribute("aria-pressed",!eur);$("up").setAttribute("aria-pressed",cap);
$("cp").disabled=!r;$("r").className=r||!v?"big":"err";
$("r").textContent=r?(cap?r.toUpperCase():r[0].toUpperCase()+r.slice(1)):!v?"Escribe una cantidad":p?(eur?"Un importe en euros admite dos decimales como máximo.":"Demasiados decimales."):"No reconozco el número. Usa hasta 12 cifras enteras, por ejemplo 1.250,50.";
$("read").textContent=p?"Número leído: "+p.i.toLocaleString("es-ES",{useGrouping:"always"})+(p.d?","+p.d:"")+(eur?" €":""):"";}
$("me").onclick=function(){eur=true;render();};$("mn").onclick=function(){eur=false;render();};$("up").onclick=function(){cap=!cap;render();};$("n").oninput=render;
$("cp").onclick=function(){var b=this,d=function(t){b.textContent=t;setTimeout(function(){b.textContent="Copiar";},1600);};navigator.clipboard.writeText($("r").textContent).then(function(){d("Copiado");},function(){d("Selecciona y copia");});};
render();
})();
