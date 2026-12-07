// Depende de la variable global "rm" definida en main.js
// Fondo de red que reacciona al cursor
(function(){var c=$("#net"),x=c.getContext("2d"),W,H,N=[],P=[],mx=-999,my=-999,sx=-999,sy=-999,px=0,py=0,qx=0,qy=0,R=210;
function size(){var d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
var n=W<700?34:Math.min(96,Math.round(W/15));N=[];for(var i=0;i<n;i++)N.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,z:.4+Math.random()*.6})}
addEventListener("pointermove",function(e){mx=e.clientX;my=e.clientY;if(sx<-900){sx=mx;sy=my}px=mx/W-.5;py=my/H-.5},{passive:true});
document.addEventListener("pointerleave",function(){mx=my=-999});
function draw(){sx+=(mx-sx)*.14;sy+=(my-sy)*.14;qx+=(px-qx)*.05;qy+=(py-qy)*.05;x.clearRect(0,0,W,H);var on=mx>-900&&!rm,L=W<700?120:155;
if(on){var g=x.createRadialGradient(sx,sy,0,sx,sy,340);g.addColorStop(0,"rgba(0,200,255,.15)");g.addColorStop(.5,"rgba(22,119,255,.05)");g.addColorStop(1,"rgba(22,119,255,0)");x.fillStyle=g;x.fillRect(0,0,W,H)}
N.forEach(function(n){if(!rm){n.x+=n.vx;n.y+=n.vy;if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1;
if(on){var dx=n.x-sx,dy=n.y-sy,d=Math.hypot(dx,dy)||1;if(d<R){var f=(1-d/R)*.5;n.vx+=dx/d*f*.12;n.vy+=dy/d*f*.12}}
n.vx*=.992;n.vy*=.992;var s=Math.hypot(n.vx,n.vy);if(s<.12){n.vx+=(Math.random()-.5)*.02;n.vy+=(Math.random()-.5)*.02}if(s>1.2){n.vx*=1.2/s;n.vy*=1.2/s}}
n.dx=n.x+qx*n.z*46;n.dy=n.y+qy*n.z*46;n.p=on?Math.max(0,1-Math.hypot(n.dx-sx,n.dy-sy)/R):0});
for(var i=0;i<N.length;i++){var a=N[i];for(var j=i+1;j<N.length;j++){var b=N[j],d=Math.hypot(a.dx-b.dx,a.dy-b.dy);if(d<L){x.globalAlpha=(1-d/L)*.26*(1+(a.p+b.p)*2.4);x.strokeStyle="#00C8FF";x.lineWidth=1;x.beginPath();x.moveTo(a.dx,a.dy);x.lineTo(b.dx,b.dy);x.stroke();
if(!rm&&P.length<8&&Math.random()<.0007)P.push({a:a,b:b,t:0})}}
if(on&&a.p>0){x.globalAlpha=a.p*.55;x.strokeStyle="#4DA3FF";x.beginPath();x.moveTo(sx,sy);x.lineTo(a.dx,a.dy);x.stroke()}
x.globalAlpha=.35+.65*a.p;x.fillStyle=a.p>.3?"#FFFFFF":"#00C8FF";x.beginPath();x.arc(a.dx,a.dy,1+a.z*1.1+a.p*1.4,0,6.3);x.fill()}
P=P.filter(function(p){p.t+=.016;var X=p.a.dx+(p.b.dx-p.a.dx)*p.t,Y=p.a.dy+(p.b.dy-p.a.dy)*p.t;x.globalAlpha=1;x.shadowColor="#00C8FF";x.shadowBlur=12;x.fillStyle="#00C8FF";x.beginPath();x.arc(X,Y,2.2,0,6.3);x.fill();x.shadowBlur=0;return p.t<1});
x.globalAlpha=1;c.style.opacity=Math.max(.45,1-scrollY/(H*1.4));if(!rm)requestAnimationFrame(draw)}
size();draw();addEventListener("resize",function(){size();if(rm)draw()})})();
