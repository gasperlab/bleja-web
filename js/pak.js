// čitanje .bin paketa (alat/pakuj.js)
const T={i8:[1,Int8Array],u8:[1,Uint8Array],i16:[2,Int16Array],u16:[2,Uint16Array],u32:[4,Uint32Array]};
export async function pak(url,na){const r=await fetch(url);if(!r.ok)throw Error(url+' '+r.status);const uk=+r.headers.get('content-length')||0;let k=0;
 const br=new TransformStream({transform(c,x){k+=c.byteLength;na&&na(k,uk);x.enqueue(c)}});
 const b=await new Response(r.body.pipeThrough(br).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),n=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),U=new Uint8Array(b,4+n);
 const kol=(d,sir)=>{const[by,A]=T[d.t],N=d.n,c=d.c,m=N/c,sir4=sir&&c==3&&by<4,cc=sir4?4:c,o=new A(m*cc),e1=d.o+N,e2=e1+N,e3=e2+N;let i=d.o;for(let q=0;q<c;q++){let p=0;for(let j=0;j<m;j++,i++){let z=U[i];if(by>1)z|=U[i+N]<<8;if(by>2)z=(z|U[i+2*N]<<16|U[i+3*N]<<24)>>>0;p+=(z>>>1)^-(z&1);o[j*cc+q]=p}}return o};
 const flo=d=>{const a=kol(d),o=new Float32Array(a.length),c=d.c,k=d.norm?1/({i8:127,u8:255,i16:32767,u16:65535})[d.t]:1;for(let i=0;i<a.length;i++){const q=i%c;o[i]=d.s?d.b[q]+a[i]*d.s[q]:a[i]*k}return o};
 return{h,kol,flo,sir:d=>U.subarray(d.o,d.o+d.n)}}
