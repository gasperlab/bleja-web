import{W,F}from'./ue.js?v=my7htpqp';
export class Fizika{constructor(M){this.P=M.path;this.g=M.grid;this.bu={};this.ob=M.obst.map(([s,d,r])=>{const p=this.at(s,d);return{x:p.x,y:p.y,r:r*100,s}});for(const o of this.ob){const k=Math.floor(o.s/10);(this.bu[k]??=[]).push(o)}this.st=[]}
 at(s,d){const P=this.P,x=Math.min(Math.max((s+14)/4,0),P.length-1.001),i=x|0,t=x-i,a=P[i],b=P[i+1],h=a[2]+(b[2]-a[2])*t,q=s-(x*4-14);return{x:(a[0]+(b[0]-a[0])*t+Math.cos(h)*d+Math.sin(h)*q)*100,y:(a[1]+(b[1]-a[1])*t+Math.sin(h)*d-Math.cos(h)*q)*100,z:0,h,a:a[3]+(b[3]-a[3])*t,b:a[4]+(b[4]-a[4])*t}}
 // najbliže mesto na putu -> s,d
 sd(x,y,hint=-1){const P=this.P,n=P.length;x/=100;y/=100;let bi=0,b=1e18,a=0,e=n;if(hint>=0){a=Math.max(0,hint-6);e=Math.min(n,hint+7)}for(let i=a;i<e;i++){const q=(P[i][0]-x)**2+(P[i][1]-y)**2;if(q<b){b=q;bi=i}}
  if(hint>=0&&b>900)return this.sd(x*100,y*100,-1);let j=Math.min(bi,n-2),A=P[j],B=P[j+1],dx=B[0]-A[0],dy=B[1]-A[1],t=((x-A[0])*dx+(y-A[1])*dy)/(dx*dx+dy*dy);if(t<0&&j>0){j--;A=P[j];B=P[j+1];dx=B[0]-A[0];dy=B[1]-A[1];t=((x-A[0])*dx+(y-A[1])*dy)/(dx*dx+dy*dy)}
  if(j>0&&j<n-2)t=Math.min(Math.max(t,0),1);const h=A[2]+(B[2]-A[2])*Math.min(Math.max(t,0),1);return{s:j*4-14+t*4,d:(x-A[0]-dx*t)*Math.cos(h)+(y-A[1]-dy*t)*Math.sin(h),i:bi}}
 svetlo(s,d){const g=this.g,n=g.d.length,m=g.rgb.length/3/n,x=Math.min(Math.max((s-g.s0)/g.step,0),m-1.001),i=x|0,t=x-i;let j=0;while(j<n-2&&g.d[j+1]<d)j++;const u=Math.min(Math.max((d-g.d[j])/(g.d[j+1]-g.d[j]),0),1),o=[0,0,0];for(let c=0;c<3;c++){const q=(a,b)=>g.rgb[(a*n+b)*3+c];o[c]=(q(i,j)*(1-t)+q(i+1,j)*t)*(1-u)+(q(i,j+1)*(1-t)+q(i+1,j+1)*t)*u}return o}
 // svetlost za glumca, pamti se dok se ne pomeri
 osv(a,x,y,z){if(z>20000)return KLUB;const c=a.osvK;if(c&&Math.abs(c.x-x)+Math.abs(c.y-y)<40)return c.l;const q=this.sd(x,y,c?c.i:-1);a.osvK={x,y,i:q.i,l:this.svetlo(q.s,q.d)};return a.osvK.l}
 // pokretne prepreke, jednom po kadru
 skupi(){const S=this.st;S.length=0;for(const a of W.akt){if(a.mrtav||a.skriven||!a.kol)continue;if(a.Block){if(a.Body.ins.length||a.Hero.mesh){if(a.Block.en&&a.l0.z<20000)S.push({x:a.l0.x,y:a.l0.y,r:a.Block.rad,o:a});const p=a.Prop;if(p.mesh&&!p.sock&&a.Wk==0)this.kut(S,p,a)}if(a.Buddy.ins.length){const m=a.Buddy.ins[0].t.l,c=Math.cos(a.HomeYaw/57.2958),s=Math.sin(a.HomeYaw/57.2958);S.push({x:a.l0.x+m.x*c-m.y*s,y:a.l0.y+m.x*s+m.y*c,r:30,o:a})}}
  else if(a.kut&&a.S)this.kut(S,a.S,a);else if(a.Mesh?.en&&a.Mark&&a.Mesh.mesh)this.kut(S,a.Mesh,a);else if(a.Telo)this.kut(S,a.Telo,a);else if(a.krugR)S.push({x:(a.R?a.Body.l:a.l0).x,y:(a.R?a.Body.l:a.l0).y,r:a.krugR,o:a})}}
 kut(S,c,o){const b=W.kutije?.[c.mesh];if(!b)return;const m=c.mat(),sx=Math.hypot(m[0],m[2])||1,cx=(b[0]+b[3])/2,cz=(b[2]+b[5])/2;S.push({x:(m[12]+m[0]*cx+m[8]*cz)*100,y:(m[14]+m[2]*cx+m[10]*cz)*100,ux:m[0]/sx,uy:m[2]/sx,hx:(b[3]-b[0])/2*sx*100,hy:(b[5]-b[2])/2*Math.hypot(m[8],m[10])*100,o})}
 pomeri(a,p,r){if(p.z>20000)return p;let{x,y,z}=p;const q0=this.sd(a.l0.x,a.l0.y,a.sk>=0?a.sk:-1),k=Math.floor(q0.s/10);
  const van=(ox,oy,m)=>{const dx=x-ox,dy=y-oy,q=dx*dx+dy*dy;if(q<m*m&&q>1e-4){const l=Math.sqrt(q);x=ox+dx/l*m;y=oy+dy/l*m}};
  for(let i=k-1;i<=k+1;i++)for(const o of this.bu[i]||[])van(o.x,o.y,o.r+r);
  for(const o of this.st){if(o.o===a||Math.abs(o.x-x)>900||Math.abs(o.y-y)>900)continue;if(o.r)van(o.x,o.y,o.r+r);else{if(z>90+((W.kutije[o.o.Mesh?.mesh]?.[4]||9)*100*(o.o.s0?.z||1)))continue;const dx=x-o.x,dy=y-o.y;let u=dx*o.ux+dy*o.uy,v=-dx*o.uy+dy*o.ux;const cu=F.clamp(u,-o.hx,o.hx),cv=F.clamp(v,-o.hy,o.hy),eu=u-cu,ev=v-cv,e=eu*eu+ev*ev;if(e>=r*r)continue;
    if(e>1e-4){const l=Math.sqrt(e);u=cu+eu/l*r;v=cv+ev/l*r}else if(o.hx-Math.abs(u)<o.hy-Math.abs(v))u=Math.sign(u||1)*(o.hx+r);else v=Math.sign(v||1)*(o.hy+r);x=o.x+u*o.ux-v*o.uy;y=o.y+u*o.uy+v*o.ux}}
  let q=this.sd(x,y,q0.i),s=F.clamp(q.s,-11,1072),d=q.d;if(a===W.P)for(const g of W.igra?.Kap||[])if(g.Kut.en){const gs=W.igra.GateS[g.Koja];if(q0.s<gs-.1&&s>gs-.42)s=gs-.42}const w=this.at(s,0);d=F.clamp(d,w.a,w.b);if(s!==q.s||d!==q.d){const t=this.at(s,d);x=t.x;y=t.y}a.sk=q.i;return{x,y,z}}
 trag(a,b,r){const dx=b.x-a.x,dy=b.y-a.y,L=dx*dx+dy*dy||1,ud=(ox,oy,m)=>{let t=((ox-a.x)*dx+(oy-a.y)*dy)/L;if(t<0||t>1)return false;const ex=a.x+dx*t-ox,ey=a.y+dy*t-oy;return ex*ex+ey*ey<m*m};const P=W.P;if(P&&!P.skriven&&ud(P.l0.x,P.l0.y,r+34))return true;
  for(const o of this.st)if(Math.abs(o.x-a.x)<1100&&Math.abs(o.y-a.y)<1100&&ud(o.x,o.y,r+(o.r||Math.min(o.hx,o.hy))))return true;return false}}
const KLUB=[.95,.55,.85];
