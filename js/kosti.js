// skeletna animacija
import{W,F}from'./ue.js?v=my7htpqp';import{mul,qmul,qv,qosa,qod}from'./mat.js?v=my7htpqp';
export class Kosti{constructor(p){this.p=p;this.J={};for(const n in p.h.junaci){const j=p.h.junaci[n],N=j.kosti.length,o={N,ime:j.kosti,par:j.par,t0:j.t0.flat(),ibm:Float32Array.from(j.ibm.flat()),an:{},i:Object.fromEntries(j.kosti.map((k,i)=>[k,i]))};for(const a in j.an){const d=j.an[a];o.an[a]={T:d.T,n:d.n,q:p.kol(d.q),h:p.flo(d.h)}}this.J[n]=o}}
 jun(m){return this.J[m]||this.J.Hero_A}
 uzorak(J,a,t,p,Q,H,w){const A=J.an[a]||J.an.Idle,N=J.N;let x=p?((t%A.T)+A.T)%A.T:Math.min(t,A.T-1e-3);x=x/A.T*(A.n-1);const i=Math.min(x|0,A.n-2),f=x-i,o=i*N*4,e=o+N*4,q=A.q;
  for(let b=0;b<N;b++){const k=b*4;let ax=q[o+k],ay=q[o+k+1],az=q[o+k+2],aw=q[o+k+3];const bx=q[e+k],by=q[e+k+1],bz=q[e+k+2],bw=q[e+k+3],s=ax*bx+ay*by+az*bz+aw*bw<0?-f:f;ax+=(bx*Math.sign(s||1)-ax)*f;ay+=(by*Math.sign(s||1)-ay)*f;az+=(bz*Math.sign(s||1)-az)*f;aw+=(bw*Math.sign(s||1)-aw)*f;
   const z=(Q[k]*ax+Q[k+1]*ay+Q[k+2]*az+Q[k+3]*aw<0?-w:w)/32767;Q[k]+=ax*z;Q[k+1]+=ay*z;Q[k+2]+=az*z;Q[k+3]+=aw*z}
  for(let c=0;c<3;c++)H[c]+=(A.h[i*3+c]*(1-f)+A.h[(i+1)*3+c]*f)*w}
 // izračuna S.bm (matrice kostiju) i S.sm (za skin)
 racun(S){const J=this.jun(S.mesh),N=J.N;if(S.J!==J){S.J=J;S.Q=new Float32Array(N*4);S.bm=Array.from({length:N},()=>new Float32Array(16));S.sm=new Float32Array(N*16);S.wq=Array.from({length:N},()=>[0,0,0,1]);S.wt=Array.from({length:N},()=>[0,0,0]);S.u=new Float32Array(N*12)}
  if(S.kadar===W.kadar)return;S.kadar=W.kadar;const Q=S.Q.fill(0),H=[0,0,0],t=W.t;
  if(S.igrac&&!S.sl.length){const v=S.o.Speed||0,wa=F.clamp(v/200,0,1),ra=F.clamp((v-240)/240,0,1),c=S.anim.Crouch;S.hod=(S.hod||0)+W.dt*(1.25);const h=S.hod,d=[['Idle',t,(1-c)*(1-wa)],['Walk',h,(1-c)*wa*(1-ra)],['Run',t,(1-c)*wa*ra],['CrouchIdle',t,c*(1-wa)],['CrouchWalk',h*.88,c*wa]];for(const[a,x,w]of d)if(w>.002)this.uzorak(J,a,x,true,Q,H,w)}
  else if(S.anim.go!==undefined){S.hod=(S.hod||0)+W.dt*S.anim.br;const g=S.anim.go;if(g<.998)this.uzorak(J,'Idle',t,true,Q,H,1-g);if(g>.002)this.uzorak(J,'Run',S.hod,true,Q,H,g)}
  else{const L=S.sl,z=L[L.length-1]||{a:'Idle',t:0,p:true};let k=1;if(L.length>1){k=F.clamp((t-z.t)/.25,0,1);if(k<1)this.uzorak(J,L[0].a,t-L[0].t,L[0].p,Q,H,1-k)}this.uzorak(J,z.a,t-z.t,z.p,Q,H,k)}
  const hi=J.i.Hips,q=[0,0,0,1],D=S.dod||(S.igrac&&S.anim.Prvo>.01?PRVO(S.anim.Prvo):null);
  for(let b=0;b<N;b++){const k=b*4,l=Math.hypot(Q[k],Q[k+1],Q[k+2],Q[k+3])||1;q[0]=Q[k]/l;q[1]=Q[k+1]/l;q[2]=Q[k+2]/l;q[3]=Q[k+3]/l;const p=J.par[b],w=S.wq[b],T=b==hi?H:[J.t0[b*3],J.t0[b*3+1],J.t0[b*3+2]];if(p<0){w[0]=q[0];w[1]=q[1];w[2]=q[2];w[3]=q[3];S.wt[b]=[...T]}else{qmul(S.wq[p],q,w);const r=qv(S.wq[p],T),u=S.wt[p];S.wt[b]=[u[0]+r[0],u[1]+r[1],u[2]+r[2]]}
   const d=D&&D[J.ime[b]];if(d){const n=[0,0,0,1];qmul(qosa(...d),w,n);S.wq[b]=n}}
  if(S.ruka)this.ik(S,J,S.ruka);
  for(let b=0;b<N;b++){const[x,y,z,w]=S.wq[b],m=S.bm[b],T=S.wt[b];m[0]=1-2*(y*y+z*z);m[1]=2*(x*y+z*w);m[2]=2*(x*z-y*w);m[4]=2*(x*y-z*w);m[5]=1-2*(x*x+z*z);m[6]=2*(y*z+x*w);m[8]=2*(x*z+y*w);m[9]=2*(y*z-x*w);m[10]=1-2*(x*x+y*y);m[12]=T[0];m[13]=T[1];m[14]=T[2];m[15]=1;mul(m,J.ibm.subarray(b*16,b*16+16),S.sm.subarray(b*16,b*16+16))}
  if(S.bez){const g=J.i.Head,T=S.wt[g];for(let b=0;b<N;b++){let x=b;while(x>g)x=J.par[x];if(x==g){const m=S.sm.subarray(b*16,b*16+16);m.fill(0);m[12]=T[0];m[13]=T[1]-.06;m[14]=T[2];m[15]=1}}}
  const u=S.u,s=S.sm;for(let b=0;b<N;b++)for(let r=0;r<3;r++)for(let c=0;c<4;c++)u[b*12+r*4+c]=s[b*16+c*4+r]}
 // desna ruka ka tački (u prostoru lika), jačina k
 ik(S,J,{p,k}){const a=J.i.RightUpperArm,b=J.i.RightLowerArm,h=J.i.RightHand,A=S.wt[a],B=S.wt[b],C=S.wt[h],d=(u,v)=>[u[0]-v[0],u[1]-v[1],u[2]-v[2]],L=v=>Math.hypot(...v),n=v=>{const l=L(v)||1;return v.map(x=>x/l)};const l1=L(d(B,A)),l2=L(d(C,B));let t=d(p.map((x,i)=>C[i]+(x-C[i])*k),A),D=Math.min(L(t),(l1+l2)*.995);t=n(t);
  const pole=[-.5,-.8,-.25],q=pole[0]*t[0]+pole[1]*t[1]+pole[2]*t[2],e=n(pole.map((x,i)=>x-t[i]*q)),ca=(l1*l1+D*D-l2*l2)/(2*l1*D),sa=Math.sqrt(Math.max(0,1-ca*ca)),E=A.map((x,i)=>x+(t[i]*ca+e[i]*sa)*l1),Z=A.map((x,i)=>x+t[i]*D),r1=qod(n(d(B,A)),n(d(E,A))),r2=qod(n(d(C,B)),n(d(Z,E)));
  for(let i=0;i<J.N;i++){let x=i,g=-1;while(x>=0){if(x==h){g=2;break}if(x==b){g=1;break}if(x==a){g=0;break}x=J.par[x]}if(g<0)continue;const r=g?r2:r1,c=g?B:A,o=g?E:A,v=qv(r,d(S.wt[i],c)),w=[0,0,0,1];qmul(r,S.wq[i],w);S.wq[i]=w;S.wt[i]=[o[0]+v[0],o[1]+v[1],o[2]+v[2]]}}
 svet(S,b){this.racun(S);const i=S.J.i[b]??0;return mul(S.mat(),b=='Head'?S.sm.subarray(i*16,i*16+16):S.bm[i])}}
const g=Math.PI/180,PRVO=k=>({LeftUpperArm:[1,0,0,-10*g*k],RightUpperArm:[1,0,0,-10*g*k],LeftLowerArm:[1,0,0,-45*g*k],RightLowerArm:[1,0,0,-45*g*k]});
