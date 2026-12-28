import{W,F}from'./ue.js?v=my7htpqp';
const PET=/^(z\d|krij|potera|meni|kasno|amb_|s_kisa|S_Runner|vat_muzika|trubaci$)/;
export class Zvuk{constructor(traj){this.tr=traj;this.b=new Map();this.c=null;this.akt=new Set();this.gl=1;let v=.5;try{v=+(localStorage.getItem('bleja_zvukovi')??.5)}catch{}this.vs=v}
 jacinaS(v){this.vs=v;try{localStorage.setItem('bleja_zvukovi',v)}catch{}if(this.gs)this.gs.gain.setTargetAtTime(v,this.c.currentTime,.03)}
 izlaz(n){return/^(g\/|z\d|krij|potera|meni|kasno|S_Runner)/.test(n)?this.g:this.gs}
 pokreni(){if(!this.c){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.c=new C();this.g=this.c.createGain();this.g.gain.value=.8;this.gs=this.c.createGain();this.gs.gain.value=this.vs;this.gs.connect(this.g);const k=this.c.createDynamicsCompressor();k.threshold.value=-10;k.ratio.value=6;k.release.value=.2;this.g.connect(k).connect(this.c.destination);for(const a of[...this.akt])if(a.svira&&!a.n)this.sviraj(a,0)}if(this.c.state!='running')this.c.resume().catch(()=>{})}
 tisina(t){if(this.c){this.g.gain.setTargetAtTime(t?0:.8,this.c.currentTime,.05)}}
 traje(n){return this.tr[n]||1.5}petlja(n){return PET.test(n)}
 uzmi(n){let p=this.b.get(n);if(!p){p=fetch('zvuk/'+n+'.m4a').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>this.c.decodeAudioData(a)).catch(()=>{this.b.delete(n);return null});this.b.set(n,p);if(this.b.size>90)for(const k of this.b.keys()){if(/^g\//.test(k)){this.b.delete(k);break}}}return p}
 pripremi(l){if(this.c)for(const n of l)this.uzmi(n)}
 polozaj(l){const K=W.kam;if(!K)return[0,0];const dx=l.x-K.l.x,dy=l.y-K.l.y,dz=l.z-K.l.z,D=Math.hypot(dx,dy,dz)/100,r=F.right({roll:0,pitch:0,yaw:K.r.yaw});return[1/(1+Math.max(0,D-3)*.13)*F.clamp((70-D)/25,0,1),D>.5?F.clamp((dx*r.x+dy*r.y)/100/D,-1,1)*.7:0]}
 async sviraj(a,od){this.akt.add(a);if(!this.c)return;const ov=a.ov=(a.ov||0)+1,poc=W.zid(),buf=await this.uzmi(a.zv);if(!buf||a.ov!==ov||!a.svira)return;const c=this.c,s=c.createBufferSource(),g=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;s.buffer=buf;s.playbackRate.value=a.rate;const kas=a.petlja?0:W.zid()-poc;
  if(this.petlja(a.zv)){const D=Math.min(this.traje(a.zv),buf.duration-.13);s.loop=true;s.loopStart=.12;s.loopEnd=.12+D;s.start(0,.12+(od%D))}else{s.loop=!!a.petlja;if(!a.petlja&&kas>.25)a.do+=kas;s.start(0,Math.min(od,buf.duration))}
  g.gain.value=0;s.connect(g);const iz=this.izlaz(a.zv);p?g.connect(p).connect(iz):g.connect(iz);a.n={s,g,p};this.jacina(a,.05)}
 stani(a){a.ov=(a.ov||0)+1;const n=a.n;a.n=null;if(!a.svira)this.akt.delete(a);if(n){const t=this.c.currentTime;n.g.gain.cancelScheduledValues(t);n.g.gain.setTargetAtTime(0,t,.015);n.s.stop(t+.1)}}
 utisaj(a,d){const n=a.n;a.n=null;a.ov=(a.ov||0)+1;this.akt.delete(a);if(n){const t=this.c.currentTime;n.g.gain.setTargetAtTime(0,t,d/3);n.s.stop(t+d+.2)}}
 jacina(a,d=.05){const n=a.n;if(!n)return;let v=a.v*a.fv;if(a.glas&&a.prost)v*=W.igra?.VolV??1;if(a.zv=='S_Runner')v*=(W.igra?.VolM??1)*1.2;if(a.prost){const[k,p]=this.polozaj(a.o.K2_GetActorLocation());v*=k;if(n.p)n.p.pan.setTargetAtTime(p,this.c.currentTime,.05)}n.g.gain.setTargetAtTime(Math.min(v,2),this.c.currentTime,Math.max(d/3,.01))}
 brzina(a){if(a.n)a.n.s.playbackRate.setTargetAtTime(a.rate,this.c.currentTime,.05)}
 async pusti(n,v=1,r=1,l){if(!n||!this.c||v<.003)return;const c=this.c;if(l&&this.polozaj(l)[0]<.004&&!/^d_/.test(n))return;const t0=W.zid(),b=await this.uzmi(n);if(!b||W.zid()-t0>1.2)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=r||1;let k=1,p=0;if(l){[k,p]=this.polozaj(l);if(/^d_/.test(n))k=Math.max(k,.45)}g.gain.value=Math.min(v*k,1.8);s.connect(g);if(p&&c.createStereoPanner){const q=c.createStereoPanner();q.pan.value=p;g.connect(q).connect(this.izlaz(n))}else g.connect(this.izlaz(n));s.start()}
 // položajni zvuci, svaki kadar
 osvezi(){if(!this.c)return;for(const a of this.akt){if(a.o.mrtav||a.svira&&!a.petlja&&W.zid()>a.do+.3){a.svira=false;this.akt.delete(a);continue}if(a.prost)this.jacina(a,.08)}}}
