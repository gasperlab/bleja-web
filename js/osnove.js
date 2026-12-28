// glumci i komponente (zamena za Unreal klase); logika je u logika.js
import{W,F,V0,R0,ose}from'./ue.js?v=my7htpqp';import{izUE,mul}from'./mat.js?v=my7htpqp';import{HudB}from'./hud2d.js?v=my7htpqp';export{HudB};
const J=Object.freeze({x:1,y:1,z:1});
class Komp{constructor(o,par,l=V0,r=R0,s=J){this.o=o;this.par=par;this.l=l;this.r=r;this.s=s;this.vis=true;this.en=true;this.wr=null;this.wl=null;this.sock=null;this.cpd=new Float32Array(26);this.p={}}
 K2_SetRelativeLocation(l){this.l=l;this.wl=null}K2_SetRelativeRotation(r){this.r=r;this.wr=null}K2_SetRelativeLocationAndRotation(l,r){this.l=l;this.r=r;this.wl=this.wr=null}
 SetRelativeScale3D(s){this.s=s}K2_SetWorldRotation(r){this.wr=r}K2_SetWorldLocationAndRotation(l,r){this.wl=l;this.wr=r}K2_AddRelativeRotation(r){this.r={roll:this.r.roll+r.roll,pitch:this.r.pitch+r.pitch,yaw:(this.r.yaw+r.yaw)%360}}
 SetVisibility(v){this.vis=v}SetCollisionEnabled(v){this.en=v!='NoCollision'}SetCollisionProfileName(v){this.en=v!='NoCollision'}IgnoreActorWhenMoving(){}
 K2_AttachToComponent(p,s){this.par=p;this.sock=s}SetCustomPrimitiveDataFloat(k,v){this.cpd[k]=v}SetScalarParameterValueOnMaterials(n,v){this.p[n]=v}SetIntensity(v){this.jac=v}SetLightColor(c){this.boja=c}
 mat(){const P=this.par?(this.sock?this.par.kost(this.sock):this.par.mat()):this.o.mat();let l=this.l;if(this.sock&&this.sock!='Head')l={x:l.x*100,y:l.y*100,z:l.z*100};if(!this.wr&&!this.wl)return mul(P,izUE(l,this.r,this.s));
  let w=this.wl;if(!w){const q=mul(P,izUE(l,R0));w={x:q[12]*100,y:q[14]*100,z:q[13]*100}}return izUE(w,this.wr,this.s)}}
class SM extends Komp{constructor(o,p,m,l,r,s){super(o,p,l,r,s);this.mesh=m||null}SetStaticMesh(m){this.mesh=m}}
class ISM extends SM{constructor(...a){super(...a);this.ins=[]}ClearInstances(){this.ins.length=0}GetInstanceCount(){return this.ins.length}AddInstance(t){this.ins.push({t,d:[],m:null});return this.ins.length-1}SetCustomDataValue(i,k,v){const q=this.ins[i];if(q)q.d[k]=v}UpdateInstanceTransform(i,t){const q=this.ins[i];if(q){q.t=t;q.m=null}}}
export class Skel extends Komp{constructor(o,p,l,r){super(o,p,l,r);this.mesh=null;this.bez=false;this.anim={Crouch:0,Prvo:0};this.sl=[];this.dod=null}
 SetSkeletalMeshAsset(m){this.mesh=m;this.J=null}PlayAnimation(a,petlja){if(!a)return;this.sl.push({a,t:W.t,p:petlja});if(this.sl.length>2)this.sl.shift()}GetAnimInstance(){return this.anim}HideBoneByName(){this.bez=true}UnHideBoneByName(){this.bez=false}
 kost(b){return W.kosti.svet(this,b)}}
class AC{constructor(o,zv,k={}){this.o=o;this.zv=zv||null;this.v=1;this.fv=1;this.rate=1;this.do=0;this.svira=false;Object.assign(this,k)}
 SetSound(s){if(s!==this.zv){this.Stop();this.zv=s}}Play(od=0){this.fv=1;this.pusti(od)}pusti(od){W.zvuk.stani(this);if(!this.zv)return;this.svira=true;const D=W.zvuk.traje(this.zv);this.petlja=this.loop||W.zvuk.petlja(this.zv);this.do=this.petlja?1e12:W.zid()+D-od;W.zvuk.sviraj(this,od)}
 Stop(){this.svira=false;W.zvuk.stani(this)}FadeIn(d,v){this.fv=v;this.pusti(0);W.zvuk.jacina(this,d)}FadeOut(d){if(this.svira)W.zvuk.utisaj(this,d);this.svira=false}SetVolumeMultiplier(v){if(Math.abs(v-this.v)>.0005){this.v=v;W.zvuk.jacina(this,.04)}}SetPitchMultiplier(v){this.rate=v;W.zvuk.brzina(this)}
 IsPlaying(){return this.svira&&W.zid()<this.do}}
export class Actor{constructor(l=V0,r=R0,s=J){this.l0=l;this.r0=r;this.s0=s;this.skriven=false;this.kol=true;this.tik=true;this.mrtav=false;this.tags=[];this.k=[];this.par=null;W.akt.push(this)}
 mat(){const m=izUE(this.l0,this.r0,this.s0);return this.par?mul(this.par.mat(),m):m}
 K2_GetActorLocation(){return this.l0}K2_GetActorRotation(){return this.r0}K2_SetActorLocation(l){this.l0=l}K2_SetActorRotation(r){this.r0=r}K2_SetActorLocationAndRotation(l,r){this.l0=l;this.r0=r}K2_SetActorRelativeRotation(r){this.r0=r}SetActorScale3D(s){this.s0=s}
 SetActorHiddenInGame(h){this.skriven=h}SetActorEnableCollision(k){this.kol=k}SetActorTickEnabled(t){this.tik=t}ActorHasTag(t){return this.tags.includes(t)}
 K2_DestroyActor(){this.mrtav=true;for(const k in this)if(this[k]instanceof AC)this[k].Stop()}
 dodaj(c){this.k.push(c);return c}GetVelocity(){return V0}GetActorRightVector(){return F.right(this.r0)}
 vid(){return!this.skriven&&!(this.par&&this.par.skriven)}}
export class NpcB extends Actor{constructor(l,r,s){super(l,r,s);const P=this.Pivot=new Komp(this,null);this.Body=this.dodaj(new ISM(this,P));this.Buddy=this.dodaj(new ISM(this,null));this.Hat=this.dodaj(new SM(this,P));this.Prop=this.dodaj(new SM(this,null));this.Hero=this.dodaj(new Skel(this,P,V0,{roll:0,pitch:0,yaw:-90}));this.Voice=new AC(this,null,{prost:1,glas:1});this.Block=new Komp(this,P);this.Block.rad=32}
 kostitih(){return this.Hero.mesh?this.Hero:null}}
export class StvarB extends Actor{constructor(l,r,s){super(l,r,s);this.Mesh=this.dodaj(new SM(this,null));this.Mesh.en=false;this.Mark=this.dodaj(new SM(this,null,'P_romb',{x:0,y:0,z:215},R0,{x:.55,y:.55,z:.55}));this.Snd=new AC(this,null,{prost:1,loop:1,v:.6})}}
export class AutoB extends Actor{constructor(l,r,s){super(l,r,s);this.Telo=this.dodaj(new SM(this));for(let i=0;i<4;i++){this['W'+i]=this.dodaj(new SM(this));this['D'+i]=this.dodaj(new SM(this))}this.L0=new Komp(this);this.L1=new Komp(this);this.Motor=new AC(this,'s_motor',{prost:1,loop:1,v:.55})}}
export class KapijaB extends Actor{constructor(l,r,s){super(l,r,s);this.dodaj(new SM(this,null,'P_kapija'));this.Zavesa=this.dodaj(new SM(this,null,'P_zavesa',{x:0,y:0,z:10},R0,{x:1,y:1.25,z:1}));this.Kut=new Komp(this)}}
export class CuvarB{}
export class IgraB extends Actor{get VolS(){return W.zvuk.vs}set VolS(v){W.zvuk.jacinaS(v)}constructor(l,r,s){super(l,r,s);const a=(z,o)=>new AC(this,z,o);this.Mus0=a();this.Mus1=a();this.Amb=a('amb_reka');this.AmbZ=a();this.Vo=a(null,{glas:1});this.Ring=a('s_zvono',{loop:1,v:.45});this.Rain=a('s_kisa');this.Tru=a('trubaci');
 this.Str=this.dodaj(new ISM(this,null,'P_strelica'));this.Str.svet=true;for(let i=0;i<8;i++)this.Str.AddInstance({l:V0,r:R0,s:{x:0,y:0,z:0}});this.Romb=this.dodaj(new SM(this,null,'P_romb'));this.Romb.vis=false;this.Ogr=this.dodaj(new ISM(this,null,'P_ograda'));this.Ogr.svet=true}}
export class VatrometB extends Actor{constructor(l,r,s){super(l,r,s);this.Ism=new ISM(this);this.Bljesak=new Komp(this);this.Bljesak.jac=0;this.Bljesak.boja={r:0,g:0,b:0};for(let i=0;i<6;i++){const z=this['Z'+i]=this.dodaj(new SM(this,null,'P_zrak'));z.vis=false}}}
export class PokretB extends Actor{constructor(l,r,s){super(l,r,s);this.Body=this.dodaj(new SM(this));this.Dist=0;this.Speed=0;this.Pace=1;this.Bob=0;this.Trim=0;this.Phase=0;this.Looped=false;this.RiderMesh=null;const T=this;
 this.Route={GetSplineLength:()=>T.R.L,GetLocationAtDistanceAlongSpline:d=>T.uz(d)[0],GetRotationAtDistanceAlongSpline:d=>({roll:0,pitch:0,yaw:T.uz(d)[1]}),GetDirectionAtDistanceAlongSpline:d=>F.fwd({roll:0,pitch:0,yaw:T.uz(d)[1]})}}
 uz(d){if(this.ud===d)return this.uv;const R=this.R,n=R.p.length;d=((d%R.L)+R.L)%R.L;let a=0,b=R.d.length-1;while(b-a>1){const m=a+b>>1;R.d[m]<=d?a=m:b=m}const p=R.p[a%n],q=R.p[(a+1)%n],k=(d-R.d[a])/((R.d[a+1]-R.d[a])||1),h0=R.h[a%n],h1=R.h[(a+1)%n];this.ud=d;return this.uv=[{x:p[0]+(q[0]-p[0])*k,y:p[1]+(q[1]-p[1])*k,z:p[2]+(q[2]-p[2])*k},h0+F.normaxis(h1-h0)*k]}}
export class Igrac0 extends Actor{}
export class IgracB extends Actor{constructor(l,r,s){super(l,r,s);const C=this.Camera=new Komp(this,null,{x:0,y:0,z:78});C.fov=85;C.AddOrUpdateBlendable=()=>{};C.SetFieldOfView=f=>{C.fov=f};
 this.Mesh=this.dodaj(new Skel(this,null,V0,{roll:0,pitch:0,yaw:-90}));this.Mesh.igrac=true;for(const n of['Hair','Hat','Glasses','Beard'])this[n]=this.dodaj(new SM(this));this.kk=new Komp(this,null);this.kk.mat=()=>W.kam.mat();
 this.TrayM=this.dodaj(new SM(this,this.kk,'P_posluzavnik',{x:56,y:0,z:-23}));this.MugGlass=this.dodaj(new SM(this,this.kk,'SM_MugGlass',{x:42,y:18,z:-24}));this.MugBeer=this.dodaj(new SM(this,this.MugGlass,'SM_MugBeer'));this.MugGlass.vis=this.MugBeer.vis=this.TrayM.vis=false;
 this.CharacterMovement={MaxWalkSpeed:220,Velocity:V0};this.CapsuleComponent=new Komp(this);this.ul=V0;this.vz=0;this.skok=0;Object.assign(this,{BodyYaw:r?.yaw||0,Speed:0,Sips:0,SipT:0,Alc:0,Drunk:0,Beers:0,MsgT:0,Msg:'',NearSeller:false,Hold:0})}
 GetController(){return W.pc}GetControlRotation(){return W.pc.rot}K2_GetActorRotation(){return{roll:0,pitch:0,yaw:W.pc.rot.yaw}}GetActorRightVector(){return F.right({roll:0,pitch:0,yaw:W.pc.rot.yaw})}GetVelocity(){return this.CharacterMovement.Velocity}
 AddMovementInput(v,k){if(!W.pc.bezH)this.ul=F.vadd(this.ul,F.scale(v,k))}LaunchCharacter(v){this.vz=v.z;this.skok=.3}IsJumpProvidingForce(){return this.vz>0}skoci(){if(this.naTlu&&!this.Locked){this.vz=430;this.naTlu=false}}
 K2_SetActorLocation(l){this.l0=l;if(l.z>140||l.z<60)this.vz=0;this.sk=-1}
 UpdateMug(DT){this.SipT=Math.max(this.SipT-DT,0);const ima=this.Sips>0||this.SipT>0;this.Hold=F.interp(this.Hold,ima?1:0,DT,7);const K=F.clamp(1.7*Math.sin(Math.PI*this.SipT/1.8),0,1),dn=30*(1-this.Hold),G=this.MugGlass,B=this.MugBeer;G.vis=this.Hold>.08;B.vis=G.vis&&this.Sips+(this.SipT>.6?1:0)>0;B.s={x:1,y:1,z:F.clamp((this.Sips+F.clamp(this.SipT-.5,0,1))/3,.12,1)};G.l=F.vlerp({x:42,y:18,z:-24-dn},{x:21,y:3,z:-15},K);G.r={roll:0,pitch:K*58,yaw:0}}}
export class AvatarB extends Actor{constructor(l,r,s){super(l,r,s);this.Body=this.dodaj(new Skel(this,null,V0,{roll:0,pitch:0,yaw:-90}));for(const n of['Hair','Hat','Glasses','Beard'])this[n]=this.dodaj(new SM(this));this.Cam=new Komp(this,null,{x:330,y:92,z:92},{roll:0,pitch:0,yaw:180});this.Cam.fov=45;this.Key=new Komp(this);this.Rim=new Komp(this)}}
export class Kamera extends Actor{constructor(l,r,s){super(l,r,s);this.fov=90}}
// Choda
export class Trkac extends Actor{constructor(l,r,s){super(l,r,s);this.Mesh=this.dodaj(new Skel(this,null,{x:0,y:0,z:-95},{roll:0,pitch:0,yaw:-90}));this.Mesh.SetSkeletalMeshAsset('Hero_A');this.Music=new AC(this,'S_Runner',{prost:1});this.CapsuleComponent=new Komp(this);Object.assign(this,{T:0,E:0,JumpT:2,CallT:0,CallP:V0,Spin:0,Life:0,Spd:0,StuckT:0,Idx:0,v:V0,vz:0,ul:V0,sk:-1})}
 K2_SetActorLocation(l){this.l0=l;this.v=V0;this.sk=-1}
 ReceiveTick(DT){this.Life+=DT;this.T+=DT;if(this.T>=26.7){this.T=0}const e=W.trk.env;this.E=e[Math.min(this.T*10|0,e.length-1)]||0;this.JumpT-=DT;this.CallT=Math.max(this.CallT-DT,0);this.Spin=Math.max(this.Spin-DT*620,0);
  if(this.E>.93&&this.JumpT<0){this.JumpT=F.rnd(1.6,3.4);this.Spin=360;if(this.l0.z<101)this.vz=430}
  let mx=830,u=V0;const L=this.l0;if(this.CallT>0){this.StuckT=0;const c=F.vsub(this.CallP,L);if(F.len2(c)>110)u=F.norm2(c);else this.r0={roll:0,pitch:0,yaw:F.yawto(L,W.P.l0).yaw}}
  else{mx=430+400*this.E;const p=W.trk.put[this.Idx],to={x:p[0]-L.x,y:p[1]-L.y,z:0};if(this.E>.12){u=F.vadd(F.norm2(to),F.scale(this.GetActorRightVector(),.45*Math.sin(this.Life*4.3)));const a=F.vsub(L,W.P.l0);u=F.vadd(u,F.scale(F.norm2(a),1.6*F.clamp(1-F.len2(a)/280,0,1)));this.StuckT=this.Spd<90?this.StuckT+DT:0}if(F.len2(to)<170||this.StuckT>.6){this.StuckT=0;this.Idx=(this.Idx+1)%W.trk.put.length}}
  const n=Math.max(1,F.len2(u)),w=F.scale(u,mx/n),k=Math.min(1,DT*7);this.v=F.vlerp(this.v,w,k);this.vz-=980*DT;let z=L.z+this.vz*DT;if(z<95){z=95;this.vz=0}const q=W.fizika.pomeri(this,{x:L.x+this.v.x*DT,y:L.y+this.v.y*DT,z},34);this.Spd=F.len2({x:q.x-L.x,y:q.y-L.y})/Math.max(DT,1e-3);this.l0=q;
  if(F.len2(this.v)>40){const y=F.yawto(V0,this.v).yaw;this.r0={roll:0,pitch:0,yaw:this.r0.yaw+F.normaxis(y-this.r0.yaw)*Math.min(1,DT*9)}}this.Mesh.r={roll:0,pitch:0,yaw:this.Spin-90};
  const K=F.clamp(this.Spd/350,0,1),l=this.Life,S=Math.sin,g=Math.PI/180;this.Mesh.anim.go=F.clamp(this.Spd/250,0,1);this.Mesh.anim.br=Math.max(this.Spd/450,.6);
  this.Mesh.dod={LeftUpperArm:[1,0,0,(-115*K-45*K*S(l*15))*g],RightUpperArm:[1,0,0,(-115*K+45*K*S(l*15))*g],Spine:[0,0,1,14*K*S(l*7.5)*g],Neck:[1,0,0,14*K*S(l*18)*g]}}}
export class Film extends Actor{constructor(kad){super();this.kad=kad;this.t0=-1;this.uk=kad.reduce((a,k)=>a+k.t,0);const T=this;this.pl={Play(){T.t0=W.t},Stop(){T.t0=-1}}}GetSequencePlayer(){return this.pl}
 kamera(){if(this.t0<0)return null;let t=W.t-this.t0;if(t>=this.uk){this.t0=-1;return null}for(const k of this.kad){if(t<k.t){const{p,l}=k.f(t/k.t,t),a={x:p[0],y:p[1],z:p[2]};return{l:a,r:F.yawto(a,{x:l[0],y:l[1],z:l[2]}),f:k.fov}}t-=k.t}}}
export class Ukras extends Actor{constructor(m,l,r,s,p){super(l,r,s);this.S=this.dodaj(new SM(this,null,m));Object.assign(this.S.p,p||{})}}
export{Komp,SM,ISM,AC};
