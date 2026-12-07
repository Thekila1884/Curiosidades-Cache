var WHATSAPP="50766842106";
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
var rm=matchMedia("(prefers-reduced-motion:reduce)").matches,lenis=null,f=$("#f");
function waUrl(message){return"https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(message)}
function go(h){var t=$(h);if(!t)return;if(lenis)lenis.scrollTo(t,{offset:-70});else t.scrollIntoView({behavior:rm?"auto":"smooth"})}
var hd=$("#hd");addEventListener("scroll",function(){hd.classList.toggle("s",scrollY>20)},{passive:true});
var bg=$("#bg"),mn=$("#menu");function mt(o){mn.classList.toggle("o",o);bg.setAttribute("aria-expanded",o);bg.textContent=o?"Cerrar":"Menú"}
bg.onclick=function(){mt(!mn.classList.contains("o"))};
$$('a[href^="#"]').forEach(function(a){a.onclick=function(e){e.preventDefault();mt(false);go(a.getAttribute("href"))}});
// Servicios
[["Internet por fibra óptica","Conexión estable para hogares, comercios y empresas, instalada y configurada por nuestro equipo técnico.","Internet por fibra óptica"],
["Antenas en puntos estratégicos","Señal para zonas de la provincia de Colón donde la fibra aún no llega, con enlaces por antena.","Internet por antena"],
["Cámaras y control de acceso","Vigilancia y control de entradas para saber qué ocurre en tu propiedad y quién ingresa.","Cámaras y control de acceso"],
["Cercos eléctricos y alarmas","Protección del perímetro y alertas a tiempo, con otros equipos de seguridad según tu proyecto.","Cerco eléctrico y alarmas"],
["Tienda de equipos tecnológicos","Equipos de tecnología y conectividad con asesoría para elegir bien. Si quieres, los instalamos.","Compra de equipos"]].forEach(function(s){
var r=document.createElement("div");r.className="r";r.innerHTML="<h3>"+s[0]+"</h3><p>"+s[1]+"</p>";
var b=document.createElement("a");b.className="service-cta";b.textContent="Cotizar";b.setAttribute("aria-label","Cotizar "+s[0]+" por WhatsApp");b.href=waUrl("Hola, quiero cotizar: "+s[0]+".");b.target="_blank";b.rel="noopener noreferrer";r.appendChild(b);$("#svc").appendChild(r)});
// Entradas y scroll suave
if(window.gsap&&window.ScrollTrigger&&!rm){gsap.registerPlugin(ScrollTrigger);
if(window.Lenis){lenis=new Lenis({lerp:.1});lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}
gsap.from("[data-h]",{y:40,opacity:0,duration:1.1,ease:"power3.out",stagger:.15,delay:.1});
$$("section:not(.hero) h2,.lead,.r,.cols div,.steps div,details,form").forEach(function(el){gsap.from(el,{y:30,opacity:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 90%",once:true}})})}
// Formulario
f.addEventListener("submit",function(e){e.preventDefault();var ok=true,m={n:"Escribe tu nombre.",t:"Indica un teléfono válido.",s:"Indica tu sector."};
["n","t","s"].forEach(function(k){var i=f.elements[k],er=i.parentNode.querySelector(".err"),val=i.value.trim(),bad=!val||(k==="t"&&val.replace(/\D/g,"").length<7);i.setAttribute("aria-invalid",bad);er.textContent=bad?m[k]:"";if(bad&&ok){i.focus();ok=false}});if(!ok)return;
var d=new FormData(f),t="Hola, soy "+d.get("n")+" ("+d.get("t")+"), del sector "+d.get("s")+". Me interesa: "+d.get("v")+"."+(d.get("d")?" "+d.get("d"):""),url=waUrl(t),link=$("#open-wa");
link.href=url;$("#ok").classList.add("on");var tab=window.open(url,"_blank");if(tab)tab.opener=null;else link.focus()});
