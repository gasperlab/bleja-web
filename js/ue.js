// zamena za Unreal funkcije koje igra koristi
export const V0=Object.freeze({x:0,y:0,z:0}),R0=Object.freeze({roll:0,pitch:0,yaw:0}),C0=Object.freeze({r:0,g:0,b:0,a:0});
export const W={akt:[],t:0,klase:{},pc:null,P:null,igra:null,snim:null,par:{},pod:null};
const d2r=Math.PI/180,ziv=o=>o!=null&&o!==''&&!o.mrtav,na=a=>{a%=360;return a>180?a-360:a<=-180?a+360:a};
const rtr=r=>{const p=r.pitch*d2r,y=r.yaw*d2r,o=r.roll*d2r,cp=Math.cos(p),sp=Math.sin(p),cy=Math.cos(y),sy=Math.sin(y),cr=Math.cos(o),sr=Math.sin(o);return[[cp*cy,cp*sy,sp],[sr*sp*cy-cr*sy,sr*sp*sy+cr*cy,-sr*cp],[-(cr*sp*cy+sr*sy),cy*sr-cr*sp*sy,cr*cp]]};
export const ose=rtr;
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),rcache=new Map();
export const F={sin:Math.sin,cos:Math.cos,abs:Math.abs,absi:Math.abs,sqrt:Math.sqrt,floor:Math.floor,trunc:x=>Math.trunc(x)||0,round:x=>Math.floor(x+.5),clamp:(v,a,b)=>v<a?a:v>b?b:v,clampi:(v,a,b)=>v<a?a:v>b?b:v,lerp:(a,b,k)=>a+(b-a)*k,min:Math.min,max:Math.max,mini:Math.min,maxi:Math.max,
 interp:(c,t,dt,s)=>{if(s<=0)return t;const d=t-c;if(d*d<1e-8)return t;return c+d*Math.min(Math.max(dt*s,0),1)},rnd:(a,b)=>a+Math.random()*(b-a),rndi:(a,b)=>a+Math.floor(Math.random()*(b-a+1)),f:x=>+x,
 pick:(a,b,k)=>k?a:b,picki:(a,b,k)=>k?a:b,picks:(a,b,k)=>k?a:b,pickv:(a,b,k)=>k?a:b,vec:(x,y,z)=>({x,y,z}),rot:(roll,pitch,yaw)=>({roll,pitch,yaw}),color:(r,g,b,a)=>({r,g,b,a}),tr:(l,r,s)=>({l,r,s}),
 vadd:(a,b)=>({x:a.x+b.x,y:a.y+b.y,z:a.z+b.z}),vsub:(a,b)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z}),dadd:(a,b)=>a?.x!==undefined?F.vadd(a,b):a+b,dsub:(a,b)=>a?.x!==undefined?F.vsub(a,b):a-b,
 len:v=>Math.hypot(v.x,v.y,v.z),len2:v=>Math.hypot(v.x,v.y),norm2:v=>{const l=Math.hypot(v.x,v.y);return l<1e-4?V0:{x:v.x/l,y:v.y/l,z:0}},dot:(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z,scale:(v,k)=>({x:v.x*k,y:v.y*k,z:v.z*k}),vlerp:(a,b,k)=>({x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k,z:a.z+(b.z-a.z)*k}),
 yawto:(a,b)=>{const x=b.x-a.x,y=b.y-a.y,z=b.z-a.z;return{roll:0,pitch:Math.atan2(z,Math.hypot(x,y))/d2r,yaw:Math.atan2(y,x)/d2r}},fwd:r=>{const m=rtr(r)[0];return{x:m[0],y:m[1],z:m[2]}},right:r=>{const m=rtr(r)[1];return{x:m[0],y:m[1],z:m[2]}},normaxis:na,
 hsv:(h,s,v,a)=>{h=((h%360)+360)%360/60;const i=Math.floor(h),f=h-i,p=v*(1-s),q=v*(1-s*f),t=v*(1-s*(1-f)),m=[[v,t,p],[q,v,p],[p,v,t],[p,q,v],[t,p,v],[v,p,q]][i%6];return{r:m[0],g:m[1],b:m[2],a}},
 str:x=>String(x),cat:(a,b)=>a+b,slen:s=>s?s.length:0,split:(s,d,c)=>{const a=(s||'').split(d);return c?a.filter(x=>x!==''):a},toint:s=>parseInt(s)||0,tofloat:s=>parseFloat(s)||0,has:(s,q)=>s.toLowerCase().includes(q.toLowerCase()),
 repl:(s,a,b,cs)=>{if(cs)return s.split(a).join(b);let r=rcache.get(a);if(!r)rcache.set(a,r=new RegExp(esc(a),'gi'));return s.replace(r,()=>b)},sub:(s,i,n)=>s.substr(i,n),starts:(s,q)=>s.toLowerCase().startsWith(q.toLowerCase()),upper:s=>s.toUpperCase(),seq:(a,b)=>a===b,name:s=>s,
 count:a=>a.length,find:(a,v)=>a.indexOf(v),contains:(a,v)=>a.includes(v),g:(a,i,d)=>{const v=a[i];return v===undefined?d:v},push:(a,v)=>a.push(v),clear:a=>{a.length=0},setat:(a,i,v)=>{if(i>=0&&i<a.length)a[i]=v},removeat:(a,i)=>{a.splice(i,1)},insert:(a,v,i)=>{a.splice(i,0,v)},valid:ziv,now:()=>W.t};
const kod='bleja_igra_',ime=p=>p.split('.').pop().replace(/_C$/,'');
export const UE={cast:(k,o)=>[o,ziv(o)],spawn:(p,t)=>{const a=new W.klase[ime(p)](t.l,t.r,t.s);a.UserConstructionScript?.();a.ReceiveBeginPlay?.();return a},
 GetAllActorsOfClass:p=>{const k=W.klase[ime(p)];return W.akt.filter(a=>a instanceof k&&!a.mrtav)},GetAllActorsWithTag:t=>W.akt.filter(a=>a.tags?.includes(t)&&!a.mrtav),
 HasLaunchOption:()=>false,GetCurrentLevelName:()=>'SavskiKej',ExecuteConsoleCommand:()=>{},GetWorldDeltaSeconds:()=>W.dt,GetPlayerPawn:()=>W.P,GetPlayerController:()=>W.pc,GetPlayerCameraManager:()=>W.pc,
 PlaySound2D:(s,v,p)=>W.zvuk.pusti(s,v,p),PlaySoundAtLocation:(s,l,r,v,p)=>W.zvuk.pusti(s,v,p,l),MakeVector2D:(x,y)=>({x,y}),BreakColor:c=>[c.r,c.g,c.b,c.a],ToUpper:s=>s.toUpperCase(),EndsWith:(s,q)=>s.endsWith(q),
 Split:(s,d)=>{const i=s.indexOf(d);return i<0?['','',false]:[s.slice(0,i),s.slice(i+d.length),true]},NotEqual_ObjectObject:(a,b)=>(a||null)!==(b||null),MapRangeClamped:(v,a,b,c,d)=>c+(d-c)*F.clamp((v-a)/(b-a),0,1),
 SetScalarParameterValue:(m,n,v)=>{W.par[n]=v},SetVectorParameterValue:(m,n,v)=>{W.par[n]=v},SetInputMode_GameAndUIEx:()=>W.ulaz.pustiMisa(),SetInputMode_GameOnly:()=>W.ulaz.uhvatiMisa(),
 GetGameUserSettings:()=>W.podesi,SphereTraceSingle:(a,b,r)=>[null,W.fizika.trag(a,b,r)],
 QuitGame:()=>W.izlaz(),OpenLevel:()=>{W.novo=true},
 DoesSaveGameExist:n=>{try{return!!localStorage.getItem(kod+n)}catch{return false}},
 LoadGameFromSlot:n=>{const o=new W.klase.BP_Save();try{const d=JSON.parse(localStorage.getItem(kod+n));for(const k in d)if(k in o&&typeof o[k]==typeof d[k])o[k]=d[k]}catch{}return o},
 CreateSaveGameObject:()=>new W.klase.BP_Save(),
 SaveGameToSlot:(o,n)=>{const d={};for(const k in o){const v=o[k],t=typeof v;if(t=='number'||t=='string'||t=='boolean'||Array.isArray(v))d[k]=v}delete d.mrtav;try{localStorage.setItem(kod+n,JSON.stringify(d))}catch{}}};
