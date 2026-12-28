// raspored interfejsa za telefon: isti HUD, samo krupnije i sa razmakom od izreza
import{W,F}from'./ue.js?v=my7htpqp';
export function telefon(T){const x=T.x,P=Object.getPrototypeOf(T),p0=T.Project.bind(T),dr0=T.DrawRect.bind(T),pr0=T.Prelaz,bx0=T.Bx.bind(T);
 let bok=false,svet=false,z=1,ox=0,oy=0,sl=0,sr=0,cw=1,ch=1,Z=1,U=1,bg=false,vel='';const m=(n,...a)=>P[n].apply(T,a),D=()=>T.W;
 const sig=document.createElement('div');sig.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding-left:env(safe-area-inset-left);padding-right:env(safe-area-inset-right)';document.body.append(sig);const rub=+new URLSearchParams(location.search).get('rub')||0;
 const mera=()=>{const k=innerWidth+'x'+innerHeight+(W.t|0);if(k==vel)return;vel=k;const s=getComputedStyle(sig),d=T.cv.width/innerWidth;sl=(rub||parseFloat(s.paddingLeft)||0)*d;sr=(rub||parseFloat(s.paddingRight)||0)*d};
 const zz=v=>1+(v-1)*Math.min(1,(Z-1)/.6);
 // jedan prolaz: razmera, pomak (u jedinicama ekrana 1080) i isečak
 const pas=(nz,dx,dy,cl,fn)=>{const s=[z,ox,oy,T.W,T.Mx,T.My,T.Ox,T.Oy];z=nz;ox=sl+dx*U;oy=dy*U;T.W=(cw-sl-sr)/U/z;const mx=W.pc.mx,my=W.pc.my,van=cl&&(my<cl[0]*U||my>cl[1]*U);T.Mx=T.Ox=van?-9999:(mx-ox)/U/z;T.My=T.Oy=van?-9999:(my-oy)/U/z;x.save();x.setTransform(1,0,0,1,0,0);if(cl){x.beginPath();x.rect(0,cl[0]*U,cw,(cl[1]-cl[0])*U);x.clip()}x.setTransform(z,0,0,z,ox,oy);try{fn()}finally{x.restore();[z,ox,oy,T.W,T.Mx,T.My,T.Ox,T.Oy]=s}};
 const sid=(k,v,fn)=>pas(k,0,1080*(1-k)*v,null,fn),dva=(k,s,fn)=>{pas(k,0,0,[0,s],fn);pas(k,0,1080*(1-k),[s,1080],fn)},deo=(a,b,k,y,dx,fn)=>pas(k,dx,y-a*k,[y,y+(b-a)*k],fn);
 const o=(n,f)=>T[n]=(...a)=>f(()=>m(n,...a),...a);
 T.Project=p=>{const q=p0(p);return{x:(q.x-ox)/z,y:Math.max((q.y-oy)/z,svet&&Z>1.05?190*U:-1e9),z:q.z}};
 T.DrawRect=(c,a,b,w,h)=>{let r=a+w,e=b+h;if(a<=.5)a=-ox/z-1;if(r>=T.W*U-1.5)r=(cw-ox)/z+1;if(b<=.5&&e>=1079*U){b=-oy/z-1;e=(ch-oy)/z+1}dr0(c,a,b,r-a,e-b)};
 T.Prelaz=(a,b,w,h,c)=>{if(a==0){if(bg)return;dr0(c,-ox/z,b*U,ox/z+.5,h*U)}pr0(a,b,w,h,c)};
 T.Bx=(a,b,w,h,c)=>{if(bg&&a==0&&w>=T.W-1||bok&&h==1080)return;bx0(a,b,w,h,c)};
 T.Sneg=(...a)=>{if(!bg)m('Sneg',...a)};
 T.Trake=k=>{x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';const h=118*k*U;x.fillRect(0,0,cw,h);x.fillRect(0,ch-h,cw,h+2);x.restore()};
 T.Uk=(t,s,n)=>m('Uk',t,s,n==520?Math.min(n,D()/2-262):n);
 T.Tx=(t,...a)=>{if(t!='Okreći lika mišem')m('Tx',t,...a)};
 let poc=false;T.Tasteri=(l,...a)=>{if(!(poc&&l=='W,A,S,D'))m('Tasteri',l,...a)};
 o('Stats',f=>sid(Z,0,f));o('World',f=>{svet=true;sid(Z,0,f);svet=false});o('Pocetak',f=>{poc=true;pas(Z,0,1080*(1-Z)+(T.Gm.HintI==0?150:0),null,f);poc=false});o('Paznja',f=>sid(Z,1,f));o('Ustani',f=>sid(Z,1,f));o('Hints',f=>sid(Z,1,f));o('Call_',f=>sid(Z,1,f));
 o('Banner',f=>sid(zz(1.4),0,f));o('Karta',f=>sid(zz(1.35),.5,f));o('Phone_',f=>{if(Z>1.3&&(T.Gm.PhApp==0||T.Gm.PhApp==2)){deo(190,190+1052/1.7,1.7,14,0,f);sid(1.4,1,()=>T.Tx('Dodirni levo ili desno: druga strana',D()*.38,1010,28,F.color(1,1,1,.9),1))}else sid(zz(1.2),.833,f)});o('Filmski',f=>sid(zz(1.3),1,f));o('Uvod',f=>sid(zz(1.3),1,f));
 o('Trot',f=>dva(zz(1.5),500,f));o('Zavrsnica',f=>dva(zz(1.3),560,f));o('KrijUvod',f=>T.Gm.KrF<2?sid(zz(1.4),0,f):sid(zz(1.5),1,f));
 o('Meta',f=>{if(Z>1.3&&T.Gm.Mg=='krij')return;const q=p0(F.vadd(T.Gm.GoalV,F.vec(0,0,250))),r=70*U*Z,u=q.z>0&&q.x>sl+r&&q.x<cw-sr-r;u||Z<1.15?sid(Z,.3,f):pas(Z,0,118/innerHeight*1080-470*Z,null,f)});
 o('Dialog',f=>{const k=Math.min(Z,D()/1400);T.dij={z:k,y:1080*(1-k)};sid(k,1,f)});
 o('Game_',f=>{const g=T.Gm,a=g.Mg;if(Z<1.05)return f();if(g.MgFl)return sid(zz(1.6),.5,f);if(g.UvT>=0)return;if(!g.MgRdy)return sid(zz(1.5),.5,f);
  if(a=='ritam')return sid(zz(1.2),.6,f);if(/refleks|cekaj/.test(a))return sid(zz(1.4),.4,f);
  if(a=='slikaj'||a=='kadar'){const k=zz(1.3),s=1080-(a=='kadar'?220:212)*k;pas(1,0,0,[0,s],f);bok=true;pas(k,0,1080*(1-k),[s,1080],f);bok=false;return}
  if(/^potera/.test(a))return dva(zz(1.3),521,f);if(a=='bezi'||a=='guzva')return dva(zz(1.5),640,f);if(a=='krij')return dva(zz(1.5),500,f);dva(zz(1.6),400,f)});
 const meni=()=>{const g=T.Gm,M=g.Mode,n=g.BtnL.length;if(Z<1.15)return pas(1,0,0,null,()=>m('Menu'));
  pas(1,0,0,null,()=>{if(M!=6&&!g.Lob)T.Bx(0,0,D(),1080,F.color(.01,.005,.03,.5));T.Sneg(34,1);T.Prelaz(0,0,M==5?1500:M==6?1250:1300,1080,F.color(.012,.006,.035,.96))});
  const f=()=>{if(T.Gm.Mode==M)m('Menu');T.Dr=false},sir=(cw-sl-sr)/U;bg=true;try{
  if(M==0){deo(50,430,.72,14,0,f);const k=Math.min(1.8,680/(n*78+6));deo(436,442+n*78,k,304,0,f);deo(992,1034,1.25,1014,0,f)}
  else if(M==2){deo(240,384,.9,24,0,f);deo(432,440+n*78,Math.min(1.8,860/(n*78+8)),180,0,f)}
  else if(M==3){deo(210,320,.8,18,0,f);deo(364,372+n*84,Math.min(1.6,940/(n*84+8)),118,0,f)}
  else if(M==4){deo(76,190,.7,14,0,f);deo(212,890,1.35,108,0,f);deo(906,1000,1.7,890,sir-1150,f)}
  else if(M==5){deo(60,830,1.3,34,0,f);const k=Math.min(1.5,900/(n*78+8));deo(840,848+n*78,k,1050-(n*78+8)*k,sir-760*k,f)}
  else if(M==6){let h=0;for(const s of g.LikTab(g.LikT).split(';')){if(!s)continue;const i=+s;if(i==5&&g.Lik[0]==1)continue;h+=38+(g.LikIko(i)>=0?Math.floor((g.LikMx(i)+5)/6)*110+12:i==8?58:66)}
   deo(130,204,1.45,12,0,f);deo(218,230+h,Math.min(1.6,935/(h+12)),134,0,f);const k=1.2;deo(934,1026,k,1080-14-92*k,sir-750*k,f);pas(1.3,0,0,null,()=>T.Tx('Prevuci prstom da okreneš lika',D()-30,20,22,F.color(1,1,1,.7),2))}
  }finally{bg=false}};
 T.Menu=meni;
 T.ReceiveDrawHUD=(w,h)=>{cw=w;ch=h;U=h/1080;T.U_=U;mera();Z=Math.max(1,Math.min(1.75,.56/(innerHeight/1080)));const g=W.igra,s=g&&g.Mode==1&&g.Fin===0&&g.FilmT<0&&g.SanT>=0&&g.SanT<90?zz(1.5):1;z=s;ox=sl;oy=1080*(1-s)*U;x.setTransform(z,0,0,z,ox,oy);try{m('ReceiveDrawHUD',(w-sl-sr)/s,h)}finally{x.setTransform(1,0,0,1,0,0);z=1;ox=oy=0}}}
