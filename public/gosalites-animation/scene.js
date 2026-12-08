
var IW=2400,IH=1600,SC=[1132,701],LG=[652,340,181],ROT=-4,B=[{"id": 0, "t": "pop", "a": 0.44, "d": 0.08, "cx": 405.0, "cy": 575.0}, {"id": 1, "t": "rise", "a": 0.5, "d": 0.07, "cx": 387.5, "cy": 905.0}, {"id": 2, "t": "rise", "a": 0.54, "d": 0.08, "cx": 405.0, "cy": 1170.0}, {"id": 3, "t": "pop", "a": 0.8, "d": 0.08, "cx": 1165.0, "cy": 390.0}, {"id": 4, "t": "rise", "a": 0.822, "d": 0.08, "cx": 1155.0, "cy": 640.5}, {"id": 5, "t": "rise", "a": 0.844, "d": 0.08, "cx": 1155.0, "cy": 718.5}, {"id": 6, "t": "rise", "a": 0.866, "d": 0.08, "cx": 1162.5, "cy": 776.0}, {"id": 7, "t": "rise", "a": 0.888, "d": 0.08, "cx": 1155.0, "cy": 840.0}, {"id": 8, "t": "rise", "a": 0.91, "d": 0.08, "cx": 1155.0, "cy": 925.0}, {"id": 9, "t": "rise", "a": 0.932, "d": 0.08, "cx": 1155.0, "cy": 1025.0}, {"id": 10, "t": "rise", "a": 0.954, "d": 0.08, "cx": 1156.0, "cy": 1157.5}, {"id": 11, "t": "pop", "a": 0.8, "d": 0.07, "cx": 1755.0, "cy": 410.0}, {"id": 12, "t": "rise", "a": 0.83, "d": 0.07, "cx": 2020.0, "cy": 395.0}, {"id": 13, "t": "pop", "a": 0.86, "d": 0.06, "cx": 1737.5, "cy": 704.5}, {"id": 14, "t": "pop", "a": 0.87, "d": 0.06, "cx": 1920.0, "cy": 704.5}, {"id": 15, "t": "pop", "a": 0.88, "d": 0.06, "cx": 2097.5, "cy": 704.5}, {"id": 16, "t": "pop", "a": 0.89, "d": 0.06, "cx": 1737.5, "cy": 882.5}, {"id": 17, "t": "pop", "a": 0.9, "d": 0.06, "cx": 1920.0, "cy": 882.5}, {"id": 18, "t": "pop", "a": 0.91, "d": 0.06, "cx": 2097.5, "cy": 882.5}, {"id": 19, "t": "pop", "a": 0.92, "d": 0.06, "cx": 1737.5, "cy": 1067.5}, {"id": 20, "t": "pop", "a": 0.93, "d": 0.06, "cx": 1920.0, "cy": 1067.5}, {"id": 21, "t": "pop", "a": 0.94, "d": 0.06, "cx": 2097.5, "cy": 1067.5}];
var st=document.getElementById('stage'),sc=document.getElementById('scene'),s2=document.getElementById('scene2'),tr=document.getElementById('track'),
 scr=document.getElementById('scr'),env=document.getElementById('env'),bs=[].slice.call(document.querySelectorAll('.bs')),bs2=[].slice.call(document.querySelectorAll('.bs2')),
 hint=document.getElementById('hint'),capt=document.getElementById('capt'),btn=document.getElementById('r'),
 g2=document.getElementById('g2'),g3=document.getElementById('g3');
B.forEach(function(b){b.el=document.getElementById('bd'+b.id)});
function cl(x){return Math.max(0,Math.min(1,x))}
function eo(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
function lerp(a,b,t){return a+(b-a)*t}
var timelineU=0;
function play(){if(timelineU>.05)return;st.classList.remove('go');void st.offsetWidth;st.classList.add('go')}
btn.onclick=play;st.onclick=play;
var BIRD=[{g:g2,s:[-1500,-1300],c:[-300,-1000],cx:1154,cy:745,a:.54,r:-18},{g:g3,s:[1500,-1400],c:[400,-1050],cx:1920,cy:745,a:.58,r:18}];
function bird(o,q){
 var f=cl((q-o.a)/.24);if(f<=0){o.g.setAttribute('opacity',0);return}
 var t=1-Math.pow(1-f,2.2),u=1-t;
 var dx=u*u*o.s[0]+2*u*t*o.c[0],dy=u*u*o.s[1]+2*u*t*o.c[1]+Math.sin(f*18)*34*u;
 var rot=o.r*u+Math.sin(f*18)*7*u,s=lerp(.3,1,t),fx=1-.24*Math.abs(Math.sin(f*20))*u;
 o.g.setAttribute('transform','translate('+dx+' '+dy+') translate('+o.cx+' '+o.cy+') rotate('+rot+') scale('+(s*fx)+' '+s+') translate('+(-o.cx)+' '+(-o.cy)+')');
 o.g.setAttribute('opacity',Math.min(1,f*6));
}

var s4=document.getElementById('scene4'),pin=document.getElementById('pin'),E=function(i){return document.getElementById(i)};
var cv=E('cover'),fgs=E('figs'),gir=E('girl'),clg=E('clogo'),pgR=E('pgR'),leaf=E('leaf');
var BKS=[{b:E('dback'),s:E('dbacks'),H:2000,a:.82,r:7},{b:E('dfront'),s:E('dfronts'),H:2000,a:.90,r:-5}];
function camAt(r,vw,vh){
 var Za=Math.min(.86*vh/828,.8*vw/788),Zb=Math.min(vw/2400,vh/1614)*.96,Zc=Math.min(vw/2046,vh/1614)*.96;
 var A=[1775,878,Za],Bc=[1200,807,Zb],C=[3423,807,Zc];
 function mix(a,b,t){return {cx:lerp(a[0],b[0],t),cy:lerp(a[1],b[1],t),Z:Math.exp(lerp(Math.log(a[2]),Math.log(b[2]),t))}}
 if(r<.5)return mix(A,A,0);
 if(r<.74)return mix(A,Bc,eo(cl((r-.5)/.22)));
 return mix(Bc,C,eo(cl((r-.76)/.1)));
}
function fall(f,H){if(f<=0)return -H;if(f<.62){var t=f/.62;return -H*(1-t*t)}
 if(f<.82){return -70*Math.sin(Math.PI*(f-.62)/.2)}
 if(f<.94){return -24*Math.sin(Math.PI*(f-.82)/.12)}return 0}
function upd4(r,vw,vh,cm){
 var c=Math.round(lerp(255,243,cl(r/.08)));pin.style.background='rgb('+c+','+c+','+c+')';
 s4.style.visibility=r>0?'visible':'hidden';
 s4.style.transform='translate('+(vw/2-cm.cx*cm.Z)+'px,'+(vh/2-cm.cy*cm.Z)+'px) scale('+cm.Z+')';
 var a=eo(cl(r/.08));cv.style.opacity=a;cv.style.transform='translateY('+lerp(40,0,a)+'px)';
 clg.style.opacity=cl((r-.20)/.04);
 var g=eo(cl((r-.24)/.10));gir.style.opacity=g>0?1:0;gir.style.transform='translateY('+lerp(360,0,g)+'px)';
 var d=eo(cl((r-.36)/.10)),gl=Math.sin(Math.PI*d);
 fgs.style.opacity=d;fgs.style.transform='scale('+lerp(.94,1,d)+')';
 fgs.style.filter=d>0&&d<1?'brightness('+lerp(.5,1.25,gl)+') drop-shadow(0 0 '+(40*gl)+'px rgba(255,255,255,'+(.95*gl)+'))':'none';
 var pg=cl((r-.50)/.05);pgR.style.opacity=pg;leaf.style.opacity=pg>0?1:0;
 leaf.style.transform='rotateY('+(180*(1-eo(cl((r-.56)/.16))))+'deg)';
 BKS.forEach(function(k){var f=cl((r-k.a)/.08),g2=cl(f/.62),y=fall(f,k.H),rt=k.r*(1-g2)+Math.sin(f*40)*1.2*(1-f);
  k.b.style.opacity=f>0?1:0;k.b.style.transform='translateY('+y+'px) rotate('+rt+'deg)';
  k.s.style.opacity=.5*g2*g2;k.s.style.transform='translate(34px,50px) scale('+(1+(1-g2)*.25)+')'});
}

var S7=E('s7'),S8=E('s8'),S9=E('s9'),bs7=[].slice.call(document.querySelectorAll('.bs7')),TL=[].slice.call(document.querySelectorAll('.tl')),
 pb7=E('p7b'),pd7=E('p7d'),nP=E('nPaper'),nM=E('nMen'),bO=E('bOpen'),bC=E('bClosed');
var NC=[182, 190, 197],BC=[192, 192, 192],DOCY=112;
var LINES=[[296,424,95,870,18],[424,545,20,940,18],[560,628,65,895,34],[630,694,180,775,26],[696,768,140,820,34],[770,835,310,650,24],[836,910,137,820,22]];
function scp(u,a,l){return cl((u-a)/l)}
function fit(el,w,h,vw,vh,k){var Z=Math.min(vw/w,vh/h)*k,L=(vw-w*Z)/2,T=(vh-h*Z)/2;el.style.transform='translate('+L+'px,'+T+'px) scale('+Z+')';return{Z:Z,L:L,T:T}}
function mixc(a,b,t){return 'rgb('+Math.round(lerp(a[0],b[0],t))+','+Math.round(lerp(a[1],b[1],t))+','+Math.round(lerp(a[2],b[2],t))+')'}
function fl(t,g,tx,ty,wp,rt,fo,vw,vh,w0){var X=g.L+tx*g.Z,Y=g.T+ty*g.Z,f=eo(cl((t-.05)/.17));
 return{cx:lerp(vw/2,X,f),cy:lerp(vh/2,Y,f),s:lerp(1,wp*g.Z/w0,f),rot:rt*f,lo:cl(t/.04)*(1-cl((t-fo)/.06))}}
function updNew(u,vw,vh,w0){
 var t7=scp(u,18.8,6.5),t8=scp(u,25.4,5.5),t9=scp(u,31,5.5),out=null;
 var o7=eo(cl(t7/.07))*(1-eo(cl(t8/.07))),o8=eo(cl(t8/.07))*(1-eo(cl(t9/.07))),o9=eo(cl(t9/.07));
 [[S7,o7],[S8,o8],[S9,o9]].forEach(function(a){a[0].style.opacity=a[1];a[0].style.visibility=a[1]>0?'visible':'hidden'});
 var o4=1-eo(cl(t7/.07));if(u>18.8){s4.style.opacity=o4;s4.style.visibility=o4>0?'visible':'hidden'}else s4.style.opacity=1;
 if(u>18.8){var col=[243,243,243];pin.style.background=t9>0?mixc(NC,BC,eo(cl(t9/.07))):mixc([243,243,243],NC,eo(cl(t8/.07)))}
 if(t7>0&&o7>0){var g=fit(S7,1806,1803,vw,vh,.94);
  pb7.style.opacity=eo(cl((t7-.34)/.04));
  var gd=eo(cl((t7-.22)/.12));pd7.style.transform='translateY('+((1803-DOCY)*(1-gd))+'px)';
  TL.forEach(function(e,i){var L=LINES[i],f=cl((t7-(.36+i*.035))/.035),q=f>=1?1:Math.floor(f*L[4])/L[4],xr=L[2]+q*(L[3]-L[2]);
   e.style.clipPath='inset('+(L[0]-282)+'px '+((950)-xr)+'px '+((282+651)-L[1])+'px 0)'});
  bs7.forEach(function(e,i){var v=eo(cl((t7-(.62+i*.03))/.07));e.setAttribute('stroke-dashoffset',1-v);e.setAttribute('opacity',v>0?1:0)});
  if(t8<=0)out=fl(t7,g,578,1187,938,0,.90,vw,vh,w0)}
 if(t8>0&&o8>0){var g8=fit(S8,1080,1080,vw,vh,.96);
  var gp=eo(cl((t8-.24)/.26));nP.style.transform='translate('+(-1100*(1-gp))+'px,'+(800*(1-gp))+'px) rotate('+(-18*(1-gp))+'deg) scale('+lerp(.7,1,gp)+')';nP.style.opacity=cl(gp*6);
  var gm=eo(cl((t8-.60)/.18));nM.style.opacity=gm;nM.style.transform='translateY('+lerp(90,0,gm)+'px) scale('+lerp(.8,1,gm)+')';
  if(t9<=0)out=fl(t8,g8,556,288,238,-8,.50,vw,vh,w0)}
 if(t9>0){var g9=fit(S9,2400,1800,vw,vh,.98);
  var gc=eo(cl((t9-.24)/.22));bC.style.opacity=cl(gc*6);bC.style.transform='translateY('+(-1100*(1-gc))+'px) rotate('+(-7*(1-gc))+'deg) scale('+lerp(.9,1,gc)+')';
  var go=eo(cl((t9-.54)/.26));bO.style.opacity=cl(go*6);bO.style.clipPath='circle('+(1500*go)+'px at 658px 675px)';bO.style.transform='scale('+lerp(.9,1,go)+') rotate('+(-4*(1-go))+'deg)';bO.style.transformOrigin='658px 675px';
  out=fl(t9,g9,1848.5,1046.3,245,23,.44,vw,vh,w0)}
 return out}
function upd(){
 var vw=innerWidth,vh=innerHeight,u=timelineU,p=cl(u/4.704),q=cl((u-4.8)/4.8),r=cl((u-9.7)/9);
 var wide=vw/vh>=1.25,k=wide?Math.max(vw/IW,vh/IH):vw/IW,W=IW*k,H=IH*k,L=(vw-W)/2,T=(vh-H)/2;
 var S0=Math.max(1,Math.min(.92*vw/(1300*k),.92*vh/(1060*k),1.7));
 var S=lerp(S0,1,eo(cl((p-.64)/.31)));
 sc.style.width=W+'px';sc.style.height=H+'px';sc.style.left=L+'px';sc.style.top=T+'px';
 var ox=SC[0]*k,oy=SC[1]*k;sc.style.transformOrigin=ox+'px '+oy+'px';sc.style.transform='scale('+S+')';
 var so=1-eo(cl((q-.06)/.2));sc.style.opacity=so;sc.style.visibility=so<=0?'hidden':'visible';
 scr.setAttribute('opacity',cl(p/.12));
 bs.forEach(function(e,i){var a=.28+i*.05,v=eo(cl((p-a)/.1));e.setAttribute('stroke-dashoffset',1-v);e.setAttribute('opacity',v>0?1:0)});
 env.setAttribute('opacity',eo(cl((p-.66)/.16)));
 var w0=Math.min(.88*vw,760),h0=w0*305/670;st.style.width=w0+'px';st.style.height=h0+'px';
 var tx=L+ox+(LG[0]*k-ox)*S,ty=T+oy+(LG[1]*k-oy)*S,wt=LG[2]*k*S,f=eo(cl(p/.24));
 var cx=lerp(vw/2,tx,f),cy=lerp(vh/2,ty,f),s=lerp(1,wt/w0,f),rot=ROT*f,lo=1-cl((p-.8)/.08),blur=0;
 // phones scene sizing
 var k2=Math.min(vw/2400,vh/1492)*.96,L2=(vw-2400*k2)/2,T2=(vh-1492*k2)/2;
 s2.style.width=2400*k2+'px';s2.style.height=1492*k2+'px';s2.style.left=L2+'px';s2.style.top=T2+'px';
 var o2=1-cl(r/.1);s2.style.opacity=o2;s2.style.visibility=(q>0&&o2>0)?'visible':'hidden';
 if(q>0){
  var f2=eo(cl((q-.04)/.26)),px=L2+404*k2,py=L2*0+T2+572*k2,wp=354*k2;
  cx=lerp(tx,px,f2);cy=lerp(ty,py,f2);s=lerp(wt/w0,wp/w0,f2);rot=lerp(ROT,0,f2);
  var fo=cl((q-.40)/.07);lo=cl(q/.03)*(1-fo);s*=1+.15*fo;blur=6*fo;
 }
 
 var cm=camAt(r,vw,vh);
 if(r>0){var tx4=vw/2+(2017-cm.cx)*cm.Z,ty4=vh/2+(562-cm.cy)*cm.Z,wt4=206*cm.Z,f3=eo(cl((r-.06)/.14));
  cx=lerp(vw/2,tx4,f3);cy=lerp(vh/2,ty4,f3);s=lerp(1,wt4/w0,f3);rot=0;blur=0;lo=cl(r/.04)*(1-cl((r-.20)/.04));}
 upd4(r,vw,vh,cm);
 var NW=updNew(u,vw,vh,w0);
 // Black opening stage, gradually blending to the original artwork backdrop.
 var dark=1-eo(cl((p-.035)/.205));
 if(u<1.13){var introC=Math.round(lerp(255,23,dark));pin.style.background='rgb('+introC+','+introC+','+introC+')';}
 st.style.setProperty('--intro-dark',dark);
 hint.style.setProperty('--ink',dark>.5?'#fff':'#1f2a6b');
 if(NW){cx=NW.cx;cy=NW.cy;s=NW.s;rot=NW.rot;lo=NW.lo;blur=0}
 st.style.transform='translate('+cx+'px,'+cy+'px) rotate('+rot+'deg) scale('+s+') translate('+(-w0/2)+'px,'+(-h0/2)+'px)';
 st.style.filter=blur?'blur('+blur+'px)':'none';
 st.style.opacity=lo;st.style.visibility=lo<=0?'hidden':'visible';
 st.style.pointerEvents=u>.05?'none':'auto';
 btn.style.opacity=u>.05?0:1;btn.style.pointerEvents=u>.05?'none':'auto';
 hint.classList.toggle('off',u>.05);capt.style.opacity=cl((p-.9)/.08)*(1-cl(q/.08));
 bs2.forEach(function(e,i){var a=.22+i*.032,v=eo(cl((q-a)/.06));e.setAttribute('stroke-dashoffset',1-v);e.setAttribute('opacity',v>0?1:0)});
 BIRD.forEach(function(o){bird(o,q)});
 B.forEach(function(b){var v=eo(cl((q-b.a)/b.d)),tf='';
  if(b.t=='pop'){var z=lerp(.6,1,v);tf='translate('+b.cx+' '+b.cy+') scale('+z+') translate('+(-b.cx)+' '+(-b.cy)+')'}
  else tf='translate(0 '+lerp(40,0,v)+')';
  b.el.setAttribute('transform',tf);b.el.setAttribute('opacity',v)});
}
var tk=0;function rq(){if(!tk){tk=requestAnimationFrame(function(){tk=0;upd()})}}
addEventListener('resize',rq);
addEventListener('message',function(event){
  if(event.source!==parent || !event.data || event.data.type!=='fwm-gosalites') return;
  var data=event.data;
  if(typeof data.progress==='number' && Number.isFinite(data.progress)){
    timelineU=Math.max(0,Math.min(36.5,data.progress*36.5));
    rq();
  }
  if(data.replay===true) play();
});
upd();
