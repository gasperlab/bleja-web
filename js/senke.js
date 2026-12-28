// GLSL
const Z=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform mat4 VP;uniform vec3 uK;uniform vec4 uMag;uniform float uT,uZ;uniform vec3 uBlj;
#define zas(x) clamp(x,0.,1.)
`;
export const VZ=Z,FZ=Z+`out vec4 izl;
vec3 magla(vec3 c,vec3 p){vec3 d=uK-p;return mix(c,uMag.rgb,1.-exp(-dot(d,d)*uMag.a));}
vec3 osv(vec3 a,vec3 N,vec3 p,vec3 L){vec3 V=normalize(uK-p);if(dot(N,V)<0.)N=-N;float up=N.y*.5+.5;vec3 kl=normalize(V+vec3(0.,.9,0.)+cross(V,vec3(0.,1.,0.))*.7);float k=pow(zas(dot(N,kl)),1.3);
 vec3 c=a*(L*(.36+.52*up+.68*k)+vec3(.06,.045,.13)+uBlj*(.35+.65*up));float r=pow(zas(1.-dot(N,V)),2.8);c+=vec3(.30,.13,.60)*r*.55*(a+.10);return c;}
`;
const DK=`layout(location=0)in vec3 POS;layout(location=1)in vec3 NRM;layout(location=2)in vec4 COL;layout(location=3)in vec2 UV;layout(location=4)in vec4 JNT;layout(location=5)in vec4 WGT;layout(location=6)in vec2 UV1;layout(location=7)in vec2 UV2;
uniform vec3 uPS,uPB;uniform vec4 uUV;uniform mat4 M;
`;
export const S={
grad:[DK+`out vec3 w;out vec4 c;out vec2 u;void main(){vec3 p=uPB+POS*uPS;
#ifdef LISCE
 float a=smoothstep(.4,5.,p.y)*.085+.012;p.x+=sin(uT*1.5+p.x*.55+p.z*.4)*a+sin(uT*4.1+p.y*3.+p.x*2.)*a*.28;p.z+=cos(uT*1.2+p.z*.6)*a*.8;
#endif
 vec4 q=M*vec4(p,1.);w=q.xyz;c=COL;u=UV*uUV.xy+uUV.zw;gl_Position=VP*q;}`,
`in vec3 w;in vec4 c;in vec2 u;uniform sampler2D tx;uniform float uJac;
#ifdef MOKRO
uniform vec4 uL[18];uniform vec3 uC[18];uniform sampler2D uN;
#endif
void main(){if(w.y<uZ)discard;vec4 b=c;
#ifdef TEX
 vec4 t=texture(tx,u);
#if defined(LISCE)||defined(REZ)
 if(t.a<.42)discard;
#endif
 b.rgb*=t.rgb;
#endif
#ifdef SJAJ
 float D2=dot(uK-w,uK-w);izl=vec4(b.rgb*b.a*exp(-D2*uMag.a),0.);return;
#endif
 vec3 o=b.rgb;
#ifdef MOKRO
 if(w.y>-1.){vec3 V=normalize(uK-w);vec2 bb=texture(uN,w.xz*.31).xy*2.-1.;vec2 lo=texture(uN,w.xz*.017).xy;float pud=smoothstep(.55,.70,lo.x*.6+lo.y*.45);
 vec3 N=normalize(vec3(bb.x*.05*(1.-pud*.8),1.,bb.y*.05*(1.-pud*.8)));vec3 R=reflect(-V,N);vec2 hr=normalize(R.xz+1e-4);vec3 sp=vec3(0.);
 for(int i=0;i<18;i++){vec3 l=uL[i].xyz-w;float dl=length(l);l/=dl;float dh=1.-dot(hr,normalize(l.xz+1e-4)),dv=R.y-l.y;sp+=uC[i]*exp(-dh*mix(120.,420.,pud)-dv*dv*mix(9.,60.,pud))/(1.+dl*dl*.012);}
 float F=.03+.60*pow(zas(1.-V.y),3.);o+=(sp*mix(.16,.55,pud)+vec3(.07,.045,.19)*pud)*F*MOKRO*2.6;o=o*.86*(1.-.30*pud)+0.;}
#endif
 o*=uJac*(1.+uBlj*.7);
#ifndef NEBO
 o=max(o,vec3(.013,.010,.026));
 o=magla(o,w);
#endif
 izl=vec4(o,1.);}`],
voda:[`layout(location=0)in vec3 POS;out vec3 w;out vec4 u;void main(){w=vec3(POS.x*3000.+uK.x,-5.5,POS.y*3000.+uK.z);u=VP*vec4(w,1.);gl_Position=u;}`,
`in vec3 w;in vec4 u;uniform sampler2D tO,tN;vec2 nn(vec2 p){return texture(tN,p).xy*2.-1.;}
void main(){vec2 p=w.xz;float D=length(uK-w);vec3 V=(uK-w)/D;float t=uT;
 vec2 n=nn(p*.021+t*vec2(.006,.011))*.9+nn(p*.062+t*vec2(-.013,.019))*.8+nn(p.yx*.17+t*vec2(.031,.022))*.55*smoothstep(160.,10.,D);
 float far=1./(1.+D*.006);n*=.34;vec3 N=normalize(vec3(n.x*far,1.,n.y*far));vec2 q=u.xy/u.w*.5+.5;q.y=1.-q.y;vec3 r=vec3(0.);float W=0.;
 for(int i=0;i<7;i++){float k=float(i)/6.,g=1.-k*.75;vec2 o=vec2(n.x*(.035+.02*k),-(n.y*.05+(k-.15)*.085*(.35+abs(n.y)*2.2)))*mix(1.,.45,smoothstep(20.,400.,D));r+=min(texture(tO,clamp(q+o,.002,.998)).rgb,vec3(4.))*g;W+=g;}
 r/=W;float F=.05+.95*pow(zas(1.-dot(V,N)),3.2);vec3 deep=mix(vec3(.006,.012,.045),vec3(.022,.020,.095),zas(n.y*2.+.5));vec3 c=mix(deep,r*1.15,clamp(F*1.05+.10,0.,.96));
 float cr=smoothstep(.36,.62,n.x+n.y)*smoothstep(130.,6.,D);c+=vec3(.10,.09,.24)*cr;izl=vec4(magla(c,w),1.);}`],
ljudi:[DK+`uniform sampler2D tB;layout(location=8)in vec4 i0;layout(location=9)in vec4 i1;layout(location=10)in vec4 i2;layout(location=11)in vec4 i3;layout(location=12)in vec4 i4;layout(location=13)in vec4 i5;layout(location=14)in vec4 i6;out vec3 vC,vN,vL,vP;out float vE;
mat4 bm(float i,int y){int x=int(i+.5)*3;vec4 a=texelFetch(tB,ivec2(x,y),0),c=texelFetch(tB,ivec2(x+1,y),0),e=texelFetch(tB,ivec2(x+2,y),0);return mat4(a.x,c.x,e.x,0.,a.y,c.y,e.y,0.,a.z,c.z,e.z,0.,a.w,c.w,e.w,1.);}
void main(){vec3 po=uPB+POS*uPS;vec2 uv=UV*uUV.xy+uUV.zw;float R=floor(uv.x*16.);float ti=mod(i1.z,i1.y);int y0=int(i1.x+floor(ti)),y1=int(i1.x+mod(floor(ti)+1.,i1.y));float k=fract(ti);mat4 m=mat4(0.);
 for(int j=0;j<4;j++){float w=WGT[j];if(w>.01)m+=w*(bm(JNT[j],y0)*(1.-k)+bm(JNT[j],y1)*k);}
 vec3 p=(m*vec4(po,1.)).xyz*i2.w,n=mat3(m)*NRM;float c=cos(i0.w),s=sin(i0.w);mat3 ry=mat3(c,0.,-s,0.,1.,0.,s,0.,c);p=ry*p+i0.xyz;vN=ry*n;vP=p;vL=i6.xyz;
 vC=R<.5?i5.xyz:R<1.5?i4.xyz:R<2.5?i2.xyz:R<3.5?i3.xyz:R<4.5?vec3(.5,.46,.56):R<5.5?vec3(.02,.012,.016):R<6.5?vec3(.42,.06,.09):R<7.5?vec3(1.,.6,.2):vec3(.52,.08,.10);vE=R>6.5&&R<7.5?1.:0.;
 gl_Position=(vE>.5&&i1.w<.5)?vec4(0.,0.,9.,1.):VP*vec4(p,1.);}`,
`in vec3 vC,vN,vL,vP;in float vE;void main(){vec3 N=vN/max(length(vN),1e-4);vec3 c=osv(vC,N,vP,vL);c=min(c,vec3(.85));c=mix(c,vC*1.6,vE);izl=vec4(magla(c,vP),1.);}`],
stvar:[DK+`out vec3 w,n;out vec4 c;void main(){vec4 q=M*vec4(uPB+POS*uPS,1.);w=q.xyz;n=mat3(M)*NRM;c=COL;gl_Position=VP*q;}`,
`in vec3 w,n;in vec4 c;uniform vec3 uS;uniform float uJac;void main(){if(w.y<uZ)discard;vec3 a=c.rgb*c.rgb;vec3 N=normalize(n);vec3 o=osv(a,N,w,uS);
#ifdef STAKLO
 float f=pow(1.-abs(dot(N,normalize(uK-w))),2.);izl=vec4(vec3(.55,.6,.75)*(.12+f*.6),0.);return;
#endif
 vec3 V=normalize(uK-w),R=reflect(-V,N);float sp=pow(zas(R.y*.8+.1),24.)*.25;o+=sp*uS*(1.-c.a);{vec3 e=a*(.9+3.2*uJac);float m=max(e.r,max(e.g,e.b));e*=(uJac>1.01||(c.a>.9&&a.b<.6)?1.:min(1.,1.15/max(m,.01))*.75+.25*step(m,1.15));o=mix(o,e,c.a);};izl=vec4(magla(o,w),1.);}`],
kost:[DK+`uniform vec4 uB[177];out vec3 w,n,po;out vec2 u,q1,q2;void main(){vec3 p=uPB+POS*uPS;po=p;vec4 h=vec4(p,1.);vec3 a=vec3(0.),b=vec3(0.);
#ifdef STAT
 a=p;b=NRM;
#else
 for(int j=0;j<4;j++){float g=WGT[j];if(g<.004)continue;int i=int(JNT[j]+.5)*3;a+=g*vec3(dot(uB[i],h),dot(uB[i+1],h),dot(uB[i+2],h));b+=g*vec3(dot(uB[i].xyz,NRM),dot(uB[i+1].xyz,NRM),dot(uB[i+2].xyz,NRM));}
#endif
 vec4 q=M*vec4(a,1.);w=q.xyz;n=mat3(M)*b;u=UV*uUV.xy+uUV.zw;q1=UV1;q2=UV2;gl_Position=VP*q;}`,
`in vec3 w,n,po;in vec2 u,q1,q2;uniform sampler2D tx;uniform vec3 uS;uniform float uD[26];uniform vec4 uKos;
vec3 h3(int i){return vec3(uD[i],uD[i+1],uD[i+2]);}
void main(){vec3 N=normalize(n),c;vec3 em=vec3(0.);
#ifdef LIK
 vec2 P=u,Q=q1,R=q2;int s=int(Q.x*32.);vec2 p=vec2(P.x-.5,P.y);vec3 Skin=h3(0),Hair=h3(3),Top=h3(6),Det=h3(9),Pants=h3(12),Eyes=h3(20),Cap=h3(23);c=Top;float nz=fract(sin(dot(floor(P*vec2(900.,700.)),vec2(12.98,78.23)))*43758.5);
 if(s==0){c=Skin;float ck=zas(1.-length((p-vec2(sign(p.x)*.046,1.725))*vec2(1.,1.25))/.03);c=mix(c,c*vec3(1.12,.74,.70),ck*.5*step(1.6,p.y));c=mix(c,c*vec3(.86,.40,.42)+vec3(.03,0.,.005),Q.y*.8);c=mix(c,Hair*.6+c*.16,zas(R.y)*uD[19]*.75);}
 else if(s==1){int k=int(uD[18]+.5);vec2 g=p*100.;float v=0.;if(k==1)v=step(.62,fract(g.y/8.5));if(k==2)v=step(g.y,121.);if(k==3){vec2 y=g*.17;v=step(.35,sin(y.x*1.7+sin(y.y*2.1)*1.3)+sin(y.y*1.9+sin(y.x*1.3)*1.7)+.6*sin(y.x*4.1+y.y*3.3));}if(k==4){v=(step(.5,fract(g.x/9.))+step(.5,fract(g.y/9.)))*.5;}c=mix(Top,k==3?mix(Top,Det,.45):Det,v);c*=.94+.10*nz;}
 else if(s==2)c=Det*(.95+.07*nz);else if(s==3)c=Pants*(.92+.14*nz);else if(s==4)c=h3(15);else if(s==5)c=vec3(.74,.74,.76);else if(s==6)c=vec3(.42,.42,.46);else if(s==7)c=vec3(.70,.62,.50)*(.9+.15*nz);
 else if(s==8){vec2 e=(P-.5)*2.;float r=length(e),f=.75+.35*sin(atan(e.y,e.x)*22.)*.3+.55*zas((r-.2)/.35);c=r<.25?vec3(.008,.008,.01):r<.57?Eyes*f*(r>.50?.35:1.):vec3(.80,.80,.82)*(1.-.25*zas(r-.6));if(length(e-vec2(.17,.20))<.085||length(e-vec2(-.16,-.17))<.04)em=vec3(.7);c*=1.-.35*zas((e.y-.12)*2.2);}
 else if(s==9)c=vec3(.012,.010,.014);else if(s==10)c=Hair*.55+.003;else if(s==11)c=Hair*(.82+.24*sin(P.x*520.+sin(P.y*60.)*2.)*sin(P.x*830.+1.7));
 else if(s==16)c=Cap*(.94+.10*nz);else if(s==17)c=dot(Cap,vec3(.3,.6,.1))>.35?vec3(.05,.05,.07):vec3(.78,.74,.66);else if(s==18)c=vec3(.82,.82,.85);else if(s==19)c=vec3(.022,.022,.028);
 else if(s==21)c=mix(Cap,vec3(.80,.62,.18),step(.5,fract((p.y*2.6+p.x*1.2)*7.)));else if(s==22)c=vec3(.010,.010,.018);else if(s==23)c=vec3(.75,.10,.38);
 c=zas(c)*(s==8?1.:mix(.42,1.,zas(R.x)));vec3 V_=normalize(uK-w);if(s==11||s==22)em+=uS*pow(zas(dot(reflect(-V_,N),normalize(vec3(.3,.9,.2)))),s==22?20.:9.)*(s==22?.5:.10);
#elif defined(SANKE)
 int s=int(q1.x*32.);c=vec3(.8,.7,.4);if(s==0)c=vec3(.42,.012,.02);if(s==1){c=vec3(.95,.62,.16);em=vec3(.10,.06,.015);}if(s==3)c=vec3(.72,.72,.76);if(s==4)c=vec3(.17,.085,.035);if(s==5)c=vec3(.05,.026,.014);if(s==6)c=vec3(.36,.25,.14);if(s==7){c=vec3(.8,.03,.02);em=vec3(1.,.05,.02)*(3.+1.5*sin(uT*5.));}if(s==9)c=vec3(.20,.015,.03);if(s==10)c=vec3(.02,.28,.07);if(s==11)c=vec3(.03,.09,.42);if(s==12)c=vec3(.008);if(s==2)em=vec3(1.,.62,.2)*4.;
#elif defined(LUK)
 int s=int(q1.x*32.);vec3 B=h3(0);float h=fract(sin(dot(floor(u*13.),vec2(12.98,78.2)))*43758.5);float D=length(uK-w),bl=1./(1.+D*.012);if(w.y<uZ)discard;if(s==0)c=vec3(.012,.010,.02);else if(s==1)c=(B*1.9+.12)*(.93+.07*sin(uT*3.));else if(s==3)c=vec3(.9,.95,1.2)*(.9+1.6*pow(.5+.5*sin(uT*1.7-u.y*9.+h),3.));else{float k=floor(h*4.);c=k<1.?vec3(1.,.12,.08):k<2.?vec3(1.,.6,.12):k<3.?vec3(.1,.8,.25):vec3(.15,.35,1.);c*=1.+2.4*step(.35,fract(uT*.45+h*7.))*mix(.35,1.,bl);}izl=vec4(magla(c,w),1.);return;
#else
 c=texture(tx,u).rgb;
 if(uKos.w>0.){vec3 pp=vec3(po.x,po.z,po.y)*100./uKos.w;float ax=abs(pp.x),l=dot(c,vec3(.3,.59,.11)),d=.55+.9*zas(l*1.6);vec3 Rr=uKos.rgb*d,Wh=vec3(.74,.74,.78)*(.75+.35*zas(l*2.)),K=vec3(.012,.011,.012);float vr=157.-max(0.,ax-9.)*.10;vec3 C=c;
  c=(pp.z>vr+4.&&ax<16.)?C:(ax>55.5&&pp.z<121.)?C:pp.z<14.?K:pp.z<34.?K*1.6:(pp.z<39.&&ax<30.)?Wh:(pp.z>vr-3.&&ax<16.)?Wh:(ax>50.&&pp.z<126.&&pp.z>95.)?Wh:(ax<21.&&pp.z>102.&&pp.z<108.)?((ax<4.5&&pp.y>0.&&(ax>2.6||abs(pp.z-105.)>1.6))?vec3(.85,.55,.12):K):(pp.z>76.&&pp.z<83.&&ax<30.)?Wh:(ax<3.2&&pp.y>0.&&pp.z>83.)?Wh:Rr;}
#endif
 vec3 o=osv(c,N,w,uS)+em;izl=vec4(magla(o,w),1.);}`],
sjaj:[DK+`out vec3 w,lp,n;out vec4 c;void main(){lp=uPB+POS*uPS;vec4 q=M*vec4(lp,1.);w=q.xyz;c=COL;n=mat3(M)*NRM;gl_Position=VP*q;}`,
`in vec3 w,lp,n;in vec4 c;uniform vec4 uBo;uniform int uV;void main(){if(w.y<uZ)discard;vec3 L=vec3(lp.x,lp.z,lp.y)*100.,o;float a=0.;
 if(uV==0){o=uBo.rgb*(1.1+.5*sin(uT*5.));a=1.;}
 else if(uV==1){vec3 k=mix(vec3(1.,.05,.08),vec3(.1,1.,.25),zas(uBo.a*4.));float s=.45+.55*sin(uT*3.+L.z*.03+L.y*.021);o=k*(.35+1.6*s*s);}
 else if(uV==2)o=vec3(1.,.8,.35)*.34*pow(zas(1.-length(L.xy)/1050.),.7);
 else if(uV==3)o=vec3(.12,.9,.45)*.32*pow(1.-zas(L.z/42000.),1.3)*1.6;
 else if(uV==4){float e=abs(dot(normalize(n),normalize(uK-w)));o=uBo.rgb*.30*pow(e,1.5)*pow(zas(1.-abs(L.z)/620.),1.2);}
 else if(uV==6){vec2 q=(L.xy-vec2(620.,-436.))/110.,g=floor(q),f=abs(fract(q)-.5);float h=fract(sin(dot(g,vec2(12.98,78.2)))*43758.5),b=floor(uT*2.),r=fract(sin(dot(g+b*.37,vec2(39.3,11.1)))*24634.6);o=(.5+.5*cos(6.283*(h*.35+uT*.05+(g.x+g.y)*.06+vec3(0.,.36,.68))))*(.10+.75*step(.55,r)*(1.-.6*fract(uT*2.)))*step(max(f.x,f.y),.47)+vec3(.02,.01,.03);a=1.;}
 else{vec2 g=floor(L.yz/22.);float h=fract(sin(dot(g,vec2(12.98,78.2)))*43758.5);vec2 f=abs(fract(L.yz/22.)-.5);float v=.5+.5*sin(g.x*.35+uT*2.+sin(g.y*.4+uT*1.3)*2.);o=(.5+.5*cos(6.283*(v*.6+vec3(0.,.33,.67)+uT*.07)))*(.25+1.3*step(.35,fract(h+uT*.6)*v+.25))*step(max(f.x,f.y),.40);a=1.;}
 izl=vec4(o*exp(-dot(uK-w,uK-w)*uMag.a*.6),a);}`],
halo:[`layout(location=0)in vec4 POS;layout(location=1)in vec3 BO;uniform float uH;out vec3 c;out float a;void main(){vec4 q=VP*vec4(POS.xyz,1.);c=BO;a=smoothstep(1500.,60.,q.w)*.6+.12;gl_PointSize=min(uH*.42,uH*3.*POS.w/max(1.,q.w)+3.);if(POS.y<uZ)q.z=2.*q.w;gl_Position=q;}`,
`in vec3 c;in float a;void main(){float r=length(gl_PointCoord-.5)*2.;float k=r<.36?mix(1.,.42,r/.36):r<1.?.42*pow(1.-(r-.36)/.64,1.8):0.;izl=vec4(c*k*k*a,0.);}`],
sneg:[`layout(location=0)in vec4 POS;uniform float uH;out float a;void main(){vec2 B=POS.zw;float T=uT;vec3 K=vec3(uK.x,uK.z,uK.y)*100.;vec3 p=vec3(POS.x,POS.y,B.x)*1600.+vec3(sin(T*.6+B.x*40.)*28.+T*22.,cos(T*.5+B.y*40.)*28.,-T*(70.+60.*B.x));vec3 q=(fract((p-K)/1600.)-.5)*1600.;float d=length(q);float z=(1.1+1.5*B.y)*zas((d-70.)/90.)*zas((800.-d)/200.);vec3 r=(K+q)/100.;vec4 g=VP*vec4(r.x,r.z,r.y,1.);a=min(1.,z);gl_PointSize=clamp(uH*z*.02/max(g.w,.1),0.,40.)*step(.01,z);gl_Position=g;}`,
`in float a;void main(){float r=length(gl_PointCoord-.5)*2.;izl=vec4(vec3(.62,.66,.85),zas(1.-r)*.85*a);}`],
vat:[`layout(location=0)in vec2 U0;layout(location=1)in vec4 U1;layout(location=8)in vec4 i0;layout(location=9)in vec4 i1;layout(location=10)in vec4 i2;out vec2 u;out vec4 o1;out vec4 o2;out float rn;
vec3 Pt(float t,vec3 d,float R,float T,float rn,float sd){if(T>4.5){float a=rn*6.28+sd,sp=.28+.3*fract(rn*7.3);vec3 v=vec3(cos(a)*sp,sin(a)*sp,1.)*R*(.75+.5*fract(rn*13.7));return v*t-vec3(0.,0.,R*.42)*t*t;}
 float k=T>1.5&&T<2.5?1.35:2.1,g=T>1.5&&T<2.5?430.:190.;if(T>.5&&T<1.5){d=normalize(vec3(d.xy,d.z*.06));float s=sin(sd),c=cos(sd);d=vec3(d.x,d.y*c-d.z*s,d.y*s+d.z*c);}else if(T>2.5){d=normalize(normalize(floor(d*1.4+.5)+vec3(.01,.02,.03))+d*.10);}
 return d*R*(.86+.28*fract(rn*9.1))*(1.-exp(-k*t))-vec3(0.,0.,g*t*t*(R/6000.));}
void main(){float Birth=i1.x,Rad=i1.y,Typ=i1.z,H=i1.w,Seed=i0.w,age=uT-Birth,uu=U0.x,side=U0.y*2.-1.,rnd=U1.w;u=vec2(uu,side);o1=vec4(i2.rgb,Typ);o2=vec4(age);rn=rnd;vec3 dir=normalize(U1.xyz);gl_Position=vec4(0.,0.,9.,1.);float L=Typ>4.5?3.4:(Typ>1.5&&Typ<2.5?5.2:3.);if(age>L)return;
 vec3 K=vec3(uK.x,uK.z,uK.y)*100.,Cam=normalize(K-i0.xyz),q;
 if(uu>1.5){if(age<0.||Typ>4.5||Typ<-.5)return;vec3 r=normalize(cross(Cam,vec3(0.,0.,1.))),up=cross(r,Cam);q=(r*side+up*((uu-2.)*2.-1.))*Rad*1.5;}
 else{vec3 p,v;float w;if(age<0.){if(rnd>.05||Typ>4.5)return;float s=zas(1.+age/1.1-uu*.22);p=vec3(sin(s*9.+Seed)*60.*(1.-s),cos(s*8.+Seed)*60.*(1.-s),-H*pow(1.-s,1.7));v=vec3(0.,0.,1.);w=55.;}
  else{float tr=Typ>1.5&&Typ<2.5?1.5:(Typ>4.5?.3:.42),ph=Typ>4.5?age-fract(rnd*3.7)*1.6:age;if(ph<0.)return;float t=max(ph-uu*tr*zas(ph*1.6),0.);p=Pt(t,dir,Rad,Typ,rnd,Seed);v=Pt(t+.03,dir,Rad,Typ,rnd,Seed)-p+vec3(0.,0.,.01);w=Rad*(Typ>2.5&&Typ<3.5?.013:.0085)*(1.-uu*.75);}q=p+normalize(cross(v,Cam)+vec3(.0001,0.,0.))*side*w;}
 q=(q+i0.xyz)/100.;if(q.z<uZ)return;gl_Position=VP*vec4(q.x,q.z,q.y,1.);}`,
`in vec2 u;in vec4 o1,o2;in float rn;void main(){float age=o2.x,sd=u.y,Typ=o1.a;vec3 col=o1.rgb;float L=Typ>4.5?3.4:(Typ>1.5&&Typ<2.5?5.2:3.);if(u.x>1.5){float q=(u.x-2.)*2.-1.,d=sd*sd+q*q;izl=vec4(mix(col,vec3(1.),.35)*exp(-d*7.)*zas(1.-d)*exp(-max(age,0.)*2.6)*1.1,0.);return;}
 float s=zas(1.-abs(sd));if(age<0.){izl=vec4(vec3(1.,.75,.4)*s*pow(1.-u.x,1.4)*6.,0.);return;}
 float ph=Typ>4.5?age-fract(rn*3.7)*1.6:age,LL=Typ>4.5?1.7:L,a=zas(1.-smoothstep(LL*.45,LL,ph))*pow(zas(1.-u.x),1.35),tw=ph>LL*.45?mix(1.,step(.45,fract(sin(floor(uT*22.)+rn*917.)*43758.5))*1.8,.75):1.;
 vec3 c=mix(vec3(1.4,1.3,1.1),col*1.25,zas(ph*4.+u.x*2.));if(Typ<.5&&fract(rn*17.3)>.7)c=vec3(1.2,1.1,.9);izl=vec4(c*a*s*tw*5.,0.);}`],
snop:[`layout(location=0)in vec3 POS;uniform mat4 M;out float h;out vec3 n,v;void main(){h=POS.y/34.;vec4 q=M*vec4(POS,1.);n=mat3(M)*vec3(POS.x,-.09*length(POS.xz),POS.z);v=uK-q.xyz;gl_Position=VP*q;}`,
`uniform vec4 uBo;in float h;in vec3 n,v;void main(){float a=pow(abs(dot(normalize(n),normalize(v))),1.6)*pow(zas(1.-h),1.5)*.20;izl=vec4(uBo.rgb*a,0.);}`]};
const PV=`#version 300 es
in vec2 POS;out vec2 u;void main(){u=POS*.5+.5;gl_Position=vec4(POS,0.,1.);}`,PF=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D a,b;uniform vec4 k;
`;
export const POST={dole0:[PV,PF+`void main(){vec2 d=k.xy;vec3 s=vec3(0.);for(int i=0;i<4;i++){vec3 c=min(texture(a,u+d*vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.)).rgb,vec3(12.));if(!(c.r+c.g+c.b<1e4))c=vec3(0.);s+=c;}s*=.25;float l=dot(s,vec3(.2126,.7152,.0722));o=vec4(s*smoothstep(.70,.95,l),1.);}`],
dole:[PV,PF+`void main(){vec2 d=k.xy;vec3 s=texture(a,u).rgb*4.;s+=texture(a,u+d).rgb+texture(a,u-d).rgb+texture(a,u+vec2(d.x,-d.y)).rgb+texture(a,u-vec2(d.x,-d.y)).rgb;o=vec4(s/8.,1.);}`],
gore:[PV,PF+`void main(){vec2 d=k.xy;vec3 s=texture(a,u+vec2(-2.*d.x,0.)).rgb+texture(a,u+vec2(2.*d.x,0.)).rgb+texture(a,u+vec2(0.,2.*d.y)).rgb+texture(a,u-vec2(0.,2.*d.y)).rgb+2.*(texture(a,u+d).rgb+texture(a,u-d).rgb+texture(a,u+vec2(d.x,-d.y)).rgb+texture(a,u-vec2(d.x,-d.y)).rgb);o=vec4(s/12.*k.z+texture(b,u).rgb,1.);}`],
kraj:[PV,PF+`uniform float uT,pijan;void main(){vec2 q=u;vec3 c;if(pijan>.01){float P=min(pijan,1.5);q=(q-.5)*(1.-.05*P)+.5;q+=vec2(sin(q.y*7.+uT*1.3),cos(q.x*6.+uT*1.1))*.013*P;vec2 g=vec2(sin(uT*.9),.4*cos(uT*.7))*.030*P;c=texture(a,q).rgb*.55+texture(a,q+g).rgb*.28+texture(a,q-g).rgb*.17;}else c=texture(a,q).rgb;
 c+=texture(b,q).rgb*k.x;if(!(c.r+c.g+c.b<1e5))c=vec3(0.);c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
 float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.10+.12*min(pijan,1.));c=mix(c,c*c*(3.-2.*c),.32);vec2 v=u-.5;c*=1.-(.42+.3*min(pijan,1.))*dot(v,v);c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2)))*43758.5)-.5)/255.;o=vec4(c,1.);}`]};
