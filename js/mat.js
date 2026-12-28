// matrice 4x4 (kolone), metri, osa Y gore; Unreal (x,y,z) cm -> (x,z,y)/100
import{ose}from'./ue.js?v=my7htpqp';
export const jed=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
export function mul(a,b,o=new Float32Array(16)){for(let c=0;c<4;c++){const x=b[c*4],y=b[c*4+1],z=b[c*4+2],w=b[c*4+3];for(let r=0;r<4;r++)o[c*4+r]=a[r]*x+a[r+4]*y+a[r+8]*z+a[r+12]*w}return o}
export function izUE(l,r,s,o=new Float32Array(16)){const[X,Y,Z]=ose(r),a=s?s.x:1,b=s?s.z:1,c=s?s.y:1;o[0]=X[0]*a;o[1]=X[2]*a;o[2]=X[1]*a;o[3]=0;o[4]=Z[0]*b;o[5]=Z[2]*b;o[6]=Z[1]*b;o[7]=0;o[8]=Y[0]*c;o[9]=Y[2]*c;o[10]=Y[1]*c;o[11]=0;o[12]=l.x/100;o[13]=l.z/100;o[14]=l.y/100;o[15]=1;return o}
export function trs(t,q,s){const[x,y,z,w]=q,o=new Float32Array(16);o[0]=(1-2*(y*y+z*z))*s[0];o[1]=2*(x*y+z*w)*s[0];o[2]=2*(x*z-y*w)*s[0];o[4]=2*(x*y-z*w)*s[1];o[5]=(1-2*(x*x+z*z))*s[1];o[6]=2*(y*z+x*w)*s[1];o[8]=2*(x*z+y*w)*s[2];o[9]=2*(y*z-x*w)*s[2];o[10]=(1-2*(x*x+y*y))*s[2];o[12]=t[0];o[13]=t[1];o[14]=t[2];o[15]=1;return o}
export function persp(fx,asp,n,f){const o=new Float32Array(16),k=1/Math.tan(fx*Math.PI/360);o[0]=k;o[5]=k*asp;o[10]=-(f+n)/(f-n);o[11]=-1;o[14]=-2*f*n/(f-n);return o}
// kamera iz UE položaja i rotacije
export function pogled(l,r){const[X,Y,Z]=ose(r),R=[Y[0],Y[2],Y[1]],U=[Z[0],Z[2],Z[1]],B=[-X[0],-X[2],-X[1]],p=[l.x/100,l.z/100,l.y/100],d=v=>-(v[0]*p[0]+v[1]*p[1]+v[2]*p[2]);return new Float32Array([R[0],U[0],B[0],0,R[1],U[1],B[1],0,R[2],U[2],B[2],0,d(R),d(U),d(B),1])}
export const qmul=(a,b,o)=>{const[ax,ay,az,aw]=a,[bx,by,bz,bw]=b;o[0]=aw*bx+ax*bw+ay*bz-az*by;o[1]=aw*by-ax*bz+ay*bw+az*bx;o[2]=aw*bz+ax*by-ay*bx+az*bw;o[3]=aw*bw-ax*bx-ay*by-az*bz;return o};
export const qosa=(x,y,z,a)=>{const s=Math.sin(a/2);return[x*s,y*s,z*s,Math.cos(a/2)]};
export const qv=(q,v)=>{const[x,y,z,w]=q,tx=2*(y*v[2]-z*v[1]),ty=2*(z*v[0]-x*v[2]),tz=2*(x*v[1]-y*v[0]);return[v[0]+w*tx+y*tz-z*ty,v[1]+w*ty+z*tx-x*tz,v[2]+w*tz+x*ty-y*tx]};
export function qod(a,b){const x=a[1]*b[2]-a[2]*b[1],y=a[2]*b[0]-a[0]*b[2],z=a[0]*b[1]-a[1]*b[0],w=1+a[0]*b[0]+a[1]*b[1]+a[2]*b[2],l=Math.hypot(x,y,z,w)||1;return l<1e-5?[1,0,0,0]:[x/l,y/l,z/l,w/l]}
