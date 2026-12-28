// 2D interfejs: Unreal HUD pozivi na canvas-u
import{W}from'./ue.js?v=my7htpqp';import{telefon}from'./telefon.js?v=my7htpqp';
const SL='Roboto,"Segoe UI",Arial,sans-serif',kes=new Map(),mer=new Map(),L=x=>{x=x<0?0:x>1?1:x;return Math.round((x<=.0031308?x*12.92:1.055*x**(1/2.4)-.055)*255)};
const B=(c,a=1)=>{const k=(c.r*255|0)*16777216+(c.g*255|0)*65536+(c.b*255|0)*256+Math.max(0,Math.min(255,c.a*a*255|0));let s=kes.get(k);if(!s){if(kes.size>6000)kes.clear();kes.set(k,s=`rgba(${L(c.r)},${L(c.g)},${L(c.b)},${Math.max(0,Math.min(1,c.a*a)).toFixed(3)})`)}return s};
export const slike={};
// natpisi za telefon
const DM={'1 Poruke  2 Mapa  3 Feed  4 Baterija':'Dodirni levo ili desno: druga strana','čučni, pa opet C da ustaneš':'čučni, pa opet da ustaneš','SPACE':'SKOK','SHIFT':'TRČI','C':'ČUČNI','TAB':'TEL','ESC':'II','Hodaj i gledaj mišem':'Levi palac: hodaj. Desni palac: gledaj','Čučni (ponovo C: ustani)':'Čučni (još jednom: ustani)','Kad slovo dođe na BELU LINIJU, pritisni ga na tastaturi.':'Kad slovo dođe na BELU LINIJU, pritisni isto dugme dole.','Mišem nanišani, W i S za bliže i dalje.':'Desnim palcem nanišani, levim bliže i dalje.','Kad okvir POZELENI, klikni levim tasterom.':'Kad okvir POZELENI, pritisni KLIK.','Mišem drži u okviru onoga KO PRIČA.':'Desnim palcem drži u okviru onoga KO PRIČA.','Niska prepreka: PRESKOČI (SPACE).':'Niska prepreka: PRESKOČI (SKOK).','Visoka prepreka: SAGNI SE (C). Okolo se ne može!':'Visoka prepreka: SAGNI SE (ČUČNI). Okolo se ne može!','OSETLJIVOST MIŠA':'OSETLJIVOST POGLEDA','W A S D':'levi palac','MIŠ':'desni palac','Ostani u čučnju do kraja! Ponovo C: ustaješ.':'Ostani u čučnju do kraja!'};
const dt=t=>W.ulaz?.dodir&&DM[t]||(t.startsWith('Levi klik: ')?'KLIK'+t.slice(9):t);
export class HudB{constructor(cv){this.cv=cv;this.x=cv.getContext('2d')}
 velicina(){const c=this.cv,d=Math.min(devicePixelRatio||1,W.ulaz?.dodir?2:1.5),w=Math.round(innerWidth*d),h=Math.round(innerHeight*d);if(c.width!=w||c.height!=h){c.width=w;c.height=h}}
 posle(){const x=this.x,T=this,rr=(a,b,w,h,r,c)=>{x.fillStyle=B(c);x.beginPath();x.roundRect(a,b,w,h,r);x.fill()};
  this.Kutija=(a,b,w,h,r,c)=>{const U=T.U_;if(w<=0||h<=0||c.a<=.004)return;rr(a*U,b*U,w*U,h*U,Math.min(r,w/2,h/2)*U,c)};
  this.Krug=(a,b,r,c)=>{const U=T.U_;x.fillStyle=B(c);x.beginPath();x.arc(a*U,b*U,Math.max(0,r*U*.97),0,7);x.fill()};
  this.Prsten=(a,b,r,c)=>{const U=T.U_;x.strokeStyle=B(c);x.lineWidth=Math.max(1.5,r*U*.09);x.beginPath();x.arc(a*U,b*U,Math.max(0,r*U*.92),0,7);x.stroke()};
  const grad=(a,b,w,h,c)=>{if(c.a<=.004)return;x.save();x.translate(a+w/2,b+h/2);x.scale(w/2,h/2);const g=x.createRadialGradient(0,0,0,0,0,1);for(const[t,k]of[[0,1],[.25,.84],[.5,.5],[.75,.16],[1,0]])g.addColorStop(t,B(c,k));x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore()};
  this.Sjaj=(a,b,w,h,c)=>{const U=T.U_;grad(a*U,b*U,w*U,h*U,c)};
  this.Prelaz=(a,b,w,h,c)=>{const U=T.U_,g=x.createLinearGradient(a*U,0,(a+w)*U,0);for(const[t,k]of[[0,1],[.35,.92],[.65,.5],[.85,.16],[1,0]])g.addColorStop(t,B(c,k));x.fillStyle=g;x.fillRect(a*U,b*U,w*U,h*U)};
  this.Kvaka=(a,b,s,c)=>{const U=T.U_;x.strokeStyle=B(c);x.lineWidth=s*U*.2;x.lineCap=x.lineJoin='round';x.beginPath();x.moveTo((a-s*.42)*U,(b+s*.02)*U);x.lineTo((a-s*.1)*U,(b+s*.34)*U);x.lineTo((a+s*.46)*U,(b-s*.34)*U);x.stroke();x.lineCap='butt';x.lineJoin='miter'};
  this.Ob=(a,b,w,h,u,v,uw,vh,c)=>{if(w<9*T.U_&&c.a>.004){x.fillStyle=B(c,.8);x.beginPath();x.arc(a+w/2,b+h/2,w*.3,0,7);x.fill()}else grad(a,b,w,h,c)}}
 fnt(f,p){const s=(/Neon/.test(f)?p.toFixed(1)+'px BlejaNeon':'500 '+p.toFixed(1)+'px '+SL);if(this.x.font!==s)this.x.font=s}
 GetTextSize(t,f){t=dt(t);const n=/Neon/.test(f),k=(n?'n':'t')+t;let v=mer.get(k);if(!v){if(mer.size>5000)mer.clear();this.fnt(f,100);const m=this.x.measureText(t);if(n&&!this.nm)this.nm=[m.fontBoundingBoxAscent,m.fontBoundingBoxAscent+m.fontBoundingBoxDescent];mer.set(k,v=[m.width,n?this.nm[1]:117.2])}return v}
 DrawText(t,c,x,y,f,k){t=dt(t);if(c.a<=.004||!t)return;const n=/Neon/.test(f);if(n&&!this.nm)this.GetTextSize(t,f);this.fnt(f,100*k);const g=this.x;g.fillStyle=B(c);g.textBaseline='alphabetic';g.fillText(t,x,y+(n?this.nm[0]:92.8)*k)}
 DrawRect(c,x,y,w,h){if(c.a<=.004)return;this.x.fillStyle=B(c);this.x.fillRect(x,y,w,h)}
 DrawLine(a,b,c,d,k,w){const g=this.x;g.strokeStyle=B(k);g.lineWidth=Math.max(w||1,1);g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}
 DrawTexture(n,x,y,w,h,u,v,uw,vh,c,bl){const i=slike[n.split('.').pop()];if(!i||w<1)return;const g=this.x;g.globalAlpha=Math.max(0,Math.min(1,bl=='BLEND_Additive'?c.r:c.a));if(bl=='BLEND_Additive')g.globalCompositeOperation='lighter';else if(c.r<.99)g.filter=`brightness(${Math.sqrt(Math.max(0,c.r)).toFixed(2)})`;g.drawImage(i,u*i.width,v*i.height,uw*i.width,vh*i.height,x,y,w,h);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none'}
 Project(p){const m=W.crt.VP,x=p.x/100,y=p.z/100,z=p.y/100,w=m[3]*x+m[7]*y+m[11]*z+m[15];if(w<=.05)return{x:-9999,y:-9999,z:-1};return{x:((m[0]*x+m[4]*y+m[8]*z+m[12])/w*.5+.5)*this.cv.width,y:(.5-(m[1]*x+m[5]*y+m[9]*z+m[13])/w*.5)*this.cv.height,z:w}}
 GetOwningPawn(){return W.P}
 crtaj(){if(!this.tel&&W.ulaz?.dodir&&W.pc){this.tel=1;telefon(this)}this.velicina();const x=this.x;x.clearRect(0,0,this.cv.width,this.cv.height);this.ReceiveDrawHUD(this.cv.width,this.cv.height)}}
