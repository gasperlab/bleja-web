// napravljeno iz .bl skripti, ne menjati ručno (alat/prevod.js)
import*as B from'./osnove.js?v=my7htpqp';import{F,UE,V0,R0,C0}from'./ue.js?v=my7htpqp';
export class Igrac extends B.IgracB{constructor(...a){super(...a);this.G=null;this.Locked=false;this.NoLook=false;this.PhoneUp=false;this.Tray=false;this.FallT=0;this.FallR=0;this.Stiff=0;this.Sens=1.0;this.Duck=false;this.DuckA=0.0;this.SlowT=0.0;this.Bezi=false;this.Run=false;this.Zum=0.0;this.Sedi=false;this.DuckK=false;this.CeoLik=false;this.DuckH=false;this.DuckOn=false;this.DuckP=false;this.posle&&this.posle()}
UpdateMove(p_DT){let l_dk_=false,l_v=0;let [b_pc,b_ok]=UE.cast("PC",this.GetController());if(!b_ok){return;}
l_dk_=((b_pc.IsInputKeyDown("LeftControl")||b_pc.IsInputKeyDown("C"))||b_pc.IsInputKeyDown("Gamepad_FaceButton_Right"));if(this.DuckH){this.DuckOn=false;this.DuckK=l_dk_;}else {if(F.valid(this.G)){if((this.G.Mode===1)){if((l_dk_&&!this.DuckP)){this.DuckOn=!this.DuckOn;}
if((b_pc.WasInputKeyJustPressed("SpaceBar")||((b_pc.WasInputKeyJustPressed("LeftShift")&&(F.slen(this.G.Mg)===0))))){this.DuckOn=false;}
if((((this.Locked&&(this.G.KrF>=3)))||(this.FallT>0.0))){this.DuckOn=false;}
}
}
this.DuckK=this.DuckOn;}
this.DuckP=l_dk_;this.Duck=(this.Sedi||(((this.DuckK&&!this.Locked)&&(this.FallT<=0.0))));this.Run=(((b_pc.IsInputKeyDown("LeftShift")||b_pc.IsInputKeyDown("RightShift"))||b_pc.IsInputKeyDown("Gamepad_LeftThumbstick"))||b_pc.IsInputKeyDown("Gamepad_LeftShoulder"));this.DuckA=F.interp(this.DuckA,F.pick(1.0,0.0,this.Duck),p_DT,11.0);this.SlowT=F.max((this.SlowT-p_DT),0.0);l_v=F.pick(520.0,220.0,this.Run);if(this.Duck){l_v=170.0;}
if(this.Bezi){l_v=F.pick(480.0,560.0,this.Duck);}
if((this.SlowT>0.0)){l_v=190.0;}
this.CharacterMovement.MaxWalkSpeed=l_v;}
UpdateBody(p_DT){let l_r=0;l_r=F.normaxis((this.GetControlRotation().yaw-this.BodyYaw));this.Speed=F.len2(this.GetVelocity());this.BodyYaw=(this.BodyYaw+F.pick((l_r*F.min((p_DT*9.0),1.0)),(l_r-F.clamp(l_r,((40.0*this.DuckA)-55.0),(55.0-(40.0*this.DuckA)))),(this.Speed>30.0)));this.Mesh.K2_SetWorldLocationAndRotation(F.vadd(F.vadd(this.K2_GetActorLocation(),F.vec(0.0,0.0,(-90.0))),F.scale(F.fwd(F.rot(0.0,0.0,this.BodyYaw)),(UE.MapRangeClamped(this.Speed,220.0,520.0,(-22.0),(-30.0))-F.pick(0.0,(34.0*this.DuckA),this.CeoLik)))),F.rot(0.0,0.0,(this.BodyYaw-90.0)),false,false);let [b_an,b_oka]=UE.cast("Ab",this.Mesh.GetAnimInstance());if(b_oka){b_an.Crouch=this.DuckA;b_an.Prvo=F.pick(0.0,(1.0-this.DuckA),this.CeoLik);}
}
Glava(p_vidi){this.CeoLik=p_vidi;if(p_vidi){this.Mesh.UnHideBoneByName(F.name("Head"));}else {this.Mesh.HideBoneByName(F.name("Head"),"PBO_None");}
}
UpdateUi(){this.TrayM.SetVisibility(this.Tray,false);let [b_pc,b_ok]=UE.cast("PC",this.GetController());if(b_ok){b_pc.ResetIgnoreInputFlags();if((this.Locked||(this.FallT>0.0))){b_pc.SetIgnoreMoveInput(true);}
if(this.NoLook){b_pc.SetIgnoreLookInput(true);}
}
}
ReceiveTick(p_DeltaSeconds){this.UpdateDrunk(p_DeltaSeconds);this.UpdateMove(p_DeltaSeconds);this.UpdateBody(p_DeltaSeconds);this.UpdateMug(p_DeltaSeconds);this.UpdateUi();}
Fall(){this.FallT=2.6;}
TakeBeer(){if((((this.NearSeller&&(this.Sips<=0))&&(this.SipT<=0.0))&&!this.Locked)){if(this.G.Buy(150)){this.Sips=3;this.Msg="Živeli!";this.MsgT=2.5;}
}
}
Sip(){if((((this.Sips>0)&&(this.SipT<=0.0))&&!this.Locked)){this.SipT=1.8;this.Sips-=1;this.Alc+=0.34;this.G.Sfx("gutljaj",0.7);if((this.Sips===0)){this.Beers+=1;this.MsgT=4.0;if((this.Beers===1)){this.Msg="Leglo je kao kiša na asfalt.";}else if((this.Beers===2)){this.Msg="Kažem: DVA piva. Svima kažem dva.";}else if((this.Beers===3)){this.Msg="Što se ovaj kej ljulja?";}else if((this.Beers===4)){this.Msg="Brate, trezan sam. Časna reč.";}else {this.Msg="Volim vas sve! Gde je klub?!";}



}
}
}
UpdateDrunk(p_DT){let l_c=R0,l_t=0;this.Alc=F.clamp((this.Alc-(p_DT/45.0)),0.0,7.0);this.MsgT=F.max((this.MsgT-p_DT),0.0);this.Stiff=F.max((this.Stiff-p_DT),0.0);this.Drunk=F.interp(this.Drunk,F.clamp((0.42*((this.Alc-0.2))),0.0,1.5),p_DT,0.6);this.FallT=F.max((this.FallT-p_DT),0.0);this.FallR=F.interp(this.FallR,F.pick(78.0,0.0,(this.FallT>0.9)),p_DT,F.pick(9.0,3.2,(this.FallT>0.9)));UE.SetScalarParameterValue("/Game/Effects/MPC_Drunk.MPC_Drunk",F.name("Drunk"),this.Drunk);this.Camera.AddOrUpdateBlendable("/Game/Effects/M_Drunk.M_Drunk",F.pick(1.0,0.0,(this.Drunk>0.01)));this.Camera.SetFieldOfView(((85.0+((this.Drunk*7.0)*F.sin((F.now()*0.8))))-(61.0*this.Zum)));this.Camera.K2_SetRelativeLocation(F.vec(0.0,0.0,((78.0-(this.FallR*1.35))-(64.0*this.DuckA))),false,false);l_c=this.GetControlRotation();let [b_pc,b_ok]=UE.cast("PC",this.GetController());l_t=F.now();b_pc.SetControlRotation(F.rot(((((this.Drunk*8.0)*F.sin((l_t*1.1)))+this.FallR)+F.pick(9.0,0.0,(this.Stiff>0.0))),(l_c.pitch+(((this.Drunk*p_DT)*5.0)*F.sin((l_t*1.7)))),(l_c.yaw+(((this.Drunk*p_DT)*16.0)*F.sin((l_t*0.75))))));if(((this.Speed>40.0)&&!this.Locked)){this.AddMovementInput(this.GetActorRightVector(),((this.Drunk*0.6)*F.sin((l_t*0.95))));}
}
}
export class Npc extends B.NpcB{constructor(...a){super(...a);this.Rekao=false;this.Id="";this.Kljuc="";this.Nm="";this.Rules="";this.Shouts=[];this.ShoutSnd=[];this.BodyMesh=null;this.HatMesh=null;this.PropMesh=null;this.BuddyMesh=null;this.HeroMesh=null;this.HeroAnim=null;this.HeroEmote=null;this.EmT=0.0;this.FaceT=0.0;this.Ek=0;this.GoS=0;this.GoD=0;this.S0=0;this.D0=0;this.Wk=0;this.WaitT=0.0;this.HeroWalk=null;this.PhoneOn=false;this.PropRot=V0;this.Way=[];this.WayI=0;this.CarK=0;this.DoorI=0;this.Seat=V0;this.BrdT=0.0;this.WaitX=0.0;this.HeroSit=null;this.TurnR=700.0;this.Look=[];this.BuddyLook=[];this.PropOff=V0;this.PropYaw=0;this.BuddyOff=V0;this.BuddyYaw=0;this.HatYaw=0;this.HatZ=156.0;this.Size=1.0;this.Marker=(-1);this.HomeYaw=0;this.Home=V0;this.Turn=0;this.ShT=5.0;this.Follow=0;this.Life=0.0;this.Sway=0.0;this.Phase=0;this.Node="";this.Moving=false;this.Dist=99999.0;this.G=null;this.Bubble="";this.BubT=0;this.Party=0.0;this.Gap=230.0;this.BaseRow=0;this.BaseN=0;this.posle&&this.posle()}
SetClip(p_row,p_n){if((this.Body.GetInstanceCount()>0)){this.Body.SetCustomDataValue(0,0,p_row,false);this.Body.SetCustomDataValue(0,1,p_n,true);}
}
Build(){this.Hat.SetStaticMesh(this.HatMesh);this.Prop.SetStaticMesh(this.PropMesh);this.Hat.K2_SetRelativeLocation(F.vec(0.0,0.0,(this.HatZ*this.Size)),false,false);this.Hat.K2_SetRelativeRotation(F.rot(0.0,0.0,this.HatYaw),false,false);this.Hat.SetRelativeScale3D(F.vec(this.Size,this.Size,this.Size));this.Prop.K2_SetRelativeLocation(this.PropOff,false,false);this.Prop.K2_SetRelativeRotation(F.rot(0.0,0.0,this.PropYaw),false,false);this.Body.ClearInstances();this.Buddy.ClearInstances();if(F.valid(this.BodyMesh)){this.Body.SetStaticMesh(this.BodyMesh);this.Body.AddInstance(F.tr(F.vec(0.0,0.0,0.0),F.rot(0.0,0.0,(-90.0)),F.vec(this.Size,this.Size,this.Size)),false);{const _1=this.Look;for(let b_i=0;b_i<_1.length;b_i++){const b_v=_1[b_i];this.Body.SetCustomDataValue(0,b_i,b_v,true);}}
}
if(F.valid(this.BuddyMesh)){this.Buddy.SetStaticMesh(this.BuddyMesh);this.Buddy.AddInstance(F.tr(this.BuddyOff,F.rot(0.0,0.0,(this.BuddyYaw-90.0)),F.vec(1.0,1.0,1.0)),false);{const _2=this.BuddyLook;for(let b_i2=0;b_i2<_2.length;b_i2++){const b_v2=_2[b_i2];this.Buddy.SetCustomDataValue(0,b_i2,b_v2,true);}}
}
if(F.valid(this.HeroMesh)){this.Hero.SetSkeletalMeshAsset(this.HeroMesh);this.Hero.SetRelativeScale3D(F.vec(this.Size,this.Size,this.Size));}
}
UserConstructionScript(){this.Build();}
ReceiveBeginPlay(){this.Home=this.K2_GetActorLocation();this.HomeYaw=this.K2_GetActorRotation().yaw;this.Turn=this.HomeYaw;this.ShT=F.rnd(3.0,12.0);this.Phase=F.rnd(0.0,6.28);if((F.count(this.Look)>2)){this.BaseRow=F.g(this.Look,0,0);this.BaseN=F.g(this.Look,1,0);}
if(F.valid(this.HeroMesh)){this.Hero.PlayAnimation(this.HeroAnim,true);}
if(this.PhoneOn){this.Prop.K2_AttachToComponent(this.Hero,F.name("RightHand"),"SnapToTarget","SnapToTarget","KeepWorld",true);this.Prop.K2_SetRelativeLocation(this.PropOff,false,false);this.Prop.K2_SetRelativeRotation(F.rot(this.PropRot.x,this.PropRot.y,this.PropRot.z),false,false);}
}
Say(p_t,p_snd,p_dur){this.Bubble=p_t;this.BubT=p_dur;if(F.valid(p_snd)){this.Voice.SetSound(p_snd);this.Voice.Play(0.0);}
}
StartWalk(){this.Wk=1;if(F.valid(this.HeroMesh)){this.Hero.PlayAnimation(this.HeroWalk,true);}else {this.SetClip(2280.0,32.0);}
}
EndWalk(p_y){this.Wk=2;this.HomeYaw=p_y;this.Turn=p_y;this.TurnR=500.0;this.Home=this.K2_GetActorLocation();this.Pivot.K2_SetWorldRotation(F.rot(0.0,0.0,p_y),false,false);if(F.valid(this.HeroMesh)){this.Hero.PlayAnimation(this.HeroAnim,true);}else {this.SetClip(this.BaseRow,this.BaseN);}
}
Sedi(){this.Wk=4;this.BrdT=0.0;this.SetActorEnableCollision(false);if(F.valid(this.HeroMesh)){this.Hero.PlayAnimation(this.HeroAnim,true);}
}
Ulazi(){if(F.valid(this.HeroSit)){this.Hero.PlayAnimation(this.HeroSit,false);}
}
Skloni(){this.Wk=5;this.Nm="";F.clear(this.Shouts);this.Voice.Stop();this.SetActorHiddenInGame(true);this.SetActorEnableCollision(false);}
Step(p_l,p_y,p_DT){this.K2_SetActorLocation(p_l,false,false);this.Turn+=(F.normaxis((p_y-this.Turn))*F.min((p_DT*5.0),1.0));this.Pivot.K2_SetWorldRotation(F.rot(0.0,0.0,this.Turn),false,false);}
Gluma(){if(((((this.Wk===0)&&F.valid(this.HeroMesh))&&F.valid(this.HeroEmote))&&(this.EmT<=0.0))){this.EmT=3.3;this.Hero.PlayAnimation(this.HeroEmote,false);}
}
Emote(){if((this.Ek>0)){return;}
this.FaceT=8.0;if(((F.valid(this.HeroMesh)&&F.valid(this.HeroEmote))&&(this.EmT<=0.0))){this.EmT=3.3;this.Hero.PlayAnimation(this.HeroEmote,false);}
}
Dance(p_sec){this.Party=p_sec;if((F.rnd(0.0,1.0)>0.5)){this.SetClip(2344.0,451.0);}else {this.SetClip(2795.0,451.0);}
}
Upd(p_DT,p_pl,p_quiet){let l_d=V0,l_dir=V0,l_go=false,l_ty=0,l_k=0;l_d=F.vsub(p_pl,this.K2_GetActorLocation());this.Dist=F.len2(l_d);this.BubT=F.max((this.BubT-p_DT),0.0);this.Life+=p_DT;this.FaceT=F.max((this.FaceT-p_DT),0.0);if((this.EmT>0.0)){this.EmT-=p_DT;if((this.EmT<=0.0)){this.Hero.PlayAnimation(this.HeroAnim,true);}
}
if((this.Party>0.0)){this.Party-=p_DT;if((this.Party<=0.0)){this.SetClip(this.BaseRow,this.BaseN);}
}
if(((this.Wk===1)||(this.Wk>=4))){return;}
if((this.Follow!==0)){l_dir=F.norm2(l_d);l_go=((((this.Follow===1)&&(this.Dist>this.Gap)))||(this.Follow===2));if((this.Follow===2)){l_dir=F.scale(l_dir,(-1.0));if((this.Life>9.0)){this.K2_DestroyActor();return;}
}
if(l_go){this.K2_SetActorLocation(F.vadd(this.K2_GetActorLocation(),F.scale(l_dir,(p_DT*F.pick(F.clamp((this.Dist*0.9),300.0,900.0),260.0,(this.Follow===1))))),false,false);}
if((l_go!==this.Moving)){this.Moving=l_go;if(l_go){this.SetClip(2280.0,32.0);}else {this.SetClip(this.BaseRow,this.BaseN);}
}
this.Turn=F.yawto(F.vec(0.0,0.0,0.0),l_dir).yaw;this.Pivot.K2_SetWorldRotation(F.rot(0.0,0.0,this.Turn),false,false);return;}
if((this.Sway>0.0)){this.Phase+=(p_DT*1.7);this.K2_SetActorLocation(F.vadd(this.Home,F.scale(F.right(F.rot(0.0,0.0,this.HomeYaw)),(F.sin(this.Phase)*this.Sway))),false,false);return;}
if(((this.Dist<this.TurnR)||(this.FaceT>0.0))){l_ty=F.yawto(F.vec(0.0,0.0,0.0),F.vec(l_d.x,l_d.y,0.0)).yaw;this.Turn+=(F.normaxis((l_ty-this.Turn))*F.min((p_DT*5.0),1.0));}else {this.Turn+=(F.normaxis((this.HomeYaw-this.Turn))*F.min((p_DT*2.0),1.0));}
this.Pivot.K2_SetWorldRotation(F.rot(0.0,0.0,this.Turn),false,false);this.ShT-=p_DT;if((this.ShT<=0.0)){if(p_quiet){this.ShT=F.rnd(0.5,2.5);return;}
this.ShT=F.rnd(45.0,80.0);if((((this.Dist<900.0)&&!p_quiet)&&(F.count(this.Shouts)>0))){l_k=F.rndi(0,(F.count(this.Shouts)-1));if((l_k<F.count(this.ShoutSnd))){this.Rekao=true;if(((this.Marker>=0)&&(this.Dist<750.0))){this.Voice.SetVolumeMultiplier(0.6);this.Say(F.g(this.Shouts,l_k,""),F.g(this.ShoutSnd,l_k,null),3.4);}else {this.Bubble=F.g(this.Shouts,l_k,"");this.BubT=3.4;}
}
}
}
}
}
export class Stvar extends B.StvarB{constructor(...a){super(...a);this.Kind=(-1);this.S=0;this.D=0;this.Speed=0;this.Tired=0;this.T=0;this.Chase=false;this.Caught=false;this.Scoot=false;this.Dir=V0;this.Hop=false;this.posle&&this.posle()}
Init(p_k,p_m,p_snd,p_spd){this.Kind=p_k;this.Speed=p_spd;this.Mesh.SetStaticMesh(p_m);if(F.valid(p_snd)){this.Snd.SetSound(p_snd);this.Snd.Play(0.0);}
}
}
export class Igra extends B.IgraB{constructor(...a){super(...a);this.NT=[];this.NS=[];this.NV=[];this.NO=[];this.NId=[];this.PX=[];this.PH=[];this.SfxN=[];this.SfxS=[];this.ZName=[];this.ZS=[];this.ZGoal=[];this.PassL=[];this.MsgF=[];this.MsgT=[];this.MsgS=[];this.FeedS=[];this.ItN=[];this.ItId=[];this.ItM=[];this.ItS=[];this.ItD=[];this.ItV=[];this.MeshGolub=null;this.MeshTrotinet=null;this.EvMesh=[];this.EvHat=[];this.EvLook=[];this.Reqs=[];this.Waits=[];this.P=null;this.Pc=null;this.Sv=null;this.Money=500;this.Rep=0;this.Pop=0;this.Batt=100.0;this.Flags=[];this.Zone=(-1);this.S=0;this.D=0;this.LastI=0;this.MaxS=0;this.Wrong=0;this.Met=0;this.Spent=0;this.Falls=0;this.Clips=0;this.Dead=0;this.Sec=0;this.PassI=0;this.Mode=0;this.Prev=0;this.Real=0;this.Npcs=[];this.Near=null;this.DlgNpc=null;this.Items=[];this.Mob=[];this.EvNpc=null;this.Dlg=(-1);this.DTxt="";this.DName="";this.DT0=0;this.Sel=0;this.OL=[];this.ONx=[];this.OFx=[];this.OOk=[];this.Call=(-1);this.CallT=0;this.ToS=[];this.ToT=[];this.BanT=0;this.Ban="";this.BanSub="";this.Fade=1.0;this.FadeTo=0.0;this.FadeTxt="";this.Flash=0;this.Mg="";this.MgT=0;this.MgDur=0;this.MgWin=0;this.MgLose=0;this.MgTit="";this.MgV=0;this.MgVel=0;this.MgN=0;this.MgHit=0;this.MgSt=0;this.MgA=0;this.MgB=0;this.MgTx="";this.MgPar=0;this.NoT=[];this.NoK=[];this.NoS=[];this.MgS0=0;this.PhOn=false;this.PhApp=0;this.Inbox=[];this.Unread=0;this.MsgI=0;this.Gps=0;this.EvT=38.0;this.Ev="";this.EvD=0;this.LastEv=(-1);this.CallN=0;this.Trub=0;this.Dance=0;this.RainT=0;this.DarkT=0;this.FameT=0;this.Fin=0;this.FinT=0;this.Title="";this.VolM=0.7;this.VolV=1.0;this.Sens=1.0;this.Btn=0;this.BtnN=0;this.DrunkCd=6.0;this.Runs=0;this.Steps=0;this.TogT=0;this.StepL=false;this.CollT=0;this.Test=false;this.LowW=false;this.BtnL=[];this.Cho=null;this.ChoT=6.0;this.ChoV=0.27;this.LookT=0;this.AutoT=0;this.ChoOn=false;this.GoOn=false;this.Kup=null;this.Dzi=null;this.CarOn=false;this.CarT=0.0;this.CarEnd=false;this.LookP=V0;this.SfxG=[];this.SfxZ="";this.SfxT=0.0;this.Snez=[];this.SnV=true;this.MusL=[];this.AmbL=[];this.DalS=[];this.DalN=[];this.MusI=(-1);this.DekA=false;this.VolA=0.0;this.VolB=0.0;this.AmbI=(-1);this.AmbV=0.0;this.DalT=5.0;this.DalP=(-1);this.BarkT=6.0;this.AmbR=0.0;this.Kap=[];this.GateS=[];this.GateMsg=0.0;this.CardOn=0;this.CardT=0.0;this.StampT=0.0;this.StampK=(-1);this.GoalT="";this.GoalN="";this.GoalV=V0;this.GoalS=0;this.GoalD=0;this.GoalM=0;this.GoalOk=false;this.GoalC=0.0;this.AttN=null;this.AttT=0.0;this.AttY=0;this.AttR=false;this.HintI=0;this.HintA=0.0;this.FilmT=(-1.0);this.SkipT=0.0;this.Vat=null;this.Film=null;this.MgRdy=true;this.MgCd=0.0;this.MgC0=0.0;this.MgHlp="";this.MgKey="";this.MgSec=0;this.Ch=[];this.Obs=[];this.Cov=[];this.Kon=[];this.PotEnd=0;this.PotG=0;this.Lives=0;this.PrevS=0;this.ObD=999.0;this.ObK=0;this.SirT=0;this.Pol=false;this.StealS=(-999.0);this.MNiska=null;this.MVisoka=null;this.MSanduk=null;this.MKonus=null;this.MPetarda=null;this.PetT=(-1.0);this.Pet=[];this.Kval=2;this.Ben=(-2);this.BenT=0.0;this.BenC=false;this.UEd=false;this.BenQ=false;this.TaskZ=[];this.TaskI=[];this.TaskT=[];this.Izb=[];this.Spl=[];this.Rok=900.0;this.Kasno=false;this.RokM=0;this.MgDef="";this.MgFl=false;this.MgTry=0;this.MgFT=0.0;this.MgRes="";this.NearT=false;this.Kor=false;this.KorW=4.3;this.Mvs=[];this.ChoP=false;this.Sklon=false;this.TroT=(-1.0);this.Tro=null;this.TroJ=null;this.TroD=99.0;this.TroOk=false;this.TroLd=0.0;this.FZur=null;this.FKas=null;this.ZSoba=[];this.ZurT=(-1.0);this.ZurC=V0;this.Gosti=[];this.Med="";this.NovR=false;this.ZurS="";this.ZurN="";this.Lik=[];this.Av=null;this.Ja2=null;this.LikNov=false;this.LikP=0.0;this.BodyL=[];this.HairL=[];this.HatL=[];this.GlsL=[];this.EmoteA=null;this.IdleA=null;this.UvT=(-1.0);this.UvI=null;this.UvS=0;this.UvTx="";this.UvPod="";this.KrF=3;this.KrT=0.0;this.KrC=0.0;this.KrCam=null;this.GSt=[];this.GLat=[];this.GDn=[];this.KrHv=0.0;this.KrN=0.0;this.BubT=0.0;this.Iza_=false;this.LikT=0;this.LikR=0.0;this.LikRc=0.0;this.LikW=0.0;this.Lob=false;this.LobT=0.0;this.LobF=2.0;this.LobS=196.0;this.LobD=(-1.0);this.LobY=0.0;this.LobC=V0;this.LobP=0.0;this.HairH=[];this.BrdL=[];this.RodT="";this.TrZ=false;this.SirN=0;this.KdI=(-1);this.KdT=0.0;this.KdOk=0.0;this.KdUk=0.0;this.KdM=null;this.KdN="";this.ChK=0;this.ChPt=34.0;this.ChDr=1.0;this.ChSd=2.2;this.ChTr=0.0;this.ChSt=0.0;this.SanT=(-1.0);this.SanA=[];this.SanI=[];this.SanR=null;this.SanS0=0.0;this.SanS="";this.SanN="";this.SanK=0;this.SanCam=null;this.SanM=0.0;this.SanE=0.0;this.posle&&this.posle()}
Jac(p_i){if((p_i<F.count(this.SfxG))){return F.g(this.SfxG,p_i,0);}
return 0.4;}
Sfx(p_n,p_v){let l_i=0;l_i=F.find(this.SfxN,p_n);if((l_i<0)){return;}
if((F.seq(p_n,this.SfxZ)&&(this.Real<(this.SfxT+0.09)))){return;}
this.SfxZ=p_n;this.SfxT=this.Real;UE.PlaySound2D(F.g(this.SfxS,l_i,null),((p_v*this.Jac(l_i))*F.pick(0.6,1.0,(this.Mode!==1))),1.0);}
Toast(p_t){F.push(this.ToS,this.Rod(p_t));F.push(this.ToT,4.5);if((F.count(this.ToS)>4)){F.removeat(this.ToS,0);F.removeat(this.ToT,0);}
}
HasF(p_f){return F.contains(this.Flags,p_f);}
SetF(p_f){if(!F.contains(this.Flags,p_f)){F.push(this.Flags,p_f);}
}
AddMoney(p_n){this.Money=F.maxi((this.Money+p_n),0);if((p_n<0)){this.Spent+=F.absi(p_n);}
this.Toast(F.picks("+","",(p_n>0))+F.str(p_n)+" RSD");this.Sfx("novac",0.6);}
Buy(p_n){if((this.Money>=p_n)){this.AddMoney((0-p_n));return true;}
this.Toast("Nemaš "+F.str(p_n)+" RSD");this.Sfx("los",0.6);return false;}
At(p_s,p_d){let l_x=0,l_i=0,l_t=0,l_h=0;l_x=F.clamp((((p_s+14.0))/4.0),0.0,F.f((F.count(this.PX)-2)));l_i=F.trunc(l_x);l_t=(l_x-F.f(l_i));l_h=F.g(this.PH,l_i,0);return F.vadd(F.vlerp(F.g(this.PX,l_i,V0),F.g(this.PX,(l_i+1),V0),l_t),F.vec(((F.cos(l_h)*p_d)*100.0),((F.sin(l_h)*p_d)*100.0),0.0));}
YawAt(p_s){let l_i=0;l_i=F.clampi(F.trunc((((p_s+14.0))/4.0)),0,(F.count(this.PX)-2));return F.yawto(F.g(this.PX,l_i,V0),F.g(this.PX,(l_i+1),V0)).yaw;}
SOf(p_l,p_hint){let l_b=0,l_bi=0,l_a=0,l_e=0,l_q=0,l_j=0,l_dr=V0;l_b=99999999.0;l_bi=0;l_a=0;l_e=(F.count(this.PX)-1);if((p_hint>=0)){l_a=F.maxi((p_hint-8),0);l_e=F.mini((p_hint+8),(F.count(this.PX)-1));}
for(let b_i=l_a,_1=(l_e+1);b_i<_1;b_i++){l_q=F.len2(F.vsub(p_l,F.g(this.PX,b_i,V0)));if((l_q<l_b)){l_b=l_q;l_bi=b_i;}
}
l_j=F.mini(l_bi,(F.count(this.PX)-2));l_dr=F.norm2(F.vsub(F.g(this.PX,(l_j+1),V0),F.g(this.PX,l_j,V0)));return (((F.f(l_bi)*4.0)-14.0)+(F.dot(F.vsub(p_l,F.g(this.PX,l_bi,V0)),l_dr)/100.0));}
Locate(){let l_l=V0,l_s=0,l_h=0,l_o=V0;l_l=this.P.K2_GetActorLocation();l_s=this.SOf(l_l,this.LastI);this.LastI=F.clampi(F.round((((l_s+14.0))/4.0)),0,(F.count(this.PX)-1));l_h=F.g(this.PH,this.LastI,0);l_o=F.vsub(l_l,F.g(this.PX,this.LastI,V0));this.D=((((l_o.x*F.cos(l_h))+(l_o.y*F.sin(l_h))))/100.0);if((F.len2(l_o)>3000.0)){this.S=this.SOf(l_l,(-1));this.LastI=F.clampi(F.round((((this.S+14.0))/4.0)),0,(F.count(this.PX)-1));}else {if(((l_s<this.S)&&(l_s>(this.S-5.0)))){this.Wrong+=(this.S-l_s);}
this.S=l_s;}
this.MaxS=F.max(this.MaxS,this.S);}
Post(p_t){F.insert(this.FeedS,p_t+"~"+F.str(F.rndi(40,9000)),0);this.Unread+=1;}
Msg(p_who,p_t){F.insert(this.Inbox,p_who+"~"+p_t,0);this.Unread+=1;if((this.Batt>0.0)){this.Sfx("poruka",0.55);if(!this.PhOn){this.Toast(p_who+": "+p_t);}
}
}
VoNode(p_i){this.Vo.Stop();if(((p_i>=0)&&(p_i<F.count(this.NV)))){if(F.valid(F.g(this.NV,p_i,null))){this.Vo.SetSound(F.g(this.NV,p_i,null));this.Vo.Play(0.0);}
}
}
NodeI(p_id){return F.find(this.NId,p_id);}
Ann(p_n){this.VoNode(this.NodeI("A_"+p_n));}
ChoShow(p_on){this.ChoOn=p_on;if(!F.valid(this.Cho)){return;}
this.Cho.SetActorHiddenInGame(!p_on);this.Cho.SetActorTickEnabled(p_on);this.Cho.SetActorEnableCollision(p_on);if(p_on){this.Cho.T=0.0;this.Cho.Music.Play(0.0);}else {this.Cho.Music.Stop();}
}
StartGo(){this.GoOn=true;{const _2=this.Npcs;for(let _2i=0;_2i<_2.length;_2i++){const b_n=_2[_2i];if(F.valid(b_n)){if((b_n.Ek===3)){let b_cl=b_n.K2_GetActorLocation();if(F.valid(this.Cho)){this.Cho.K2_SetActorLocation(F.vec(b_cl.x,b_cl.y,100.0),false,true);}
b_n.SetActorHiddenInGame(true);b_n.SetActorEnableCollision(false);b_n.Ek=0;b_n.Nm="";F.clear(b_n.Shouts);}
if((b_n.Ek===1)){b_n.WaitT=b_n.WaitX;b_n.Wk=3;}
if((b_n.Ek===2)){b_n.WaitT=F.rnd(1.5,5.0);b_n.Wk=3;}
}
}}
this.ChoShow(true);}
SnapGo(){{const _3=this.Npcs;for(let _3i=0;_3i<_3.length;_3i++){const b_n=_3[_3i];if(F.valid(b_n)){if((b_n.Ek>0)){b_n.Skloni();b_n.Ek=0;}
}
}}
if(F.valid(this.Kup)){this.Kup.Nestani();}
if(F.valid(this.Dzi)){this.Dzi.Nestani();}
this.ChoShow(true);}
CarOf(p_k){if((p_k===0)){return this.Kup;}
return this.Dzi;}
TickUlaz(p_n,p_DT){let l_c=null,l_t0=0,l_t=0,l_ol=V0,l_cy=0,l_cl=V0,l_se=V0,l_rr=V0,l_ff=V0,l_goal=V0,l_k=0,l_jos=false;l_c=this.CarOf(p_n.CarK);if(!F.valid(l_c)){p_n.Skloni();return;}
l_t0=p_n.BrdT;p_n.BrdT=(l_t0+p_DT);l_t=(l_t0+p_DT);l_ol=p_n.K2_GetActorLocation();l_cy=l_c.Yw;l_cl=l_c.K2_GetActorLocation();l_se=p_n.Seat;l_rr=F.right(F.rot(0.0,0.0,l_cy));l_ff=F.right(F.rot(0.0,0.0,(l_cy-90.0)));l_goal=F.vadd(F.vadd(l_cl,F.scale(l_ff,l_se.x)),F.scale(l_rr,l_se.y));if((l_t0<=0.0)){l_c.Vrata(p_n.DoorI,1.0);this.SfxAt("vrata",l_cl,0.8);}
if((l_t<0.75)){p_n.Step(l_ol,F.yawto(F.vec(l_ol.x,l_ol.y,0.0),F.vec(l_goal.x,l_goal.y,0.0)).yaw,p_DT);return;}
if((l_t0<0.75)){p_n.Ulazi();}
l_k=F.min((p_DT*3.4),1.0);p_n.Step(F.vec((l_ol.x+(((l_goal.x-l_ol.x))*l_k)),(l_ol.y+(((l_goal.y-l_ol.y))*l_k)),(l_ol.z+(((l_se.z-l_ol.z))*l_k))),l_cy,(p_DT*1.6));if((l_t>2.0)){p_n.Skloni();l_jos=false;{const _4=this.Npcs;for(let _4i=0;_4i<_4.length;_4i++){const b_m=_4[_4i];if(F.valid(b_m)){if(((((b_m.Ek===1)&&(b_m.Wk!==5))&&(b_m.CarK===p_n.CarK))&&(b_m.DoorI===p_n.DoorI))){l_jos=true;}
}
}}
if(!l_jos){l_c.Vrata(p_n.DoorI,0.0);this.SfxAt("vrata",l_cl,1.0);}
}
}
SfxAt(p_n,p_l,p_v){let l_i=0;l_i=F.find(this.SfxN,p_n);if((l_i>=0)){UE.PlaySoundAtLocation(F.g(this.SfxS,l_i,null),p_l,F.rot(0.0,0.0,0.0),(p_v*F.min((this.Jac(l_i)*1.6),1.0)),1.0,0.0,"/Game/Audio/Attenuation/ATT_Daleko.ATT_Daleko");}
}
TickHod(p_n,p_DT){let l_w=[],l_i=0,l_q=V0,l_tg=V0,l_ol=V0,l_dv=V0,l_ln=0,l_st=0,l_dr=V0;l_w=(p_n.Way).slice();l_i=p_n.WayI;if((l_i>=F.count(l_w))){p_n.Sedi();return;}
l_q=F.g(l_w,l_i,V0);l_tg=this.At(l_q.x,l_q.y);l_ol=p_n.K2_GetActorLocation();l_dv=F.vec((l_tg.x-l_ol.x),(l_tg.y-l_ol.y),0.0);l_ln=F.len2(l_dv);l_st=(p_DT*150.0);if((l_ln<=(l_st+4.0))){p_n.WayI=(l_i+1);return;}
l_dr=F.scale(l_dv,(l_st/l_ln));p_n.Step(F.vec((l_ol.x+l_dr.x),(l_ol.y+l_dr.y),l_ol.z),F.yawto(F.vec(0.0,0.0,0.0),l_dv).yaw,p_DT);}
TickGo(p_DT){let l_left=0,l_crew=0,l_gs=0,l_rem=0,l_sg=0,l_ns=0,l_tgt=0,l_nd=0,l_ol=V0,l_nl=V0;if(!this.GoOn){return;}
l_left=0;l_crew=0;{const _5=this.Npcs;for(let _5i=0;_5i<_5.length;_5i++){const b_n=_5[_5i];if(F.valid(b_n)){if((b_n.Ek>0)){if(((b_n.Ek===1)&&(b_n.Wk!==5))){l_crew+=1;}
if((b_n.Wk===3)){l_left+=1;b_n.WaitT=(b_n.WaitT-p_DT);if((b_n.WaitT<=0.0)){b_n.StartWalk();}
}else if((b_n.Wk===4)){l_left+=1;this.TickUlaz(b_n,p_DT);}else if(((b_n.Wk===1)&&(b_n.Ek===1))){l_left+=1;this.TickHod(b_n,p_DT);}else if((b_n.Wk===1)){l_left+=1;l_gs=b_n.GoS;l_rem=(l_gs-b_n.S0);l_sg=F.pick(1.0,(-1.0),(l_rem>=0.0));l_ns=(b_n.S0+(l_sg*F.min((p_DT*1.35),F.abs(l_rem))));l_tgt=b_n.GoD;l_nd=(b_n.D0+F.clamp((l_tgt-b_n.D0),(0.0-(p_DT*0.75)),(p_DT*0.75)));l_ol=b_n.K2_GetActorLocation();l_nl=this.At(l_ns,l_nd);b_n.S0=l_ns;b_n.D0=l_nd;b_n.Step(F.vec(l_nl.x,l_nl.y,l_ol.z),F.yawto(F.vec(l_ol.x,l_ol.y,0.0),F.vec(l_nl.x,l_nl.y,0.0)).yaw,p_DT);if(((F.abs(l_rem)<0.05)&&(F.abs((l_tgt-l_nd))<0.05))){if((F.len2(F.vsub(l_nl,this.P.K2_GetActorLocation()))<3000.0)){b_n.GoS=(l_gs+(l_sg*20.0));}else {b_n.Skloni();}
}
}



}
}
}}
if((((l_crew===0)&&!this.CarOn)&&!this.CarEnd)){if((this.Kup.Zatvoreno()&&this.Dzi.Zatvoreno())){this.CarOn=true;this.CarT=0.0;}
}
if(((l_left===0)&&((this.CarOn||this.CarEnd)))){this.GoOn=false;}
}
TickAuto(p_c,p_DT){let l_v=0,l_cl=V0,l_pl=V0,l_cy=0,l_fx=0,l_fy=0,l_ds=0,l_nl=V0,l_ny=0;if(!F.valid(p_c)){return;}
if(!p_c.Go){return;}
l_v=p_c.Vel;l_cl=p_c.K2_GetActorLocation();l_pl=F.vsub(this.P.K2_GetActorLocation(),l_cl);l_cy=p_c.Yw;l_fx=F.dot(l_pl,F.right(F.rot(0.0,0.0,(l_cy-90.0))));l_fy=F.dot(l_pl,F.right(F.rot(0.0,0.0,l_cy)));p_c.HonkT=(p_c.HonkT-p_DT);if((((l_fx>0.0)&&(l_fx<(420.0+(l_v*0.9))))&&(F.abs(l_fy)<190.0))){l_v=F.max((l_v-(p_DT*1600.0)),0.0);if((p_c.HonkT<=0.0)){p_c.HonkT=2.6;this.SfxAt("svirne",l_cl,0.8);}
}else if((((p_c.Kind===1)&&this.Kup.Go)&&((this.Kup.Sp-p_c.Sp)<(7.2+((l_v*l_v)/200000.0))))){l_v=F.max((l_v-(p_DT*1300.0)),0.0);}else {l_v=F.min((l_v+(p_DT*330.0)),1500.0);}

p_c.Vel=l_v;l_ds=(l_v*p_DT);p_c.Sp=(p_c.Sp+(l_ds/100.0));p_c.Dp=(p_c.Dp+F.clamp((2.6-p_c.Dp),(0.0-(l_ds*0.0006)),(l_ds*0.0006)));l_nl=this.At(p_c.Sp,p_c.Dp);l_ny=(l_cy+(F.normaxis((this.YawAt((p_c.Sp+3.0))-l_cy))*F.min((p_DT*2.5),1.0)));p_c.Yw=l_ny;p_c.Pomeri(F.vec(l_nl.x,l_nl.y,l_cl.z),l_ny,l_ds);if(((p_c.Sp>238.0)&&(F.len2(F.vsub(l_nl,this.P.K2_GetActorLocation()))>5000.0))){p_c.Nestani();}
if((p_c.Sp>300.0)){p_c.Nestani();}
}
TickCars(p_DT){let l_t0=0;if(!this.CarOn){return;}
l_t0=this.CarT;this.CarT+=p_DT;if(((l_t0<0.4)&&(this.CarT>=0.4))){this.Kup.Upali();this.SfxAt("gas",this.Kup.K2_GetActorLocation(),0.9);}
if(((l_t0<1.2)&&(this.CarT>=1.2))){this.Dzi.Upali();this.SfxAt("gas",this.Dzi.K2_GetActorLocation(),1.0);}
if(((l_t0<2.2)&&(this.CarT>=2.2))){this.Kup.Kreni();}
if(((l_t0<3.6)&&(this.CarT>=3.6))){this.Dzi.Kreni();this.SfxAt("gas",this.Dzi.K2_GetActorLocation(),1.0);}
this.TickAuto(this.Kup,p_DT);this.TickAuto(this.Dzi,p_DT);if((((this.CarT>6.0)&&!this.Kup.Go)&&!this.Dzi.Go)){this.CarOn=false;this.CarEnd=true;}
}
TickTrio(p_DT){let l_tl=V0,l_td=0,l_vg=V0,l_vd=V0,l_vl=0,l_pok=false;if((this.HasF("trio")||(this.Fin>0))){if(this.TrZ){this.TrZ=false;this.P.Zum=0.0;}
return;}
if(((this.S>80.0)&&(this.S<134.0))){this.EvT=F.max(this.EvT,4.0);}
l_tl=this.P.K2_GetActorLocation();l_td=F.len2(F.vsub(l_tl,this.At(109.9,(-4.7))));if((l_td<3000.0)){if((this.Trub>0.0)){this.EndTrub();}
if(F.valid(this.EvNpc)){if((this.EvNpc.Follow===1)){this.EvNpc.Follow=2;this.EvNpc.Life=0.0;}
}
}
if(((this.TrZ&&(this.Dlg<0))&&(F.slen(this.Mg)===0))){this.P.Zum=F.interp(this.P.Zum,0.0,p_DT,4.0);if((this.P.Zum<0.01)){this.P.Zum=0.0;this.TrZ=false;}
}
if((this.Dlg>=0)){if((F.starts(F.g(this.NId,this.Dlg,""),"tr")&&!F.starts(F.g(this.NId,this.Dlg,""),"tru"))){this.TrZ=true;this.P.Zum=F.interp(this.P.Zum,0.24,p_DT,2.0);}
if(((F.starts(F.g(this.NId,this.Dlg,""),"tr")&&!F.starts(F.g(this.NId,this.Dlg,""),"tru"))&&(this.S<108.6))){l_vg=this.At(106.7,(-3.0));l_vd=F.vec((l_vg.x-l_tl.x),(l_vg.y-l_tl.y),0.0);l_vl=F.len2(l_vd);if((l_vl>25.0)){this.P.K2_SetActorLocation(F.vadd(l_tl,F.scale(l_vd,(F.min((p_DT*260.0),l_vl)/l_vl))),true,false);}
}
return;}
if(((((((l_td<800.0)&&(this.CardOn===0))&&(this.AttT<=0.0))&&(this.Call<0))&&(F.slen(this.Mg)===0))&&(this.P.FallT<=0.0))){l_pok=false;{const _6=this.Npcs;for(let _6i=0;_6i<_6.length;_6i++){const b_n=_6[_6i];if((F.valid(b_n)&&!l_pok)){if(F.seq(b_n.Id,"miki")){l_pok=true;this.Talk(b_n);}
}
}}
}
}
ChoCall(p_sec){if(F.valid(this.Cho)){this.Cho.CallP=this.At(110.2,(-1.7));this.Cho.CallT=p_sec;}
}
Fx(p_code){let l_parts=[],l_l=V0;l_parts=F.split(p_code,";",true);{const _7=l_parts;for(let _7i=0;_7i<_7.length;_7i++){const b_q=_7[_7i];let [b_k,b_v,b_ok]=UE.Split(b_q,":");if(F.seq(b_k,"m")){this.AddMoney(F.toint(b_v));}
if(F.seq(b_k,"r")){this.Rep+=F.toint(b_v);if((F.toint(b_v)>1)){this.Toast("Ugled +"+b_v);}else if((F.toint(b_v)<0)){this.Toast("Ugled "+b_v);}

}
if(F.seq(b_k,"p")){this.Pop+=F.toint(b_v);this.Clips+=1;this.Toast("Popularnost +"+b_v);}
if(F.seq(b_k,"b")){this.Batt=F.min((this.Batt+F.tofloat(b_v)),100.0);this.Toast("Baterija +"+b_v+"%");}
if(F.seq(b_k,"f")){this.SetF(b_v);{const _8=this.Izb;for(let b_zi=0;b_zi<_8.length;b_zi++){const b_iz=_8[b_zi];if((((b_zi<5)&&F.seq(b_iz,b_v))&&!this.HasF("z"+F.str(b_zi)))){this.Pecat(b_zi);}
}}
if(F.seq(b_v,"narukvica")){this.Toast("Dobio si: VIP narukvica");}
if(F.seq(b_v,"dzemper")){this.Toast("Dobio si: džemper");}
if(F.seq(b_v,"lanac")){this.Toast("Dobio si: zlatni lanac");}
}
if(F.seq(b_k,"t")){this.Toast(b_v);}
if(F.seq(b_k,"s")){this.Sfx(b_v,0.8);}
if(F.seq(b_k,"z")){this.SetF("z"+b_v);this.Pecat(F.toint(b_v));}
if(F.seq(b_k,"tp")){l_l=this.At((this.S+F.tofloat(b_v)),2.0);this.P.K2_SetActorLocation(F.vec(l_l.x,l_l.y,100.0),false,true);this.Fade=1.0;this.FadeTo=0.0;}
if(F.seq(b_k,"q")){this.SpawnItem(F.find(this.ItId,b_v));}
if(F.seq(b_k,"g")){this.MgTry=0;this.StartMg(b_v);}
if(F.seq(b_k,"drink")){this.P.Alc=(this.P.Alc+F.tofloat(b_v));}
if(F.seq(b_k,"sober")){this.P.Alc=F.max((this.P.Alc-F.tofloat(b_v)),0.0);}
if(F.seq(b_k,"feed")){this.Post(F.repl(b_v,": ","~"));}
if(F.seq(b_k,"ev")){this.StartEv(b_v);}
if(F.seq(b_k,"trub")){this.Trub=F.tofloat(b_v);if((this.Trub<=0.0)){this.EndTrub();}
}
if(F.seq(b_k,"ekipa")){this.StartGo();}
if(F.seq(b_k,"karta")){this.CardOn=1;this.CardT=0.0;}
if(F.seq(b_k,"pivo")){this.P.Sips=3;}
if(F.seq(b_k,"kraj")){this.Fin=1;this.FinT=0.0;}
}}
}
Cond(p_c){if((F.slen(p_c)===0)){return true;}
let [b_k,b_v,b_ok]=UE.Split(p_c,":");if(F.seq(b_k,"m")){return (this.Money>=F.toint(b_v));}
if(F.seq(b_k,"f")){return this.HasF(b_v);}
return true;}
Tpl(p_t){return F.repl(F.repl(F.repl(F.repl(p_t,"{PASS}",F.g(this.PassL,this.PassI,"")),"{P0}",F.g(this.PassL,0,"")),"{P1}",F.g(this.PassL,1,"")),"{P2}",F.g(this.PassL,2,""));}
Open(p_i){let l_os=[],l_q=[],l_c="";if((p_i<0)){this.Close();return;}
if((this.Dlg<0)){this.Mir();}
this.Dlg=p_i;this.DTxt=this.Tpl(F.g(this.NT,p_i,""));this.DName=F.g(this.NS,p_i,"");this.DT0=0.0;this.Sel=0;F.clear(this.OL);F.clear(this.ONx);F.clear(this.OFx);F.clear(this.OOk);this.LookT=0.0;this.AutoT=0.0;{const _9=this.Npcs;for(let _9i=0;_9i<_9.length;_9i++){const b_hn=_9[_9i];if(F.valid(b_hn)){if((F.seq(b_hn.Nm,this.DName)&&(F.len2(F.vsub(b_hn.K2_GetActorLocation(),this.P.K2_GetActorLocation()))<2500.0))){b_hn.Emote();if(UE.EndsWith(F.g(this.NId,p_i,""),"P","CaseSensitive")){b_hn.FaceT=7.0;}
if(this.Zivo(F.g(this.NId,p_i,""))){b_hn.Gluma();}
if((F.starts(F.g(this.NId,p_i,""),"tr")&&!F.starts(F.g(this.NId,p_i,""),"tru"))){this.LookT=1.3;this.LookP=b_hn.K2_GetActorLocation();}
}
}
}}
this.P.Locked=true;if(F.has(F.g(this.NT,p_i,""),"{PASS}")){this.VoNode(this.NodeI(F.g(this.NId,p_i,"")+"_p"+F.str(this.PassI)));}else {this.VoNode(p_i);}
l_os=F.split(F.g(this.NO,p_i,""),"|",true);{const _10=l_os;for(let _10i=0;_10i<_10.length;_10i++){const b_o=_10[_10i];l_q=F.split(b_o,"~",false);l_c=F.g(l_q,1,"");if((!F.starts(l_c,"f:")||this.Cond(l_c))){F.push(this.OL,this.Rod(this.Tpl(F.g(l_q,0,""))));F.push(this.OOk,this.Cond(l_c));F.push(this.OFx,F.g(l_q,2,""));F.push(this.ONx,F.toint(F.g(l_q,3,"")));}
}}
}
Close(){this.Dlg=(-1);this.DTxt="";this.P.Locked=false;this.Vo.Stop();if((this.EvT<14.0)){this.EvT=14.0;}
}
OpenId(p_id,p_n){this.DlgNpc=p_n;this.Open(this.NodeI(p_id));}
Talk(p_n){let l_hit=false,l_rs=[],l_q=[],l_tn="";l_hit=false;l_rs=F.split(p_n.Rules,"|",true);{const _11=l_rs;for(let _11i=0;_11i<_11.length;_11i++){const b_r=_11[_11i];l_q=F.split(b_r,">",false);if((!l_hit&&this.Cond(F.g(l_q,0,"")))){l_hit=true;if(!this.HasF("u_"+p_n.Id)){this.SetF("u_"+p_n.Id);this.Met+=1;}
l_tn=F.g(l_q,1,"")+"T";if((this.JeCilj(p_n)&&(this.NodeI(l_tn)>=0))){this.OpenId(l_tn,p_n);}else {this.OpenId(F.g(l_q,1,""),p_n);}
this.Sfx("klik",0.5);}
}}
}
Choose(p_i){let l_n=0,l_fx="";if(((p_i<0)||(p_i>=F.count(this.OL)))){return;}
if(!F.g(this.OOk,p_i,false)){this.Sfx("los",0.6);this.Toast("Nemaš dovoljno para");return;}
this.Sfx("ok",0.35);l_n=F.g(this.ONx,p_i,0);l_fx=F.g(this.OFx,p_i,"");if((l_n===(-3))){l_n=this.NodeI(F.picks("guaOK","guaX",(this.PassI===p_i)));}
if((l_n===(-2))){this.Close();}else {this.Open(l_n);}
this.Fx(l_fx);}
SpawnItem(p_k){if((p_k<0)){return;}
this.SetF("q_"+F.g(this.ItId,p_k,""));let b_a=UE.spawn("/Game/Blueprints/World/BP_Item.BP_Item_C",F.tr(this.At(F.g(this.ItS,p_k,0),F.g(this.ItD,p_k,0)),F.rot(0.0,0.0,0.0),F.vec(1.0,1.0,1.0)));b_a.S=F.g(this.ItS,p_k,0);b_a.D=F.g(this.ItD,p_k,0);b_a.Init(p_k,F.g(this.ItM,p_k,null),F.g(this.SfxS,F.maxi(F.find(this.SfxN,F.picks("zvucnik",F.picks("harmonika_zvono",F.picks("lavez","fijuk",(p_k===0)),(p_k===3)),(p_k===2))),0),null),F.g(this.ItV,p_k,0));F.push(this.Items,b_a);this.Toast("Traži: "+F.g(this.ItN,p_k,""));}
Pick(p_a){let l_k=0;l_k=p_a.Kind;p_a.Caught=true;this.Sfx("zadatak",0.7);if(((l_k>=0)&&(l_k<F.count(this.ItId)))){this.SetF("ima_"+F.g(this.ItId,l_k,""));this.Toast("Imaš: "+F.g(this.ItN,l_k,"")+". Vrati se!");}
}
Hurt(p_why){if((this.P.FallT>0.0)){return;}
this.P.Fall();this.Falls+=1;this.Sfx("udarac",0.9);this.Sfx("smeh",0.5);this.Toast(p_why);if((F.rnd(0.0,1.0)<0.5)){this.Post("Beograd noću~"+"Snimak: čovek pao kao kruška. Pogledajte pre brisanja!");this.Clips+=1;this.Pop+=2;}
}
StartMg(p_v){let l_a=[],l_t=0,l_b=0;l_a=F.split(p_v,",",false);this.MgDef=p_v;this.MgFl=false;this.MgRdy=false;this.Mir();this.Smetnje(false);this.PhOn=false;this.Mg=F.g(l_a,0,"");this.MgT=0.0;this.MgV=0.0;this.MgVel=0.0;this.MgHit=0;this.MgSt=0;this.MgTx="";this.MgS0=this.S;this.CollT=0.0;this.MgPar=F.tofloat(F.g(l_a,1,""));this.MgA=F.tofloat(F.g(l_a,2,""));this.MgWin=F.toint(F.g(l_a,3,""));this.MgLose=F.toint(F.g(l_a,4,""));this.MgTit=F.g(l_a,5,"");this.MgN=F.trunc(this.MgPar);if(F.seq(this.Mg,"guzva")){this.MgA+=F.f(F.mini(((this.MgTry/2)|0),2));}
this.MgB=0.0;this.MgDur=this.MgPar;this.MgRdy=false;this.MgCd=0.0;this.MgC0=0.0;this.SetHelp();F.clear(this.NoT);F.clear(this.NoK);F.clear(this.NoS);this.P.Locked=true;this.P.Tray=F.seq(this.Mg,"balans");if(F.seq(this.Mg,"ritam")){l_t=3.0;this.MgA=(this.MgA*0.72);l_b=(60.0/this.MgA);for(let b_i=0,_12=this.MgN;b_i<_12;b_i++){F.push(this.NoT,l_t);F.push(this.NoK,F.rndi(0,3));F.push(this.NoS,0);l_t+=(l_b*F.pick(0.5,1.0,(F.rnd(0.0,1.0)<0.22)));}
this.MgDur=(l_t+0.6);}
if((F.seq(this.Mg,"refleks")||F.seq(this.Mg,"stop"))){this.MgB=F.rnd(1.3,3.4);this.MgDur=999.0;}
if(F.seq(this.Mg,"mash")){this.MgDur=this.MgA;}
if(F.seq(this.Mg,"slikaj")){this.MgSt=F.rndi(0,4);this.MgDur=75.0;}
if(F.seq(this.Mg,"guzva")){this.SpawnMob(16);this.MgDur=80.0;}
this.Sfx("skrec",0.4);if(((this.MgTry===0)&&((F.starts(this.Mg,"potera")||F.seq(this.Mg,"bezi"))))){this.GoUvod();}
}
SpawnMob(p_n){for(let b_i=0,_13=p_n;b_i<_13;b_i++){let b_m=UE.spawn("/Game/Blueprints/Characters/BP_NPC.BP_NPC_C",F.tr(this.At(((this.S+5.0)+(F.f(b_i)*1.35)),(((F.f((b_i%3))*2.1)-2.1)+F.rnd((-0.4),0.4))),F.rot(0.0,0.0,(this.YawAt(this.S)+180.0)),F.vec(1.0,1.0,1.0)));this.DressEv(b_m,(b_i%F.count(this.EvMesh)),true);b_m.Sway=F.rnd(130.0,230.0);b_m.Dance(90.0);F.push(this.Mob,b_m);b_m.Block.SetCollisionEnabled("NoCollision");}
}
DressEv(p_m,p_k,p_rndc){let l_l=[];p_m.BodyMesh=F.g(this.EvMesh,(p_k%F.count(this.EvMesh)),null);p_m.Look=(this.EvLook).slice();if(p_rndc){l_l=(this.EvLook).slice();for(let b_i=5,_14=14;b_i<_14;b_i++){F.setat(l_l,b_i,F.rnd(0.02,0.7),false);}
F.setat(l_l,2,F.rnd(0.0,300.0),false);p_m.Look=(l_l).slice();}
p_m.Build();p_m.BaseRow=1554.0;p_m.BaseN=396.0;}
EndMg(p_win){let l_n=0;if(this.MgFl){return;}
this.P.Tray=false;if(!p_win){this.MgRes=this.Rezultat();}
this.ClearMg();{const _15=this.Mob;for(let _15i=0;_15i<_15.length;_15i++){const b_m=_15[_15i];if(F.valid(b_m)){b_m.K2_DestroyActor();}
}}
F.clear(this.Mob);{const _16=this.Items;for(let _16i=0;_16i<_16.length;_16i++){const b_g=_16[_16i];if(F.valid(b_g)){if(b_g.Chase){b_g.Caught=true;}
}
}}
if(!p_win){this.MgFl=true;this.MgRdy=false;this.MgTry+=1;this.MgFT=0.0;this.BanT=0.0;this.P.Locked=true;this.Sfx("tuzno",0.55);return;}
l_n=this.MgWin;this.Mg="";this.MgRdy=true;this.MgTry=0;this.P.Locked=false;this.Smetnje(true);this.BanT=2.2;this.Ban="USPEH!";this.BanSub="Svaka čast!";this.Sfx("aplauz",0.7);this.Open(l_n);}
KeyDir(){if(((this.Pc.WasInputKeyJustPressed("Left")||this.Pc.WasInputKeyJustPressed("A"))||this.Pc.WasInputKeyJustPressed("Gamepad_DPad_Left"))){return 0;}
if(((this.Pc.WasInputKeyJustPressed("Down")||this.Pc.WasInputKeyJustPressed("S"))||this.Pc.WasInputKeyJustPressed("Gamepad_DPad_Down"))){return 1;}
if(((this.Pc.WasInputKeyJustPressed("Up")||this.Pc.WasInputKeyJustPressed("W"))||this.Pc.WasInputKeyJustPressed("Gamepad_DPad_Up"))){return 2;}
if(((this.Pc.WasInputKeyJustPressed("Right")||this.Pc.WasInputKeyJustPressed("D"))||this.Pc.WasInputKeyJustPressed("Gamepad_DPad_Right"))){return 3;}
return (-1);}
KeyOk(){return ((this.Pc.WasInputKeyJustPressed("E")||this.Pc.WasInputKeyJustPressed("Enter"))||this.Pc.WasInputKeyJustPressed("Gamepad_FaceButton_Bottom"));}
KeyClick(){return (this.Pc.WasInputKeyJustPressed("LeftMouseButton")||this.Pc.WasInputKeyJustPressed("Gamepad_RightTrigger"));}
Tog(p_on){if((p_on&&(this.Real>this.TogT))){this.TogT=(this.Real+0.25);return true;}
return false;}
KeyBack(){return this.Tog(((this.Pc.WasInputKeyJustPressed("Escape")||this.Pc.WasInputKeyJustPressed("P"))||this.Pc.WasInputKeyJustPressed("Gamepad_Special_Right")));}
KeyPhone(){return this.Tog((this.Pc.WasInputKeyJustPressed("Tab")||this.Pc.WasInputKeyJustPressed("Gamepad_Special_Left")));}
KeyNum(){if(this.Pc.WasInputKeyJustPressed("One")){return 0;}
if(this.Pc.WasInputKeyJustPressed("Two")){return 1;}
if(this.Pc.WasInputKeyJustPressed("Three")){return 2;}
if(this.Pc.WasInputKeyJustPressed("Four")){return 3;}
return (-1);}
Hold(p_right_){if(p_right_){return ((this.Pc.IsInputKeyDown("D")||this.Pc.IsInputKeyDown("Right"))||this.Pc.IsInputKeyDown("Gamepad_DPad_Right"));}
return ((this.Pc.IsInputKeyDown("A")||this.Pc.IsInputKeyDown("Left"))||this.Pc.IsInputKeyDown("Gamepad_DPad_Left"));}
HitNote(p_k){let l_hit=false;l_hit=false;for(let b_i=0,_17=F.count(this.NoT);b_i<_17;b_i++){if((((!l_hit&&(F.g(this.NoS,b_i,0)===0))&&(F.g(this.NoK,b_i,0)===p_k))&&(F.abs((F.g(this.NoT,b_i,0)-this.MgT))<0.27))){l_hit=true;F.setat(this.NoS,b_i,1,false);this.MgHit+=1;this.MgTx=F.picks("OPA!","DOBRO!",(F.abs((F.g(this.NoT,b_i,0)-this.MgT))<0.11));this.Sfx("pogodak",0.8);}
}
if(!l_hit){this.MgTx="PROMAŠAJ";this.Sfx("klik",0.6);}
}
PhotoOk(){let l_c=V0,l_t=V0,l_r=R0,l_q=R0,l_a=0,l_u=0,l_l=0;if(!F.valid(this.DlgNpc)){return true;}
l_c=UE.GetPlayerCameraManager(0).GetCameraLocation();l_t=F.vadd(this.DlgNpc.K2_GetActorLocation(),F.vec(0.0,0.0,130.0));l_r=F.yawto(l_c,l_t);l_q=this.Pc.GetControlRotation();l_a=F.abs(F.normaxis((l_r.yaw-l_q.yaw)));l_u=F.normaxis(l_q.pitch);l_l=F.len2(F.vsub(l_t,l_c));if((this.MgSt===0)){return ((l_l<260.0)&&(l_a<20.0));}
if((this.MgSt===1)){return ((l_l>520.0)&&(l_a<18.0));}
if((this.MgSt===2)){return (((l_u>5.0)&&(l_a<26.0))&&(l_l<520.0));}
if((this.MgSt===3)){return ((l_a>12.0)&&(l_a<38.0));}
return (((l_a<11.0)&&(l_l>200.0))&&(l_l<640.0));}
TickMg(p_DT){let l_k=0,l_e=false,l_dk=0,l_l=V0;if(this.MgFl){this.TickFail(p_DT);return;}
if((this.UvT>=0.0)){this.TickUvod(p_DT);return;}
if(!this.MgRdy){this.TickPre(p_DT);return;}
this.TickKor();this.MgT+=p_DT;if(F.starts(this.Mg,"potera")){this.TickPotera(p_DT);return;}
if(F.seq(this.Mg,"krij")){this.TickKrij(p_DT);return;}
if(F.seq(this.Mg,"kadar")){this.TickKadar(p_DT);return;}
l_k=this.KeyDir();l_e=this.KeyOk();if(F.seq(this.Mg,"balans")){l_dk=F.clamp(this.P.Drunk,0.0,1.5);this.MgVel+=((((((this.MgV*((0.55+((this.MgA*0.22)*this.Lak()))))+(((F.sin((this.MgT*1.5))*0.26)*this.MgA)*this.Lak()))+((l_dk*0.6)*F.sin((this.MgT*2.6)))))*F.clamp((this.MgT*0.4),0.15,1.0))*p_DT);if(this.Hold(true)){this.MgVel+=(p_DT*2.1);}
if(this.Hold(false)){this.MgVel-=(p_DT*2.1);}
this.MgVel=(this.MgVel*((1.0-F.min((p_DT*1.3),1.0))));this.MgV+=(this.MgVel*p_DT);if((F.abs(this.MgV)>1.0)){this.Sfx("krs",0.8);this.EndMg(false);}else if((this.MgT>this.MgPar)){this.EndMg(true);}

return;}
if(F.seq(this.Mg,"ritam")){if((l_k>=0)){this.HitNote(l_k);}
for(let b_i=0,_18=F.count(this.NoT);b_i<_18;b_i++){if(((F.g(this.NoS,b_i,0)===0)&&(this.MgT>(F.g(this.NoT,b_i,0)+0.27)))){F.setat(this.NoS,b_i,2,false);this.MgTx="PROMAŠAJ";}
}
this.MgB+=p_DT;if((this.MgB>=(60.0/this.MgA))){this.MgB-=(60.0/this.MgA);this.Sfx("ritam_dum",0.5);}
if((this.MgT>this.MgDur)){this.EndMg((this.MgHit>=((((this.MgN+1))/2)|0)));}
return;}
if(F.seq(this.Mg,"refleks")){this.MgTx=F.picks("SAD!",F.picks("ČEKAJ...",this.MgTx,(this.MgSt===0)),(this.MgSt===1));if((this.MgSt===0)){if(l_e){this.MgSt=2;this.MgV=0.0;this.MgTx="PRERANO!";this.Sfx("los",0.7);this.MgN-=1;}else if((this.MgT>this.MgB)){this.MgSt=1;this.MgV=0.0;this.Sfx("bip",0.8);}

}else if((this.MgSt===1)){this.MgV+=p_DT;if(l_e){this.MgSt=2;this.MgHit+=1;this.MgTx=F.str(F.round((this.MgV*1000.0)))+" ms";this.MgV=0.0;this.Sfx("pogodak",1.0);this.MgN-=1;}else if((this.MgV>(0.85+(F.f(F.mini(this.MgTry,5))*0.05)))){this.MgSt=2;this.MgV=0.0;this.MgTx="SPORO!";this.Sfx("los",0.7);this.MgN-=1;}

}else {this.MgV+=p_DT;if((this.MgV>1.0)){if((this.MgN<=0)){this.EndMg((F.f(this.MgHit)>=(this.MgPar*0.5)));}else {this.MgSt=0;this.MgB=(this.MgT+F.rnd(1.2,3.6));this.MgTx="";}
}
}

return;}
if(F.seq(this.Mg,"stop")){if((this.MgSt===0)){this.MgV+=(p_DT*((0.24+(0.06*((this.MgPar-F.f(this.MgN)))))));if(l_e){this.MgSt=1;this.MgVel=0.0;if(((this.MgV>0.68)&&(this.MgV<0.93))){this.MgHit+=1;this.MgTx="SAVRŠENO!";this.Sfx("pogodak",1.0);}else {this.MgTx=F.picks("PRERANO!","KASNO!",(this.MgV<0.68));this.Sfx("los",0.8);}
}else if((this.MgV>1.0)){this.MgSt=1;this.MgVel=0.0;this.MgTx="TRAS!";this.Sfx("krs",0.9);}else {this.MgTx=F.picks("MOŽE...",F.picks("MOŽE, MOŽE...","MOŽE, MOŽE, MOŽE...",(this.MgV<0.5)),(this.MgV<0.25));}

}else {this.MgVel+=p_DT;if((this.MgVel>1.1)){this.MgN-=1;this.MgV=0.0;this.MgSt=0;if((this.MgN<=0)){this.EndMg((this.MgHit>=2));}
}
}
return;}
if(F.seq(this.Mg,"mash")){if(l_e){this.MgV+=(1.45/this.MgPar);this.Sfx("klik",0.5);}
this.MgV=F.max((this.MgV-(p_DT*0.04)),0.0);if((this.MgV>=1.0)){this.EndMg(true);}else if((this.MgT>this.MgA)){this.EndMg(false);}

return;}
if(F.seq(this.Mg,"cekaj")){this.MgTx=F.g(this.Waits,F.clampi(F.trunc((this.MgT/2.6)),0,(F.count(this.Waits)-1)),"");if((this.MgT>this.MgPar)){this.EndMg(true);}
return;}
if(F.seq(this.Mg,"slikaj")){this.MgTx=F.g(this.Reqs,this.MgSt,"");this.MgB=F.pick(1.0,0.0,this.PhotoOk());if(this.KeyClick()){this.Flash=1.0;this.Sfx("kamera",0.9);if(this.PhotoOk()){this.MgHit+=1;this.MgN-=1;this.Toast("Ta je dobra!");if((this.MgN<=0)){this.EndMg(true);return;}
this.MgSt=(((this.MgSt+F.rndi(1,4)))%5);}else {this.MgVel+=1.0;this.Toast("Nije dobro! Ponovo!");if((this.MgVel>4.5)){this.EndMg(false);return;}
}
}
if((this.MgT>this.MgDur)){this.EndMg(false);}
return;}
if(F.seq(this.Mg,"bezi")){if((this.MgT>this.MgPar)){this.EndMg(true);}
return;}
if(F.seq(this.Mg,"guzva")){this.CollT=F.max((this.CollT-p_DT),0.0);l_l=this.P.K2_GetActorLocation();{const _19=this.Mob;for(let _19i=0;_19i<_19.length;_19i++){const b_m=_19[_19i];if(((this.CollT<=0.0)&&(F.len2(F.vsub(b_m.K2_GetActorLocation(),l_l))<72.0))){this.CollT=0.9;this.MgHit+=1;this.Sfx("udarac",0.6);this.Toast("DODIR! "+F.str(this.MgHit)+" / "+F.str((F.trunc(this.MgA)+1)));}
}}
this.MgV=F.clamp((((this.S-this.MgS0))/this.MgPar),0.0,1.0);if((F.f(this.MgHit)>this.MgA)){this.EndMg(false);}else if((this.S>((this.MgS0+this.MgPar)+1.0))){this.EndMg(true);}else if(((this.MgT>this.MgDur)||(this.S<(this.MgS0-9.0)))){this.EndMg(false);}


}
}
TickItems(p_DT){let l_l=V0,l_stop=false,l_del=0,l_q=V0,l_dd=0,l_v=V0,l_p2=V0,l_z=0;l_l=this.P.K2_GetActorLocation();l_stop=false;l_del=(-1);{const _20=this.Items;for(let b_ix=0;b_ix<_20.length;b_ix++){const b_a=_20[b_ix];if((!l_stop&&F.valid(b_a))){b_a.T=(b_a.T+p_DT);l_q=b_a.K2_GetActorLocation();l_dd=F.len2(F.vsub(l_q,l_l));if(!b_a.Scoot){b_a.Mark.K2_AddRelativeRotation(F.rot(0.0,0.0,(p_DT*140.0)),false,false);}
if(b_a.Caught){l_stop=true;l_del=b_ix;b_a.K2_DestroyActor();}else if(b_a.Chase){l_v=F.norm2(F.vsub(l_l,l_q));b_a.K2_SetActorLocationAndRotation(F.vadd(F.vec(l_q.x,l_q.y,(F.abs(F.sin((b_a.T*9.0)))*24.0)),F.scale(l_v,((p_DT*b_a.Speed)*((0.85+(0.3*F.sin((b_a.T*1.3)))))))),F.rot(0.0,(F.sin((b_a.T*18.0))*6.0),F.yawto(F.vec(0.0,0.0,0.0),l_v).yaw),false,true);if(((l_dd<95.0)&&F.seq(this.Mg,"bezi"))){this.Hurt("Golub te je oborio!");this.EndMg(false);l_stop=true;}
}else if(b_a.Scoot){this.TickScoot(b_a,p_DT);}else if((b_a.Speed>0.0)){if((l_dd<1000.0)){b_a.Tired=(b_a.Tired+p_DT);b_a.S=F.clamp((b_a.S+((((p_DT*b_a.Speed)/100.0)*F.max((0.92-(b_a.Tired*0.055)),0.3))*this.picki2(b_a.S,this.S))),(F.g(this.ItS,b_a.Kind,0)-45.0),F.min((F.g(this.ItS,b_a.Kind,0)+62.0),(this.GateLim()-3.0)));}
b_a.D=(F.sin((b_a.T*0.9))*4.2);l_p2=this.At(b_a.S,b_a.D);l_z=F.pick((90.0+(55.0*F.sin((b_a.T*2.3)))),(F.abs(F.sin((b_a.T*11.0)))*14.0),(b_a.Kind===1));b_a.K2_SetActorLocationAndRotation(F.vec(l_p2.x,l_p2.y,l_z),F.rot(0.0,0.0,(this.YawAt(b_a.S)+F.pick(0.0,180.0,(b_a.S>=this.S)))),false,true);if((l_dd<190.0)){this.Pick(b_a);}
}else {b_a.Mesh.K2_SetRelativeRotation(F.rot(0.0,0.0,(b_a.T*40.0)),false,false);if((l_dd<170.0)){this.Pick(b_a);}
}



}
}}
if((l_del>=0)){F.removeat(this.Items,l_del);}
}
picki2(p_a,p_b){return F.pick(1.0,(-1.0),(p_a>=p_b));}
FindNear(){let l_b=0,l_q=false,l_l=V0,l_v=0,l_o=V0;this.Near=null;this.NearT=false;l_b=360.0;l_q=(((this.Dlg>=0)||(F.slen(this.Mg)>0))||(this.Mode!==1));l_l=this.P.K2_GetActorLocation();l_v=this.Pc.GetControlRotation().yaw;let b_dt=UE.GetWorldDeltaSeconds();{const _21=this.Npcs;for(let _21i=0;_21i<_21.length;_21i++){const b_n=_21[_21i];if(F.valid(b_n)){l_o=F.vsub(b_n.K2_GetActorLocation(),l_l);b_n.Dist=F.len2(l_o);if((F.len2(l_o)<1700.0)){if(this.JeCilj(b_n)){this.NearT=true;}
}
if((F.len2(l_o)<3500.0)){b_n.Upd(b_dt,l_l,(l_q||(this.BarkT>0.0)));if(b_n.Rekao){b_n.Rekao=false;this.BarkT=F.rnd(16.0,28.0);}
if((((((b_n.Dist<l_b)&&(F.slen(b_n.Nm)>0))&&(b_n.Wk!==1))&&(b_n.Wk!==3))&&(F.abs(F.normaxis((F.yawto(F.vec(0.0,0.0,0.0),F.vec(l_o.x,l_o.y,0.0)).yaw-l_v)))<65.0))){l_b=b_n.Dist;this.Near=b_n;}
}
}
}}
{const _22=this.Mob;for(let _22i=0;_22i<_22.length;_22i++){const b_m=_22[_22i];if(F.valid(b_m)){b_m.Upd(b_dt,l_l,true);}
}}
if(F.valid(this.EvNpc)){this.EvNpc.Upd(b_dt,l_l,l_q);if(F.valid(this.EvNpc)){if(((!F.valid(this.Near)&&(this.EvNpc.Dist<l_b))&&(this.EvNpc.Follow!==2))){this.Near=this.EvNpc;}
}
}
}
Busy(){return (((((((((this.Dlg>=0)||(F.slen(this.Mg)>0))||(this.Call>=0))||(this.P.FallT>0.0))||(this.Fin>0))||(this.FilmT>=0.0))||(this.AttT>0.0))||(this.TroT>=0.0))||(((this.SanT>=0.0)&&(this.SanT<90.0))));}
SpawnEv(p_k,p_id,p_nm,p_rules){let b_m=UE.spawn("/Game/Blueprints/Characters/BP_NPC.BP_NPC_C",F.tr(this.At((this.S+15.0),0.5),F.rot(0.0,0.0,(this.YawAt(this.S)+180.0)),F.vec(1.0,1.0,1.0)));b_m.Id=p_id;b_m.Nm=p_nm;b_m.Rules=p_rules;b_m.HatMesh=F.g(this.EvHat,p_k,null);if((p_k===1)){b_m.HatYaw=32.0;}
this.DressEv(b_m,(((p_k+1))%2),(p_k===2));b_m.Follow=1;this.EvNpc=b_m;}
EndTrub(){this.Trub=0.0;this.Tru.FadeOut(1.0,0.0);if(F.valid(this.EvNpc)){this.EvNpc.Follow=2;this.EvNpc.Life=0.0;}
{const _23=this.Mob;for(let _23i=0;_23i<_23.length;_23i++){const b_m=_23[_23i];if(F.valid(b_m)){b_m.K2_DestroyActor();}
}}
F.clear(this.Mob);}
StartEv(p_n){let l_k=0;this.Ev=p_n;this.EvD=25.0;if(F.seq(p_n,"sreca")){l_k=(F.rndi(1,4)*50);this.Toast("Našao si novac na zemlji!");this.AddMoney(l_k);this.Ev="";}
if(F.seq(p_n,"golub")){this.Toast("Golub te pogodio sa visine. Kažu da je to sreća.");this.Sfx("los",0.8);this.Sfx("gru",0.7);this.Flash=0.8;this.Rep-=1;this.Ev="";}
if(F.seq(p_n,"promaja")){if(this.HasF("dzemper")){this.Toast("PROMAJA! Ali tebe čuva bakin džemper. Ugled +2");this.Rep+=2;}else {this.Toast("PROMAJA! Ukočio ti se vrat. Baba je upozoravala.");this.Sfx("fijuk",0.9);this.P.Stiff=14.0;}
this.Ev="";}
if(F.seq(p_n,"struja")){this.DarkT=7.0;this.Sfx("bum",0.9);this.Ann("restrikcija");this.Ban="NESTALO STRUJE";this.BanSub="Restrikcija. Kao nekad.";this.BanT=4.0;}
if(F.seq(p_n,"kisa")){this.RainT=38.0;this.Rain.FadeIn(2.0,0.6);this.Ann("kisa");this.Toast("Pada kiša. Pločnik je klizav, ne trči!");}
if(F.seq(p_n,"zurka")){this.Dance=16.0;{const _24=this.Npcs;for(let _24i=0;_24i<_24.length;_24i++){const b_m=_24[_24i];if(F.valid(b_m)){if((b_m.Dist<6000.0)){b_m.Dance(16.0);}
}
}}
this.Ban="ULIČNA ŽURKA";this.BanSub="Opa! Ovo je naša pesma!";this.BanT=4.0;this.Ann("pesma");this.Sfx("truba",0.6);}
if(F.seq(p_n,"slava")){this.FameT=14.0;this.Pop+=6;this.Clips+=1;this.Ban="VIRALAN SI";this.BanSub="Svi te snimaju. Ne znaš zašto.";this.BanT=4.0;this.Sfx("aplauz",0.7);if(!F.valid(this.EvNpc)){this.SpawnEv(2,"fam","Čika Laza",">fam1");}
}
if(F.seq(p_n,"policija")){this.SpawnEv(0,"pol","Policajac Mirko",">pol1");this.Sfx("sirena",0.35);}
if(F.seq(p_n,"trubaci")){this.SpawnEv(1,"tru","Trubač Fejat",">tru1");this.Trub=60.0;for(let b_i=0,_25=2;b_i<_25;b_i++){let b_m2=UE.spawn("/Game/Blueprints/Characters/BP_NPC.BP_NPC_C",F.tr(this.At(((this.S+17.0)+(F.f(b_i)*2.0)),((F.f(b_i)*3.0)-1.5)),F.rot(0.0,0.0,(this.YawAt(this.S)+180.0)),F.vec(1.0,1.0,1.0)));b_m2.HatMesh=F.g(this.EvHat,1,null);b_m2.HatYaw=32.0;this.DressEv(b_m2,b_i,true);b_m2.Follow=1;b_m2.Gap=(340.0+(F.f(b_i)*110.0));F.push(this.Mob,b_m2);}
this.Tru.FadeIn(0.8,0.75);this.Ban="TRUBAČI!";this.BanSub="Neće prestati dok ne platiš.";this.BanT=4.0;this.Ann("opa");}
if(F.seq(p_n,"trotinet")){this.GoTro();this.Ev="";}
if(F.seq(p_n,"petarde")){this.GoPet();this.Ev="";}
if(F.seq(p_n,"poziv")){if((this.CallN<5)){this.Call=this.NodeI("c"+F.str(this.CallN));this.CallN+=1;this.CallT=0.0;this.Ring.Play(0.0);}
this.Ev="";}
}
TickEv(p_DT){let l_r=0;this.DarkT=F.max((this.DarkT-p_DT),0.0);this.FameT=F.max((this.FameT-p_DT),0.0);this.Dance=F.max((this.Dance-p_DT),0.0);this.Gps=F.max((this.Gps-p_DT),0.0);if((this.RainT>0.0)){this.RainT-=p_DT;if((this.RainT<=0.0)){this.Rain.FadeOut(2.0,0.0);}
if((((this.P.Speed>400.0)&&(F.rnd(0.0,1.0)<(p_DT*0.05)))&&!this.Busy())){this.Hurt("Okliznuo si se!");}
}
if((this.Trub>0.0)){this.Trub-=p_DT;if((this.Trub<=0.0)){this.EndTrub();}
}
if(F.valid(this.EvNpc)){if(((((this.EvNpc.Follow===1)&&(this.EvNpc.Dist<260.0))&&!this.Busy())&&(this.EvNpc.Life>1.0))){if(!this.HasF("e_"+this.EvNpc.Id)){this.SetF("e_"+this.EvNpc.Id);this.Talk(this.EvNpc);return;}else if((this.Trub<=0.0)){this.EvNpc.Follow=2;this.EvNpc.Life=0.0;}

}
}
if((this.Call>=0)){this.CallT+=p_DT;if((((this.CallT>5.0)&&(this.Call===this.NodeI("c0")))&&(this.Dlg<0))){this.Ring.Stop();this.DlgNpc=null;this.Open(this.Call);this.Call=(-1);}
if(((this.CallT>11.0)&&(this.Call>=0))){this.Call=(-1);this.Ring.Stop();this.Msg("Propušten poziv","Zvali smo te. Nisi se javio. Tipično.");}
}
if(((this.NearT&&F.valid(this.EvNpc))&&!this.Busy())){if((this.EvNpc.Follow===1)){this.Mir();}
}
if(((((((this.Busy()||(this.CardOn>0))||(this.S>1036.0))||(this.PetT>=0.0))||this.NearT)||F.valid(this.Near))||this.Posao())){return;}
this.EvT-=p_DT;if((this.EvT<=0.0)){this.EvT=F.pick(F.rnd(18.0,30.0),F.rnd(32.0,50.0),(this.Zone>=2));l_r=F.rndi(0,10);if(((this.Zone>=2)&&(F.rnd(0.0,1.0)<0.35))){l_r=F.picki(9,10,(F.rnd(0.0,1.0)<0.5));}
if((l_r===this.LastEv)){l_r=(((l_r+3))%11);}
this.LastEv=l_r;if((((((l_r===5)||(l_r===6))||(l_r===7)))&&F.valid(this.EvNpc))){l_r=0;}
if((l_r===0)){this.StartEv("poziv");}
if((l_r===1)){this.StartEv("sreca");}
if((l_r===2)){this.StartEv(F.picks("golub","promaja",(F.rnd(0.0,1.0)<0.5)));}
if((l_r===3)){this.StartEv("struja");}
if((l_r===4)){this.StartEv("kisa");}
if((l_r===5)){this.StartEv("policija");}
if((l_r===6)){this.StartEv("trubaci");}
if((l_r===7)){this.StartEv("slava");}
if((l_r===8)){this.StartEv("zurka");}
if((l_r===9)){this.StartEv("trotinet");}
if((l_r===10)){this.StartEv("petarde");}
}
}
TickZone(){let l_z=0;l_z=0;{const _26=this.ZS;for(let b_i=0;b_i<_26.length;b_i++){const b_v=_26[b_i];if((this.S>=(b_v-2.0))){l_z=b_i;}
}}
if(((l_z>this.Zone)&&!this.Busy())){this.Zone=l_z;this.Ban=F.upper(F.g(this.ZName,l_z,""));this.BanSub=this.ZG(l_z);this.BanT=5.0;if((l_z>0)){this.Sfx("prelaz",0.7);}
this.GoalC=0.0;this.SaveRun();}
if(((this.MsgI<F.count(this.MsgS))&&!this.Busy())){if((this.S>F.g(this.MsgS,this.MsgI,0))){this.Msg(F.g(this.MsgF,this.MsgI,""),F.g(this.MsgT,this.MsgI,""));this.MsgI+=1;}
}
}
TickPhone(p_DT){let l_k=0;if((this.Batt>0.0)){this.Batt-=(p_DT*F.pick(0.2,0.085,this.PhOn));if((this.Batt<=0.0)){this.Batt=0.0;this.Dead+=1;this.PhOn=false;this.Toast("Telefon se ugasio. Sad si slobodan čovek.");this.Sfx("los",0.7);}
if(((this.Batt<15.0)&&!this.LowW)){this.LowW=true;this.Toast("Baterija 15%. Mama brine.");}
}
if((((this.Dlg<0)&&(F.slen(this.Mg)===0))&&this.KeyPhone())){if((this.Batt>0.0)){this.PhOn=!this.PhOn;this.Unread=0;this.Sfx("klik",0.7);}else {this.Toast("Telefon je prazan. Majstor Rade ili kafa kod babe.");}
}
this.P.PhoneUp=this.PhOn;if(((this.PhOn&&(this.Dlg<0))&&(F.slen(this.Mg)===0))){l_k=this.KeyNum();if((l_k>=0)){this.PhApp=l_k;this.Sfx("klik",0.6);}
if((F.rnd(0.0,1.0)<(p_DT*0.05))){this.Gps=6.0;}
}
}
TickDrunk(p_DT){let l_a=0,l_b=V0;l_a=this.P.Drunk;if(this.Busy()){return;}
this.DrunkCd-=p_DT;if((this.P.Alc>6.3)){this.P.Alc=1.6;this.Fade=1.0;this.FadeTo=0.0;this.FadeTxt="...četrdeset minuta kasnije...";this.FinT=0.0;l_b=this.At(F.max((this.S-35.0),2.0),4.5);this.P.K2_SetActorLocation(F.vec(l_b.x,l_b.y,100.0),false,true);this.P.Fall();this.Falls+=1;this.Money=F.maxi((this.Money-100),0);this.Spent+=100;this.Toast("Probudio si se na drugom mestu. Fali ti 100 RSD.");this.Post("Beograd noću~Legenda spava na šetalištu. Ne budite ga.");this.Clips+=1;this.Sfx("tuzno",0.6);this.Fade=2.6;return;}
if((((l_a>0.72)&&(this.P.Speed>60.0))&&(this.DrunkCd<=0.0))){this.DrunkCd=F.rnd(9.0,18.0);if((F.rnd(0.0,1.0)<(l_a*0.6))){this.Hurt("Noge su ti otkazale poslušnost.");}
}
}
Dek(p_i){this.MusI=p_i;this.DekA=!this.DekA;if(this.DekA){this.VolA=0.0;this.Mus0.SetSound(F.g(this.MusL,p_i,null));this.Mus0.SetVolumeMultiplier(0.002);this.Mus0.Play(0.0);}else {this.VolB=0.0;this.Mus1.SetSound(F.g(this.MusL,p_i,null));this.Mus1.SetVolumeMultiplier(0.002);this.Mus1.Play(0.0);}
}
Prelij(p_v,p_c,p_k){if((p_v<p_c)){return F.min((p_v+p_k),p_c);}
return F.max((p_v-p_k),p_c);}
TickAudio(p_DT){let l_pric=false,l_w=0,l_d=0,l_br=0,l_ta=0,l_tb=0,l_z=0,l_am=0,l_sv=false;l_pric=((this.Dlg>=0)||this.Vo.IsPlaying());l_w=F.maxi(this.Zone,0);l_d=0.5;l_br=0.35;if(((this.Dance>0.0)&&(l_w<6))){l_w=5;l_d=0.62;}
if((F.starts(this.Mg,"potera")&&this.MgRdy)){l_w=8;l_d=0.72;l_br=2.5;}else if((F.seq(this.Mg,"krij")&&this.MgRdy)){l_w=7;l_d=0.6;l_br=1.2;}else if(F.seq(this.Mg,"ritam")){l_d=0.12;}else if(l_pric){l_d=0.24;}



if((this.Trub>0.0)){l_d=0.0;}
if((this.DarkT>0.0)){l_d=0.0;l_br=2.0;}
if((this.Mode===2)){l_d=0.22;}
if(((this.FilmT>=0.0)||(this.Fin>2))){l_d=0.0;l_br=1.0;}
if((this.ZurT>=0.0)){l_w=F.picki(10,6,this.Kasno);l_d=F.pick(0.7,0.95,this.Kasno);l_br=1.0;}
if(this.Lob){l_w=9;l_d=0.7;l_br=0.8;}
if(((l_w!==this.MusI)&&(l_d>0.0))){this.Dek(l_w);}
l_ta=F.pick(l_d,0.0,this.DekA);l_tb=F.pick(0.0,l_d,this.DekA);if(l_pric){l_br=F.max(l_br,0.9);}
this.VolA=this.Prelij(this.VolA,l_ta,(p_DT*l_br));this.VolB=this.Prelij(this.VolB,l_tb,(p_DT*l_br));this.Mus0.SetVolumeMultiplier(F.max((((this.VolA*this.VolA)*1.9)*this.VolM),0.0011));this.Mus1.SetVolumeMultiplier(F.max((((this.VolB*this.VolB)*1.9)*this.VolM),0.0011));l_z=F.maxi(this.Zone,0);l_am=F.pick(0.55,0.24,l_pric);if(this.Lob){l_z=1;l_am=0.3;}
if(((l_w===8)||(this.Mode===2))){l_am=0.15;}
if((((this.FilmT>=0.0)||(this.ZurT>=0.0))||(this.Fin>0))){l_am=0.0;}
this.AmbR=this.Prelij(this.AmbR,(l_am*F.pick(1.0,0.45,((l_z!==4)&&(l_z!==6)))),(p_DT*0.6));this.Amb.SetVolumeMultiplier(F.max((this.AmbR*0.7),0.0011));this.AmbV=this.Prelij(this.AmbV,F.pick(l_am,0.0,(l_z===this.AmbI)),(p_DT*0.5));if(((l_z!==this.AmbI)&&(this.AmbV<=0.01))){this.AmbI=l_z;this.AmbZ.SetSound(F.g(this.AmbL,l_z,null));this.AmbZ.Play(F.rnd(0.0,9.0));}
this.AmbZ.SetVolumeMultiplier(F.max((this.AmbV*0.95),0.0011));l_sv=((this.ZurT<0.0)&&(this.RainT<=0.0));if((l_sv!==this.SnV)){this.SnV=l_sv;{const _27=this.Snez;for(let _27i=0;_27i<_27.length;_27i++){const b_sa=_27[_27i];b_sa.SetActorHiddenInGame(!l_sv);}}
}
this.Vo.SetVolumeMultiplier((this.VolV*1.25));this.BarkT=F.max((this.BarkT-p_DT),0.0);if((((((this.Mode===1)&&!l_pric)&&(this.Fin===0))&&(this.FilmT<0.0))&&(F.slen(this.Mg)===0))){this.TickDaleko(p_DT,l_z);}
if((this.P.Speed>60.0)){this.Steps+=(p_DT*this.P.Speed);if((this.Steps>F.pick(150.0,82.0,(this.P.Speed>300.0)))){this.Steps=0.0;this.StepL=!this.StepL;this.Sfx("korak"+F.str(F.picki(F.rndi(1,2),F.rndi(3,4),this.StepL)),F.rnd(0.10,0.16));}
}
}
DalSp(p_z){let l_a=[];l_a=F.split("zvoncici,klicanje,case,petarde,zvoncici|petarde,raketa,vetar,zvoncici,klicanje|pas,vetar,flasa,zvono,petarde|tramvaj,brod,vetar,raketa,tramvaj|flasa,harmonika,klicanje,pas,petarde|case,brod,harmonika,klicanje,raketa|klicanje,raketa,petarde,case","|",true);return F.g(l_a,F.clampi(p_z,0,6),"");}
TickDaleko(p_DT,p_z){let l_a=[],l_k=0,l_n="",l_i=0,l_dn=0,l_l=V0;this.DalT-=p_DT;if((this.DalT>0.0)){return;}
this.DalT=F.rnd(9.0,19.0);l_a=F.split(this.DalSp(p_z),",",true);l_k=F.rndi(0,(F.count(l_a)-1));if((l_k===this.DalP)){l_k=(((l_k+1))%F.count(l_a));}
this.DalP=l_k;l_n=F.g(l_a,l_k,"");l_i=F.find(this.DalN,l_n);if((l_i<0)){return;}
l_dn=F.pick((-1.0),1.0,((F.rnd(0.0,1.0)<0.5)||F.seq(l_n,"brod")));if((F.seq(l_n,"tramvaj")||F.seq(l_n,"pas"))){l_dn=(-1.0);}
if((l_dn>0.0)){l_dn=(0.0-26.0);}else {l_dn=24.0;}
l_l=F.vadd(this.At((this.S+F.rnd((-14.0),26.0)),l_dn),F.vec(0.0,0.0,300.0));UE.PlaySoundAtLocation(F.g(this.DalS,l_i,null),l_l,F.rot(0.0,0.0,0.0),(F.rnd(0.5,0.75)*0.8),F.rnd(0.94,1.06),0.0,"/Game/Audio/Attenuation/ATT_Daleko.ATT_Daleko");if((F.seq(l_n,"raketa")&&F.valid(this.Vat))){this.Vat.Sa(F.rndi(0,12),F.rndi(0,3),F.rnd(2600.0,4600.0),F.hsv(F.rnd(0.0,360.0),0.8,1.0,1.0),F.rnd(6000.0,11000.0));}
}
SaveRun(){if(!F.valid(this.Sv)){return;}
this.Sv.HasRun=true;this.Sv.Zone=F.maxi(this.Zone,0);this.Sv.Money=this.Money;this.Sv.Rep=this.Rep;this.Sv.Pop=this.Pop;this.Sv.Flags=(this.Flags).slice();this.Sv.PassI=this.PassI;this.Sv.Falls=this.Falls;this.Sv.Spent=this.Spent;this.Sv.Met=this.Met;this.Sv.Clips=this.Clips;this.Sv.Dead=this.Dead;this.Sv.Wrong=this.Wrong;this.Sv.Sec=this.Sec;this.Sv.Batt=this.Batt;this.Sv.Izb=(this.Izb).slice();this.Sv.Spl=(this.Spl).slice();if(!this.Test){UE.SaveGameToSlot(this.Sv,"BLEJA",0);}
}
SaveSet(){if(F.valid(this.Sv)){this.Sv.VolM=this.VolM;this.Sv.VolV=this.VolV;this.Sv.Sens=this.Sens;this.Sv.Kval=this.Kval;this.Sv.DuckH=this.P.DuckH;if(!this.Test){UE.SaveGameToSlot(this.Sv,"BLEJA",0);}
}
this.P.Sens=this.Sens;}
LoadRun(){let l_s=0,l_l=V0;this.Money=this.Sv.Money;this.Rep=this.Sv.Rep;this.Pop=this.Sv.Pop;this.Flags=(this.Sv.Flags).slice();this.PassI=this.Sv.PassI;this.Falls=this.Sv.Falls;this.Spent=this.Sv.Spent;this.Met=this.Sv.Met;this.Clips=this.Sv.Clips;this.Dead=this.Sv.Dead;this.Wrong=this.Sv.Wrong;this.Sec=this.Sv.Sec;this.Batt=this.Sv.Batt;if((F.count(this.Sv.Izb)===7)){this.Izb=(this.Sv.Izb).slice();}else {this.SetIzb(false);this.Sec=0.0;}
if((F.count(this.Sv.Spl)===7)){this.Spl=(this.Sv.Spl).slice();}
this.SetF("vreme");this.Oznake();this.Zone=(this.Sv.Zone-1);l_s=(F.g(this.ZS,this.Sv.Zone,0)+1.0);l_l=this.At(l_s,1.5);this.P.K2_SetActorLocation(F.vec(l_l.x,l_l.y,100.0),false,true);this.Pc.SetControlRotation(F.rot(0.0,0.0,this.YawAt(l_s)));this.LastI=(-1);this.S=l_s;if((this.LastI<0)){this.LastI=F.clampi(F.round((((l_s+14.0))/4.0)),0,(F.count(this.PX)-1));}
this.MsgI=0;{const _28=this.MsgS;for(let _28i=0;_28i<_28.length;_28i++){const b_v=_28[_28i];if((b_v<l_s)){this.MsgI+=1;}
}}
this.CallN=F.mini((this.Zone+2),5);if(this.HasF("trio")){this.SnapGo();}
{const _29=this.ItId;for(let _29i=0;_29i<_29.length;_29i++){const b_id=_29[_29i];if((this.HasF("q_"+b_id)&&!this.HasF("ima_"+b_id))){this.SpawnItem(F.find(this.ItId,b_id));}
}}
}
GoMode(p_m){this.Mode=p_m;this.Btn=0;this.P.Locked=(p_m!==1);this.P.NoLook=(p_m!==1);this.Pc.bShowMouseCursor=(p_m!==1);F.clear(this.BtnL);if((p_m===1)){UE.SetInputMode_GameOnly(this.Pc,false);}else {UE.SetInputMode_GameAndUIEx(this.Pc,null,"DoNotLock",false,false);}
if((p_m===0)){F.push(this.BtnL,"NOVA IGRA");if(this.Sv.HasRun){F.push(this.BtnL,"NASTAVI");}
F.push(this.BtnL,"MOJ LIK");F.push(this.BtnL,"PODEŠAVANJA");F.push(this.BtnL,"KONTROLE");F.push(this.BtnL,"CEO EKRAN");}
if((p_m===2)){F.push(this.BtnL,"NASTAVI");F.push(this.BtnL,"PODEŠAVANJA");F.push(this.BtnL,"KONTROLE");F.push(this.BtnL,"POVRATAK U MENI");}
if((p_m===3)){F.push(this.BtnL,"MUZIKA");F.push(this.BtnL,"GLASOVI");F.push(this.BtnL,"ZVUKOVI");F.push(this.BtnL,"OSETLJIVOST MIŠA");F.push(this.BtnL,"GRAFIKA");F.push(this.BtnL,"ČUČANJ");F.push(this.BtnL,"NAZAD");}
if((p_m===4)){F.push(this.BtnL,"NAZAD");}
if((p_m===5)){F.push(this.BtnL,"IGRAJ PONOVO");F.push(this.BtnL,"CEO EKRAN");}
this.BtnN=F.count(this.BtnL);if(((p_m===0)||(p_m===5))){this.OtvoriLobi();}
if((p_m===6)){this.OtvoriLik();}
if((p_m===1)){this.ZatvoriLobi();}
if((p_m===1)){if(((((((((((this.Dlg>=0)||!this.MgRdy)||(this.TroT>=0.0))||F.seq(this.Mg,"ritam"))||F.seq(this.Mg,"refleks"))||F.seq(this.Mg,"stop"))||F.seq(this.Mg,"mash"))||F.seq(this.Mg,"cekaj"))||F.seq(this.Mg,"kadar"))||((F.seq(this.Mg,"krij")&&(this.KrF<3))))){this.P.Locked=true;}
}
}
Cyc(p_v,p_top){if((p_v>=(p_top-0.01))){return 0.0;}
return (p_v+(p_top*0.1));}
Postavi(p_i,p_v){this.Btn=p_i;if((p_i===0)){this.VolM=p_v;}
if((p_i===2)){this.VolS=p_v;}
if((p_i===1)){this.VolV=p_v;this.Ann("ajmo");}
if((p_i===3)){this.Sens=F.max((p_v*2.0),0.1);this.P.Sens=this.Sens;}
this.Sfx("klik",0.5);}
Press(p_i){let l_b="";if(((p_i<0)||(p_i>=F.count(this.BtnL)))){return;}
l_b=F.g(this.BtnL,p_i,"");this.Sfx("ok",0.4);if(F.seq(l_b,"NOVA IGRA")){if(((F.count(this.Sv.Lik)!==15)&&!this.Test)){this.LikNov=true;this.GoMode(6);return;}
this.NovaIgra();return;}
if(F.seq(l_b,"MOJ LIK")){this.LikNov=false;this.GoMode(6);return;}
if(F.seq(l_b,"NASTAVI")){if((this.Mode===0)){this.LoadRun();this.Fade=1.0;}
this.GoMode(1);return;}
if(F.seq(l_b,"PODEŠAVANJA")){this.Prev=this.Mode;this.GoMode(3);return;}
if(F.seq(l_b,"KONTROLE")){this.Prev=this.Mode;this.GoMode(4);return;}
if(F.seq(l_b,"NAZAD")){this.SaveSet();this.GoMode(this.Prev);return;}
if(F.seq(l_b,"CEO EKRAN")){UE.QuitGame(this.Pc,"Quit",false);return;}
if((F.seq(l_b,"POVRATAK U MENI")||F.seq(l_b,"IGRAJ PONOVO"))){this.SaveSet();UE.OpenLevel(F.name("/Game/Maps/SavskiKej"),true,"");return;}
if(F.seq(l_b,"ČUČANJ")){this.P.DuckH=!this.P.DuckH;}
if(F.seq(l_b,"GRAFIKA")){this.Kval=(((this.Kval+1))%3);this.SetKval();}
if(F.seq(l_b,"ZVUKOVI")){this.VolS=this.Cyc(this.VolS,1.0);}
if(F.seq(l_b,"MUZIKA")){this.VolM=this.Cyc(this.VolM,1.0);}
if(F.seq(l_b,"GLASOVI")){this.VolV=this.Cyc(this.VolV,1.0);this.Ann("ajmo");}
if(F.seq(l_b,"OSETLJIVOST MIŠA")){this.Sens=F.max(this.Cyc(this.Sens,2.0),0.2);this.P.Sens=this.Sens;}
}
PickTitle(){if((this.Falls>=5)){return "PROFESIONALNI PIJANI HODAČ";}
if((this.HasF("narukvica")&&!this.HasF("pass"))){return "VIP BEZ POZIVNICE";}
if((this.Rep<0)){return "KRALJ HAOSA";}
if(this.HasF("kurs")){return "MILIONER U POKUŠAJU";}
if((this.Pop>60)){return "INFLUENSER PROTIV SVOJE VOLJE";}
if((this.Rep>32)){return "ZET KAKVOG SVAKA BABA ŽELI";}
if((this.Money>1600)){return "BIZNISMEN SA KEJA";}
if((this.Wrong>250.0)){return "TURISTA U SOPSTVENOM GRADU";}
if((this.Met<6)){return "ČOVEK KOJI NIKOM NIJE REKAO ZDRAVO";}
return "DOMAĆIN SA KRAJA GRADA";}
TickFin(p_DT){let l_t=[];this.FinT+=p_DT;this.P.Locked=true;this.P.NoLook=true;if((this.Fin===1)){this.Fade=F.min((this.FinT*1.1),1.0);this.FadeTo=1.0;if((this.FinT>1.3)){this.Fin=2;this.Kasno=(this.Sec>this.Rok);this.StartZur();}
return;}
if((this.Fin===2)){this.TickZur(p_DT);return;}
if(((this.Fin===3)&&(this.FinT>0.9))){this.Fin=5;this.FinT=0.0;this.Rekord();this.Title=this.PickTitle();if(!F.contains(this.Sv.Titles,this.Title)){l_t=(this.Sv.Titles).slice();F.push(l_t,this.Title);this.Sv.Titles=(l_t).slice();}
this.Sv.Runs=(this.Sv.Runs+1);this.Sv.HasRun=false;if(!this.Test){UE.SaveGameToSlot(this.Sv,"BLEJA",0);}
this.GoMode(5);this.Sfx("bum",0.8);}
}
ReceiveBeginPlay(){this.Pc=UE.GetPlayerController(0);if(UE.DoesSaveGameExist("BLEJA",0)){let [b_l,b_okl]=UE.cast("Sv",UE.LoadGameFromSlot("BLEJA",0));this.Sv=b_l;}
if(!F.valid(this.Sv)){let b_c=UE.CreateSaveGameObject("/Game/Blueprints/Core/BP_Save.BP_Save_C");let [b_c2,b_ok2]=UE.cast("Sv",b_c);this.Sv=b_c2;}
this.VolM=this.Sv.VolM;this.VolV=this.Sv.VolV;this.Sens=this.Sv.Sens;this.PassI=F.rndi(0,2);for(let b_si=0,_30=7;b_si<_30;b_si++){F.push(this.Spl,0.0);}
this.SetIzb(false);this.Runs=this.Sv.Runs;this.StartBen();this.Amb.SetVolumeMultiplier(0.0011);this.Amb.Play(0.0);UE.SetInputMode_GameAndUIEx(this.Pc,null,"DoNotLock",false,false);}
Init(){let [b_pp,b_ok]=UE.cast("P",UE.GetPlayerPawn(0));if(!b_ok){return false;}
this.P=b_pp;this.P.G=this;this.P.Sens=this.Sens;this.P.DuckH=this.Sv.DuckH;this.Lik=(this.Sv.Lik).slice();this.ObuciIgraca();this.GoMode(0);this.Fade=1.0;this.FadeTo=0.0;let b_as=UE.GetAllActorsOfClass("/Game/Blueprints/Characters/BP_NPC.BP_NPC_C");{const _31=b_as;for(let _31i=0;_31i<_31.length;_31i++){const b_a=_31[_31i];let [b_n,b_ok2]=UE.cast("N",b_a);F.push(this.Npcs,b_n);}}
let b_rs=UE.GetAllActorsOfClass("/Game/Blueprints/Characters/BP_Runner.BP_Runner_C");{const _32=b_rs;for(let _32i=0;_32i<_32.length;_32i++){const b_ra=_32[_32i];let [b_rr,b_ok3]=UE.cast("Rn",b_ra);this.Cho=b_rr;}}
this.ChoShow(false);let b_cs=UE.GetAllActorsOfClass("/Game/Blueprints/Vehicles/BP_Auto.BP_Auto_C");{const _33=b_cs;for(let _33i=0;_33i<_33.length;_33i++){const b_ca=_33[_33i];let [b_cc,b_ok4]=UE.cast("Au",b_ca);if((b_cc.Kind===0)){this.Kup=b_cc;}else {this.Dzi=b_cc;}
}}
let b_ks=UE.GetAllActorsOfClass("/Game/Blueprints/World/BP_Kapija.BP_Kapija_C");{const _34=b_ks;for(let _34i=0;_34i<_34.length;_34i++){const b_ka=_34[_34i];let [b_kc,b_ok5]=UE.cast("Kp",b_ka);F.push(this.Kap,b_kc);if(F.valid(this.Cho)){this.Cho.CapsuleComponent.IgnoreActorWhenMoving(b_kc,true);}
}}
let b_vs=UE.GetAllActorsOfClass("/Game/Blueprints/World/BP_Vatromet.BP_Vatromet_C");{const _35=b_vs;for(let _35i=0;_35i<_35.length;_35i++){const b_va=_35[_35i];let [b_vc,b_ok6]=UE.cast("Vt",b_va);this.Vat=b_vc;}}
let b_fs_=UE.GetAllActorsOfClass("/Script/LevelSequence.LevelSequenceActor");{const _36=b_fs_;for(let _36i=0;_36i<_36.length;_36i++){const b_fa=_36[_36i];let [b_fc,b_ok7]=UE.cast("LevelSequenceActor",b_fa);if(b_fa.ActorHasTag(F.name("ZUR"))){this.FZur=b_fc;}else if(b_fa.ActorHasTag(F.name("KAS"))){this.FKas=b_fc;}else {this.Film=b_fc;}

}}
let b_ms_=UE.GetAllActorsOfClass("/Game/Blueprints/Vehicles/BP_Mover.BP_Mover_C");{const _37=b_ms_;for(let _37i=0;_37i<_37.length;_37i++){const b_ma=_37[_37i];let [b_mc_,b_ok8]=UE.cast("/Game/Blueprints/Vehicles/BP_Mover",b_ma);if(F.valid(b_mc_.RiderMesh)){F.push(this.Mvs,b_ma);}
}}
let b_sn_=UE.GetAllActorsWithTag(F.name("SNEG"));{const _38=b_sn_;for(let _38i=0;_38i<_38.length;_38i++){const b_sq=_38[_38i];F.push(this.Snez,b_sq);}}
let b_sk_=UE.GetAllActorsWithTag(F.name("SANKE"));{const _39=b_sk_;for(let _39i=0;_39i<_39.length;_39i++){const b_sk=_39[_39i];F.push(this.SanA,b_sk);b_sk.SetActorHiddenInGame(true);if(b_sk.ActorHasTag(F.name("SANROOT"))){this.SanR=b_sk;}
if(b_sk.ActorHasTag(F.name("IRVAS"))){F.push(this.SanI,b_sk);}
}}
let b_zs_=UE.GetAllActorsWithTag(F.name("ZSOBA"));{const _40=b_zs_;for(let _40i=0;_40i<_40.length;_40i++){const b_za=_40[_40i];F.push(this.ZSoba,b_za);b_za.SetActorHiddenInGame(true);}}
this.Oznake();if(F.valid(this.Cho)){this.Cho.CapsuleComponent.IgnoreActorWhenMoving(this.P,true);this.P.CapsuleComponent.IgnoreActorWhenMoving(this.Cho,true);}
return true;}
LookAt(p_DT){let l_lc=R0,l_ly=0;if((this.LookT<=0.0)){return;}
this.LookT-=p_DT;l_lc=this.P.GetControlRotation();l_ly=F.yawto(this.P.K2_GetActorLocation(),this.LookP).yaw;this.Pc.SetControlRotation(F.rot(l_lc.roll,(l_lc.pitch+(F.normaxis(((-3.0)-l_lc.pitch))*F.min((p_DT*3.0),1.0))),(l_lc.yaw+(F.normaxis((l_ly-l_lc.yaw))*F.min((p_DT*5.0),1.0)))));}
TickCho(p_DT){let l_cl=V0,l_ci=0;if((!F.valid(this.Cho)||!this.ChoOn)){return;}
this.ChoV=F.interp(this.ChoV,F.pick(0.02,F.pick(0.5,0.22,(this.ChK===1)),((this.Dlg>=0)||(F.slen(this.Mg)>0))),p_DT,3.0);this.Cho.Music.SetVolumeMultiplier(this.ChoV);this.ChoT-=p_DT;if(((((this.ChoT<=0.0)&&(this.Dlg<0))&&(this.Call<0))&&(F.slen(this.Mg)===0))){this.ChoT=F.rnd(38.0,65.0);l_cl=this.Cho.K2_GetActorLocation();if(((F.len2(F.vsub(l_cl,this.P.K2_GetActorLocation()))<1100.0)&&!this.Vo.IsPlaying())){l_ci=this.NodeI("cho"+F.str(F.rndi(1,4)));if((l_ci>=0)){this.Toast("Choda: "+F.g(this.NT,l_ci,""));UE.PlaySoundAtLocation(F.g(this.NV,l_ci,null),l_cl,F.rot(0.0,0.0,0.0),(this.VolV*0.85),1.0,0.0,"/Game/Audio/Attenuation/ATT_Voice.ATT_Voice");}
}
}
}
MenuKeys(){let l_k=0;l_k=this.KeyDir();if((l_k===1)){this.Btn=(((this.Btn+1))%F.maxi(this.BtnN,1));this.Sfx("klik",0.5);}
if((l_k===2)){this.Btn=((((this.Btn+this.BtnN)-1))%F.maxi(this.BtnN,1));this.Sfx("klik",0.5);}
if(this.KeyOk()){if(((this.Mode===5)&&(this.LobT<1.2))){return;}
this.Press(this.Btn);}else if((((this.Mode>=2)&&(this.Mode<=4))&&this.KeyBack())){if((this.Mode===2)){this.GoMode(1);}else {this.SaveSet();this.GoMode(this.Prev);}
}

}
DlgKeys(p_DT){let l_k=0,l_n=0;this.DT0+=p_DT;l_k=this.KeyDir();l_n=this.KeyNum();if((l_k===1)){this.Sel=(((this.Sel+1))%F.maxi(F.count(this.OL),1));this.Sfx("klik",0.4);}
if((l_k===2)){this.Sel=((((this.Sel+F.count(this.OL))-1))%F.maxi(F.count(this.OL),1));this.Sfx("klik",0.4);}
if((((F.count(this.OL)===1)&&F.starts(F.g(this.NId,this.Dlg,""),"tr"))&&!F.starts(F.g(this.NId,this.Dlg,""),"tru"))){if(F.seq(F.g(this.OL,0,""),"Dalje")){if(this.Vo.IsPlaying()){this.AutoT=0.0;}else {this.AutoT+=p_DT;}
if(((this.AutoT>0.35)&&(this.DT0>1.2))){this.Choose(0);return;}
}
}
if((this.DT0<0.35)){return;}
if((l_n>=0)){this.Choose(l_n);}else if((this.KeyOk()||this.KeyClick())){if(((this.DT0*48.0)<F.f(F.slen(this.DTxt)))){this.DT0=99.0;}else {this.Choose(this.Sel);}
}

}
ReceiveTick(p_DeltaSeconds){if(!F.valid(this.P)){if(!this.Init()){return;}
}
let b_DT=p_DeltaSeconds;this.Real+=b_DT;this.Flash=F.max((this.Flash-(b_DT*2.2)),0.0);if((this.Fade>this.FadeTo)){this.Fade=F.max((this.Fade-(b_DT*0.7)),this.FadeTo);}
if((this.Fade<0.05)){this.FadeTxt="";}
this.TickAudio(b_DT);this.TickBen(b_DT);this.TickLobi(b_DT);if((this.Mode===6)){this.TickLikKeys();return;}
if((this.Mode!==1)){this.MenuKeys();return;}
if((this.Fin>0)){this.TickFin(b_DT);return;}
if(this.KeyBack()){this.Prev=1;this.GoMode(2);return;}
this.TickRok(b_DT);this.BanT=F.max((this.BanT-b_DT),0.0);if((F.count(this.ToT)>0)){F.setat(this.ToT,0,(F.g(this.ToT,0,0)-b_DT),false);if((F.g(this.ToT,0,0)<=0.0)){F.removeat(this.ToT,0);F.removeat(this.ToS,0);}
}
this.PrevS=this.S;this.Locate();if((this.CardOn===0)){this.TickZone();}
this.TickGates(b_DT);this.Cilj(b_DT);this.TickStr(b_DT);this.TickCard(b_DT);this.TickFilm(b_DT);if((this.FilmT>=0.0)){return;}
this.TickAttn(b_DT);this.TickHint(b_DT);this.TickPet(b_DT);this.TickSteal();this.FindNear();this.TickItems(b_DT);this.TickEv(b_DT);this.TickPhone(b_DT);this.TickDrunk(b_DT);this.TickCho(b_DT);this.TickGo(b_DT);this.TickCars(b_DT);this.TickTrio(b_DT);this.TickTro(b_DT);this.TickProlaz(b_DT);this.SanKad();if((this.SanT>=0.0)){this.TickSan(b_DT);if(((this.SanT>=0.0)&&(this.SanT<90.0))){return;}
}
if(((this.CardOn>0)||(this.TroT>=0.0))){return;}
if((F.slen(this.Mg)>0)){this.TickMg(b_DT);return;}
if((this.Dlg>=0)){this.LookAt(b_DT);this.DlgKeys(b_DT);return;}
if(((this.Call>=0)&&(this.CallT>0.0))){if(this.KeyOk()){this.Ring.Stop();this.DlgNpc=null;this.Open(this.Call);this.Call=(-1);}
return;}
if((F.valid(this.Near)&&!this.P.NearSeller)){if(this.KeyOk()){this.Talk(this.Near);}
}
}
Dbg(p_cmd,p_v){this.Test=true;if(F.seq(p_cmd,"ev")){this.EvT=p_v;}
if(F.seq(p_cmd,"money")){this.Money=F.trunc(p_v);}
if(F.seq(p_cmd,"batt")){this.Batt=p_v;}
if(F.seq(p_cmd,"call")){this.Call=F.trunc(p_v);}
if(F.starts(p_cmd,"start:")){this.StartEv(F.repl(p_cmd,"start:",""));}
if(F.starts(p_cmd,"flag:")){this.SetF(F.repl(p_cmd,"flag:",""));}
if(F.starts(p_cmd,"fx:")){this.Fx(F.repl(p_cmd,"fx:",""));}
if(F.starts(p_cmd,"open:")){this.Open(this.NodeI(F.repl(p_cmd,"open:","")));}
if(F.seq(p_cmd,"alc")){this.P.Alc=p_v;this.P.Drunk=F.clamp((0.27*((p_v-0.45))),0.0,1.5);}
if(F.seq(p_cmd,"mgwin")){this.MgRdy=true;this.EndMg((p_v>0.5));}
if(F.seq(p_cmd,"zone")){this.Zone=F.trunc(p_v);}
if(F.seq(p_cmd,"film")){this.StartFilm();}
if(F.seq(p_cmd,"fin")){this.Fin=1;this.FinT=0.0;}
if(F.seq(p_cmd,"sec")){this.Sec=p_v;}
if(F.starts(p_cmd,"izb:")){F.setat(this.Izb,F.trunc(p_v),F.repl(p_cmd,"izb:",""),false);this.Oznake();}
}
GateLim(){let l_r=0,l_ok=false;l_r=1064.0;l_ok=false;{const _41=this.GateS;for(let b_i=0;b_i<_41.length;b_i++){const b_v=_41[b_i];if(((!l_ok&&!this.HasF("z"+F.str(b_i)))&&(this.S<(b_v+1.0)))){l_ok=true;l_r=(b_v-3.0);}
}}
return l_r;}
ZIme(p_k){return F.g(this.ZName,F.clampi(p_k,0,6),"");}
Pecata(){let l_n=0;l_n=0;for(let b_i=0,_42=6;b_i<_42;b_i++){if(this.HasF("z"+F.str(b_i))){l_n+=1;}
}
return l_n;}
TickGates(p_DT){let l_bl=V0,l_ol=V0;this.GateMsg=F.max((this.GateMsg-p_DT),0.0);{const _43=this.Kap;for(let _43i=0;_43i<_43.length;_43i++){const b_k=_43[_43i];if(F.valid(b_k)){b_k.Otvori(this.HasF("z"+F.str(b_k.Koja)),p_DT);}
}}
{const _44=this.GateS;for(let b_i=0;b_i<_44.length;b_i++){const b_v=_44[b_i];if(!this.HasF("z"+F.str(b_i))){if((((this.S>(b_v+0.4))&&(this.S<(b_v+4.6)))&&(this.PrevS<(b_v+0.5)))){l_bl=this.At((b_v-1.2),this.D);l_ol=this.P.K2_GetActorLocation();this.P.K2_SetActorLocation(F.vec(l_bl.x,l_bl.y,l_ol.z),false,true);this.S=(b_v-1.2);}
if(((((this.S>(b_v-3.0))&&(this.S<(b_v+1.0)))&&(this.GateMsg<=0.0))&&!this.Busy())){this.GateMsg=7.0;this.Ban="KAPIJA JE ZATVORENA";this.BanSub="Prvo pečat: "+this.ZG(b_i);this.BanT=4.5;this.Sfx("los",0.7);}
}
}}
}
GoalTo(p_n,p_t){let l_l=V0,l_c=V0;this.GoalT=p_t;this.GoalN=p_n.Nm;l_l=p_n.K2_GetActorLocation();this.GoalV=l_l;this.GoalS=this.SOf(l_l,(-1));l_c=this.At(this.GoalS,0.0);this.GoalD=(F.dot(F.vsub(l_l,l_c),F.right(F.rot(0.0,0.0,this.YawAt(this.GoalS))))/100.0);this.GoalOk=true;}
Cilj(p_DT){let l_k=0,l_t="";this.GoalM=(F.len2(F.vsub(this.GoalV,this.P.K2_GetActorLocation()))/100.0);this.GoalC-=p_DT;if((this.GoalC>0.0)){return;}
this.GoalC=0.25;this.GoalOk=false;l_k=F.clampi(this.Zone,0,6);if(!this.MgRdy){this.GoalT=this.MgTit;return;}
if(((F.seq(this.Mg,"potera")||F.seq(this.Mg,"potera2"))||F.seq(this.Mg,"krij"))){this.GoalT=this.MgTit;this.GoalN="SPAS";this.GoalS=this.PotEnd;this.GoalD=0.0;this.GoalV=this.At(this.PotEnd,0.0);this.GoalOk=true;return;}
if(((l_k<6)&&this.HasF("z"+F.str(l_k)))){this.GoalT="Kapija je otvorena! Idi dalje uz reku";this.GoalN=F.g(this.ZName,(l_k+1),"");this.GoalS=(F.g(this.GateS,l_k,0)+5.0);this.GoalD=0.0;this.GoalV=this.At(this.GoalS,0.0);this.GoalOk=true;return;}
{const _45=this.Items;for(let _45i=0;_45i<_45.length;_45i++){const b_it=_45[_45i];if(F.valid(b_it)){if((((((b_it.Kind===0)&&(l_k===2))&&F.seq(F.g(this.Izb,2,""),"goca")))||((((b_it.Kind===1)&&(l_k===3))&&F.seq(F.g(this.Izb,3,""),"mina"))))){this.GoalT=F.picks("Stigni psa Džekija i uzmi mu burek!","Uhvati Mininu kapu u letu!",(l_k===2));this.GoalN=F.g(this.ItN,b_it.Kind,"");this.GoalV=b_it.K2_GetActorLocation();this.GoalS=b_it.S;this.GoalD=b_it.D;this.GoalOk=true;}
}
}}
if(this.GoalOk){return;}
l_t=this.ZG(l_k);if((((l_k===2)&&this.HasF("ima_burek"))&&F.seq(F.g(this.Izb,2,""),"goca"))){l_t="Vrati se Goci sa burekom";}
if((((l_k===3)&&this.HasF("ima_kapa"))&&F.seq(F.g(this.Izb,3,""),"mina"))){l_t="Vrati kapu Mini";}
if((l_k===6)){l_t=F.picks("Reci Draganu lozinku i uđi u Bleju!","Ubedi Dragana: lozinka ili ples",this.HasF("pass"));}
{const _46=this.Npcs;for(let _46i=0;_46i<_46.length;_46i++){const b_n=_46[_46i];if(F.valid(b_n)){if((b_n.Marker===l_k)){this.GoalTo(b_n,l_t);}
}
}}
}
TickStr(p_DT){let l_on=false,l_tot=0,l_sg=0,l_ph=0,l_x=0,l_k=0,l_q=V0,l_q2=V0,l_sc=0;l_on=(((((((((this.GoalOk&&(this.Mode===1))&&(this.Dlg<0))&&(this.FilmT<0.0))&&(this.CardOn===0))&&(this.AttT<=0.0))&&(this.Fin===0))&&(this.TroT<0.0))&&this.MgRdy)&&((((F.slen(this.Mg)===0)||F.starts(this.Mg,"potera"))||((F.seq(this.Mg,"krij")&&(this.KrF===3))))));l_tot=(F.abs((this.GoalS-this.S))+0.001);l_sg=F.pick(1.0,(-1.0),(this.GoalS>=this.S));l_ph=((this.Real*0.9)-F.floor((this.Real*0.9)));for(let b_i=0,_47=8;b_i<_47;b_i++){l_x=(2.6+(((F.f(b_i)+l_ph))*2.1));l_k=F.min((l_x/F.max(l_tot,3.0)),1.0);l_q=this.At((this.S+(l_sg*l_x)),(this.D+(((this.GoalD-this.D))*l_k)));l_q2=this.At((this.S+(l_sg*((l_x+1.0)))),(this.D+(((this.GoalD-this.D))*F.min((((l_x+1.0))/F.max(l_tot,3.0)),1.0))));l_sc=F.pick(((F.clamp((((l_tot-l_x))*0.6),0.0,1.0)*F.clamp((F.f((8-b_i))*0.35),0.0,1.0))*F.clamp((((l_x-2.4))*1.2),0.0,1.0)),0.0,(l_on&&(l_x<(l_tot-1.0))));this.Str.UpdateInstanceTransform(b_i,F.tr(F.vec(l_q.x,l_q.y,3.0),F.rot(0.0,0.0,F.yawto(l_q,l_q2).yaw),F.vec(l_sc,l_sc,1.0)),true,(b_i===7),true);}
this.Romb.SetVisibility(l_on,false);if(l_on){this.Romb.K2_SetWorldLocationAndRotation(F.vec(this.GoalV.x,this.GoalV.y,(275.0+(14.0*F.sin((this.Real*3.0))))),F.rot(0.0,0.0,(this.Real*90.0)),false,false);}
}
TickAttn(p_DT){let l_lc=R0,l_ty=0,l_tp=0,l_q=R0,l_k=0,l_hit=false;if((this.AttT>0.0)){this.AttT-=p_DT;this.P.Locked=true;this.P.NoLook=true;l_lc=this.P.GetControlRotation();l_ty=this.AttY;l_tp=(-2.0);if((F.valid(this.AttN)&&(((this.AttT>0.65)||!this.AttR)))){l_q=F.yawto(F.vadd(this.P.K2_GetActorLocation(),F.vec(0.0,0.0,75.0)),F.vadd(this.AttN.K2_GetActorLocation(),F.vec(0.0,0.0,150.0)));l_ty=l_q.yaw;l_tp=l_q.pitch;}
l_k=F.min((p_DT*4.2),1.0);this.Pc.SetControlRotation(F.rot(l_lc.roll,(F.normaxis(l_lc.pitch)+(F.normaxis((l_tp-l_lc.pitch))*l_k)),(l_lc.yaw+(F.normaxis((l_ty-l_lc.yaw))*l_k))));if((this.AttT<=0.0)){this.P.Locked=false;this.P.NoLook=false;}
return;}
if((this.Busy()||(this.CardOn>0))){return;}
l_hit=false;{const _48=this.Npcs;for(let _48i=0;_48i<_48.length;_48i++){const b_n=_48[_48i];if((F.valid(b_n)&&!l_hit)){if(((((b_n.Dist<1000.0)&&(b_n.Dist>200.0))&&(F.slen(b_n.Kljuc)>0))&&(((b_n.Marker>=0)||!F.contains(this.TaskI,b_n.Id))))){if(!this.HasF("v_"+b_n.Id)){l_hit=true;this.SetF("v_"+b_n.Id);this.AttN=b_n;this.AttT=3.1;this.AttY=this.P.GetControlRotation().yaw;this.AttR=(b_n.Marker!==this.Zone);if((F.count(b_n.Shouts)>0)){b_n.Say(F.g(b_n.Shouts,0,""),F.g(b_n.ShoutSnd,0,null),3.2);}
}
}
}
}}
}
TickHint(p_DT){let l_ok=false;if((((this.HasF("h_ok")||(this.Zone!==0))||this.Busy())||(this.CardOn>0))){return;}
l_ok=false;if((this.HintI===0)){this.HintA+=((this.P.Speed*p_DT)/500.0);l_ok=(this.HintA>1.0);}else if((this.HintI===1)){this.HintA+=F.pick(p_DT,0.0,(this.P.Speed>300.0));l_ok=(this.HintA>0.8);}else if((this.HintI===2)){l_ok=(this.P.IsJumpProvidingForce()||(this.P.K2_GetActorLocation().z>125.0));}else if((this.HintI===3)){this.HintA+=F.pick(p_DT,0.0,this.P.Duck);l_ok=(this.HintA>0.4);}else {this.HintA+=p_DT;l_ok=(this.HintA>7.0);}



if(l_ok){this.HintI+=1;this.HintA=0.0;this.Sfx("ok",0.6);if((this.HintI>4)){this.SetF("h_ok");}
}
}
StartFilm(){this.Mir();this.SetF("vatromet");this.FilmT=0.0;this.SkipT=0.0;this.BanT=0.0;this.PhOn=false;this.P.PhoneUp=false;this.P.Locked=true;this.P.NoLook=true;this.P.SetActorHiddenInGame(true);this.Sfx("vat_muzika",1.8);if(F.valid(this.Film)){this.Film.GetSequencePlayer().Play();}
if(F.valid(this.Vat)){this.Vat.Start();}
}
EndFilm(){this.FilmT=(-1.0);this.P.Locked=false;this.P.NoLook=false;this.P.SetActorHiddenInGame(false);if(F.valid(this.Film)){this.Film.GetSequencePlayer().Stop();}
if(F.valid(this.Vat)){this.Vat.T=F.max(this.Vat.T,47.6);}
this.Fade=1.0;this.FadeTo=0.0;this.Pc.SetControlRotation(F.rot(0.0,14.0,(this.YawAt(this.S)-70.0)));this.Msg("Mama","Srećna Nova godina, sine! Obuci jaknu!");this.AddMoney(100);this.Pop+=5;this.Toast("Novogodišnji poklon od mame");this.SaveRun();}
TickFilm(p_DT){let l_t0=0;if((this.FilmT<0.0)){if(((((((this.Zone===1)&&(this.S>262.0))&&(this.S<340.0))&&!this.HasF("vatromet"))&&!this.Busy())&&(this.CardOn===0))){this.StartFilm();}
return;}
l_t0=this.FilmT;this.FilmT+=p_DT;if(((F.floor(l_t0)!==F.floor(this.FilmT))&&(this.FilmT<5.9))){if((this.FilmT>=5.0)){this.Ann("srecna");this.Flash=0.45;this.Sfx("aplauz",0.8);}else {this.Ann("b"+F.str((5-F.trunc(this.FilmT))));}
}
if(((l_t0<0.05)&&(this.FilmT>=0.05))){this.Ann("b5");}
if((this.Pc.IsInputKeyDown("E")||this.Pc.IsInputKeyDown("Gamepad_FaceButton_Bottom"))){this.SkipT+=p_DT;}else {this.SkipT=F.max((this.SkipT-(p_DT*2.0)),0.0);}
if(((this.FilmT>47.0)||(((this.SkipT>1.0)&&(this.FilmT>1.0))))){this.EndFilm();}
}
TickCard(p_DT){this.StampT=F.max((this.StampT-p_DT),0.0);if((this.CardOn>0)){this.CardT+=p_DT;this.P.Locked=true;if(((this.CardT>0.6)&&this.KeyOk())){this.CardOn=0;this.P.Locked=false;this.Sfx("ok",0.6);this.SetF("vreme");if((this.Zone<0)){this.Zone=(-1);}
}
}
}
SetHelp(){this.MgHlp="";this.MgKey="";if(F.seq(this.Mg,"balans")){this.MgHlp="Žuta crta beži levo-desno. Vrati je u zeleno.^Beži DESNO?  Drži A.   Beži LEVO?  Drži D.^Ne diraj crveno dok vreme ne istekne.";this.MgKey="A,D";}
if(F.seq(this.Mg,"ritam")){this.MgHlp="Slova padaju odozgo.^Kad slovo dođe na BELU LINIJU, pritisni ga na tastaturi.^Moraš da pogodiš bar POLA, inače ideš ispočetka!";this.MgKey="A,S,W,D";}
if(F.seq(this.Mg,"refleks")){this.MgHlp="Gledaj veliki ekran.^Dok je CRVEN: ne diraj ništa!^Kad pozeleni i piše SAD!: brzo pritisni E. Treba bar pola!";this.MgKey="E";}
if(F.seq(this.Mg,"stop")){this.MgHlp="Crveni auto ide unazad ka stubu.^Pritisni E kad auto uđe u ZELENO polje.^Dva od tri puta je dovoljno.";this.MgKey="E";}
if(F.seq(this.Mg,"mash")){this.MgHlp="Pritiskaj E što brže možeš!^Napuni narandžastu traku do kraja^pre nego što istekne vreme.";this.MgKey="E,E,E";}
if(F.seq(this.Mg,"slikaj")){this.MgHlp="Pročitaj dole kakvu sliku želi.^Mišem nanišani, W i S za bliže i dalje.^Kad okvir POZELENI, klikni levim tasterom.";this.MgKey="KLIK";}
if(F.seq(this.Mg,"bezi")){this.MgHlp="Golub te juri!^Trči i ne daj da te stigne^dok brojač ne dođe do nule.";this.MgKey="SHIFT,W";}
if(F.seq(this.Mg,"guzva")){this.MgHlp="Prođi kroz ljude do kraja.^Oni se njišu levo-desno: sačekaj rupu, pa prođi.^Nemoj da ih dodirneš previše puta.";this.MgKey="W,A,S,D";}
if(F.starts(this.Mg,"potera")){this.MgHlp="BEŽI pravo, prati zlatne strelice!^Niska prepreka: PRESKOČI (SPACE).^Visoka prepreka: SAGNI SE ("+F.picks("drži ","",this.P.DuckH)+"C). Okolo se ne može!";this.MgKey="W,SPACE,C";}
if(F.seq(this.Mg,"kadar")){this.MgHlp="Držiš Bakin telefon i snimaš uživo!^Mišem drži u okviru onoga KO PRIČA.^Kad drugi progovori, brzo prebaci na njega.";this.MgKey="MIŠ";}
if(F.seq(this.Mg,"krij")){this.MgHlp=F.picks("Drži","Pritisni",this.P.DuckH)+" C: čučiš. Iza sanduka te NE vide.^Kad iznad čuvara piše NE GLEDA, šunjaj se dalje.^Kad piše GLEDA, čuči iza sanduka. Ne trči: čuju te!";this.MgKey="C,W";}
}
GoMg(){this.MgRdy=true;this.MgT=0.0;this.MgS0=this.S;this.SetF("mk_"+this.Mg);this.PrevS=this.S;this.P.Locked=(((((F.seq(this.Mg,"ritam")||F.seq(this.Mg,"refleks"))||F.seq(this.Mg,"stop"))||F.seq(this.Mg,"mash"))||F.seq(this.Mg,"cekaj"))||F.seq(this.Mg,"kadar"));if(F.seq(this.Mg,"kadar")){this.KdI=(-1);this.KdT=0.0;this.KdOk=0.0;this.KdUk=0.0;this.MgA=2000.0;this.MgV=0.0;}
if((F.seq(this.Mg,"bezi")&&F.valid(this.UvI))){this.UvI.SetActorScale3D(F.vec(1.25,1.25,1.25));this.UvI.Init(99,this.MeshGolub,F.g(this.SfxS,F.find(this.SfxN,"gru"),null),400.0);this.UvI.Chase=true;F.push(this.Items,this.UvI);this.UvI=null;this.Sfx("truba",0.5);}else if(F.seq(this.Mg,"bezi")){let b_g=UE.spawn("/Game/Blueprints/World/BP_Item.BP_Item_C",F.tr(F.vsub(F.vsub(this.P.K2_GetActorLocation(),F.scale(F.fwd(F.rot(0.0,0.0,this.P.K2_GetActorRotation().yaw)),900.0)),F.vec(0.0,0.0,90.0)),F.rot(0.0,0.0,0.0),F.vec(1.25,1.25,1.25)));b_g.Init(99,this.MeshGolub,F.g(this.SfxS,F.find(this.SfxN,"gru"),null),400.0);b_g.Chase=true;F.push(this.Items,b_g);this.Sfx("truba",0.5);}

if(F.seq(this.Mg,"guzva")){this.SpawnOgr((this.MgS0-4.0),((this.MgS0+this.MgPar)+4.0));}
if(F.starts(this.Mg,"potera")){this.GoPotera(F.seq(this.Mg,"potera"));}
if(F.seq(this.Mg,"krij")){this.GoKrij();}
}
TickPre(p_DT){let l_s=0;this.MgC0+=p_DT;this.P.Locked=true;if((this.MgCd<=0.0)){if(F.seq(this.Mg,"cekaj")){this.GoMg();return;}
if(((F.seq(this.Mg,"krij")&&(this.MgC0>0.7))&&this.KeyOk())){this.Sfx("ok",0.6);this.GoMg();return;}
if(((this.MgC0>0.7)&&this.KeyOk())){this.MgCd=F.pick(2.0,3.0,this.HasF("mk_"+this.Mg));this.MgSec=9;this.Sfx("ok",0.6);}
return;}
this.MgCd-=p_DT;l_s=(F.trunc(this.MgCd)+1);if((l_s!==this.MgSec)){this.MgSec=l_s;this.Sfx("ritam_dum",0.9);}
if((this.MgCd<=0.0)){this.Sfx("bip",0.8);this.GoMg();}
}
NewItem(p_m,p_l,p_y,p_k){let b_a=UE.spawn("/Game/Blueprints/World/BP_Item.BP_Item_C",F.tr(p_l,F.rot(0.0,0.0,p_y),F.vec(1.0,1.0,1.0)));b_a.Init(p_k,p_m,null,0.0);b_a.Mark.SetVisibility(false,true);return b_a;}
SpawnLov(p_s,p_d,p_k,p_pol){let l_l=[];let b_m=UE.spawn("/Game/Blueprints/Characters/BP_NPC.BP_NPC_C",F.tr(this.At(p_s,p_d),F.rot(0.0,0.0,this.YawAt(p_s)),F.vec(1.0,1.0,1.0)));if(p_pol){b_m.HatMesh=F.g(this.EvHat,0,null);}
this.DressEv(b_m,(p_k%2),false);if(!p_pol){l_l=(this.EvLook).slice();for(let b_i=5,_49=14;b_i<_49;b_i++){F.setat(l_l,b_i,0.012,false);}
if((p_k===0)){F.setat(l_l,5,0.85,false);F.setat(l_l,6,0.5,false);F.setat(l_l,7,0.02,false);}
b_m.Look=(l_l).slice();b_m.Size=1.08;b_m.Build();}
b_m.Block.SetCollisionEnabled("NoCollision");b_m.SetClip(2280.0,32.0);F.push(this.Ch,b_m);}
GoPotera(p_pol){let l_x=0,l_k=0;this.Pol=p_pol;this.PotEnd=F.min((this.S+this.MgPar),F.max((this.GateLim()-1.0),(this.S+18.0)));this.PotG=1.2;this.Lives=(2+F.mini(((this.MgTry/2)|0),1));this.MgHit=0;this.CollT=0.0;this.SirT=0.0;this.ObD=999.0;this.P.Bezi=true;if((F.count(this.Ch)===0)){this.SpawnLov((this.S-9.0),(this.D-1.0),0,p_pol);this.SpawnLov((this.S-11.5),(this.D+1.4),1,p_pol);}else {{const _50=this.Ch;for(let _50i=0;_50i<_50.length;_50i++){const b_c0=_50[_50i];if(F.valid(b_c0)){b_c0.SetClip(2280.0,32.0);}
}}
}
this.SpawnOgr((this.S-15.0),(this.PotEnd+2.0));l_x=(this.S+15.0);l_k=0;while((l_x<(this.PotEnd-5.0))){if(!this.Cist(l_x)){l_x+=6.0;}
let b_o=this.NewItem(this.pickm(((l_k%2)===0)),this.At(l_x,0.0),this.YawAt(l_x),(80+(l_k%2)));b_o.S=l_x;F.push(this.Obs,b_o);l_k+=1;l_x+=F.rnd(13.0,17.0);}
}
pickm(p_low_){if(p_low_){return this.MNiska;}
return this.MVisoka;}
pick2(p_n){if((p_n===1)){return "AUUU! JOŠ JEDNA GREŠKA I GOTOVO!";}
return "AUUU! PAZI NA PREPREKE!";}
TickObs(p_DT){let l_fz=0,l_os=0,l_low_=false;this.ObD=999.0;l_fz=(this.P.K2_GetActorLocation().z-90.0);{const _51=this.Obs;for(let _51i=0;_51i<_51.length;_51i++){const b_o=_51[_51i];if(F.valid(b_o)){l_os=b_o.S;l_low_=(b_o.Kind===80);if(!b_o.Hop){if(((l_os>this.S)&&((l_os-this.S)<this.ObD))){this.ObD=(l_os-this.S);this.ObK=b_o.Kind;}
if(((this.PrevS<=l_os)&&(this.S>l_os))){b_o.Hop=true;if(true){if((((l_low_&&(l_fz<24.0)))||((!l_low_&&!this.P.Duck)))){b_o.Caught=true;this.P.SlowT=1.15;this.Sfx("krs",0.8);this.Lives-=1;this.MgTx=this.pick2(this.Lives);this.MgB=1.4;this.Flash=0.4;}else {this.MgHit+=1;if(!l_low_){this.P.DuckOn=false;}
this.Sfx("pogodak",0.8);this.MgTx=F.picks("PRESKOČIO!","PROVUKAO SE!",l_low_);this.MgB=1.0;}
}
}
}else if(b_o.Caught){b_o.T=F.min((b_o.T+(p_DT*4.0)),1.0);b_o.K2_SetActorRotation(F.rot(0.0,((-80.0)*b_o.T),this.YawAt(l_os)),true);}

}
}}
}
TickPotera(p_DT){let l_l=V0,l_near_=0,l_hit=false,l_q=V0,l_v=V0,l_dd=0,l_sp=0,l_dr=V0,l_bl=V0;this.PotG-=p_DT;this.CollT=F.max((this.CollT-p_DT),0.0);this.MgB=F.max((this.MgB-p_DT),0.0);this.TickObs(p_DT);if((this.Lives<=0)){this.MgTx="";this.EndMg(false);return;}
l_l=this.P.K2_GetActorLocation();l_near_=99999.0;l_hit=false;this.SirT-=p_DT;if((this.SirT<=0.0)){this.SirT=4.4;if(this.Pol){this.SirN+=1;if(((this.SirN%3)===0)){this.Sfx("sirena",0.5);}else {this.Ann(F.picks("stani3","stani4",((this.SirN%3)===1)));}
}else {this.Sfx("svirne",0.35);}
}
{const _52=this.Ch;for(let b_i=0;b_i<_52.length;b_i++){const b_m=_52[b_i];if(F.valid(b_m)){l_q=b_m.K2_GetActorLocation();l_v=F.vec((l_l.x-l_q.x),(l_l.y-l_q.y),0.0);l_dd=F.len2(l_v);l_near_=F.min(l_near_,l_dd);l_sp=(F.clamp((480.0+(((l_dd-650.0))*0.2)),470.0,620.0)*this.Lak());if((this.PotG<=0.0)){l_dr=F.scale(F.norm2(l_v),(l_sp*p_DT));b_m.Step(F.vec((l_q.x+l_dr.x),(l_q.y+l_dr.y),l_q.z),F.yawto(F.vec(0.0,0.0,0.0),l_v).yaw,p_DT);}
if((((l_dd<120.0)&&(this.CollT<=0.0))&&(this.PotG<=0.0))){l_hit=true;}
}
}}
this.MgA=(l_near_/100.0);this.MgV=F.clamp((((this.S-this.MgS0))/F.max((this.PotEnd-this.MgS0),1.0)),0.0,1.0);this.PrevS=this.S;if(l_hit){this.Lives-=1;this.CollT=2.5;this.Flash=0.5;this.Sfx("udarac",0.8);if((this.Lives<=0)){this.EndMg(false);return;}
this.MgTx="OTRGAO SI SE! JOŠ JEDNA ŠANSA!";this.MgB=2.0;this.PotG=1.6;{const _53=this.Ch;for(let b_i2=0;b_i2<_53.length;b_i2++){const b_m2=_53[b_i2];if(F.valid(b_m2)){l_bl=this.At(((this.S-9.0)-(F.f(b_i2)*2.0)),this.D);b_m2.K2_SetActorLocation(F.vec(l_bl.x,l_bl.y,0.0),false,true);}
}}
}
if((this.S>=this.PotEnd)){this.EndMg(true);}
}
ClearMg(){if(F.seq(this.Mg,"kadar")){this.Vo.Stop();this.P.Zum=0.0;}
if((this.KrF<3)){this.Pc.SetViewTargetWithBlend(this.P,0.0,"VTBlend_Linear",0.0,false);}
if((this.KrF<3)){this.P.Glava(false);}
this.KrF=3;this.P.Sedi=false;this.P.NoLook=false;if(F.valid(this.KrCam)){this.KrCam.K2_DestroyActor();}
this.UvT=(-1.0);this.Kor=false;this.Ogr.ClearInstances();this.P.Bezi=false;this.P.SlowT=0.0;{const _54=this.Ch;for(let _54i=0;_54i<_54.length;_54i++){const b_a=_54[_54i];if(F.valid(b_a)){b_a.K2_DestroyActor();}
}}
F.clear(this.Ch);{const _55=this.Obs;for(let _55i=0;_55i<_55.length;_55i++){const b_b=_55[_55i];if(F.valid(b_b)){b_b.K2_DestroyActor();}
}}
F.clear(this.Obs);{const _56=this.Cov;for(let _56i=0;_56i<_56.length;_56i++){const b_c=_56[_56i];if(F.valid(b_c)){b_c.K2_DestroyActor();}
}}
F.clear(this.Cov);{const _57=this.Kon;for(let _57i=0;_57i<_57.length;_57i++){const b_d_=_57[_57i];if(F.valid(b_d_)){b_d_.K2_DestroyActor();}
}}
F.clear(this.Kon);}
GoPet(){let l_s=0;this.PetT=0.0;for(let b_i=0,_58=6;b_i<_58;b_i++){l_s=((this.S+7.0)+(F.f(b_i)*3.4));let b_a=this.NewItem(this.MPetarda,this.At(l_s,F.rnd((-3.0),3.0)),0.0,84);F.push(this.Pet,b_a);}
this.Ban="PETARDE!";this.BanSub="Deca bacaju petarde: ne staj u crveni krug!";this.BanT=3.0;this.Sfx("fijuk",0.7);}
TickPet(p_DT){let l_t0=0,l_l=V0,l_te=0,l_q=V0;if((this.PetT<0.0)){return;}
l_t0=this.PetT;this.PetT+=p_DT;l_l=this.P.K2_GetActorLocation();{const _59=this.Pet;for(let b_i=0;b_i<_59.length;b_i++){const b_a=_59[b_i];if(F.valid(b_a)){l_te=(1.8+(F.f(b_i)*0.45));b_a.Mesh.SetRelativeScale3D(F.scale(F.vec(1.0,1.0,1.0),(1.0+(0.08*F.sin((this.PetT*22.0))))));if(((l_t0<l_te)&&(this.PetT>=l_te))){l_q=b_a.K2_GetActorLocation();this.SfxAt("petarda",l_q,1.0);if(F.valid(this.Vat)){this.Vat.Mala(l_q);}
if((((F.len2(F.vsub(l_q,l_l))<175.0)&&(F.slen(this.Mg)===0))&&(this.Dlg<0))){this.Hurt("Petarda! Ogluveo si na jedno uvo.");}
b_a.SetActorHiddenInGame(true);}
}
}}
if((this.PetT>5.5)){this.PetT=(-1.0);{const _60=this.Pet;for(let _60i=0;_60i<_60.length;_60i++){const b_b=_60[_60i];if(F.valid(b_b)){b_b.K2_DestroyActor();}
}}
F.clear(this.Pet);}
}
CanSteal(){return (((((this.P.NearSeller&&(this.P.Sips<=0))&&!this.Busy())&&(this.CardOn===0))&&((this.GateLim()-this.S)>24.0))&&(this.Real>(this.StealS+20.0)));}
TickSteal(){if((this.CanSteal()&&((this.Pc.WasInputKeyJustPressed("F")||this.Pc.WasInputKeyJustPressed("Gamepad_FaceButton_Top"))))){this.StealS=this.Real;this.DlgNpc=null;this.Open(this.NodeI("pivK"));}
}
SetKval(){if(this.UEd){return;}
let b_u=UE.GetGameUserSettings();b_u.SetOverallScalabilityLevel((this.Kval+1));b_u.SetFrameRateLimit(F.pick(120.0,0.0,(this.Ben<(-1))));b_u.SetVSyncEnabled(false);b_u.ApplySettings(false);UE.ExecuteConsoleCommand("r.ScreenPercentage "+F.picks("70",F.picks("85","100",(this.Kval===1)),(this.Kval===0)),this.Pc);}
StartBen(){this.UEd=F.starts(UE.GetCurrentLevelName(false),"UEDPIE");this.Kval=this.Sv.Kval;if(UE.HasLaunchOption("bench")){this.Ben=(-1);this.Test=true;if(UE.HasLaunchOption("kval0")){this.Kval=0;}
if(UE.HasLaunchOption("kval1")){this.Kval=1;}
if(UE.HasLaunchOption("kval2")){this.Kval=2;}
this.BenQ=UE.HasLaunchOption("shots");}
this.SetKval();}
Csv(p_on){this.BenC=p_on;UE.ExecuteConsoleCommand(F.picks("csvprofile start","csvprofile stop",p_on),this.Pc);}
TickBen(p_DT){let l_s=0,l_l=V0;if((this.Ben<(-1))){return;}
this.BenT+=p_DT;if((this.Ben===(-1))){if((this.BenT>6.0)){this.Press(0);this.Call=(-1);this.EvT=900.0;this.Fade=0.0;this.SetF("h_ok");this.SetF("trio");this.SetF("vatromet");{const _61=this.Npcs;for(let _61i=0;_61i<_61.length;_61i++){const b_n=_61[_61i];if(F.valid(b_n)){this.SetF("v_"+b_n.Id);}
}}
this.Ben=0;this.BenT=0.0;}
return;}
if((this.Ben<9)){l_s=F.pick(5.0,F.pick(110.0,F.pick(300.0,F.pick(420.0,F.pick(560.0,F.pick(705.0,F.pick(860.0,F.pick(940.0,1030.0,(this.Ben===7)),(this.Ben===6)),(this.Ben===5)),(this.Ben===4)),(this.Ben===3)),(this.Ben===2)),(this.Ben===1)),(this.Ben===0));if((this.BenT<0.2)){l_l=this.At(l_s,0.0);this.P.K2_SetActorLocation(F.vec(l_l.x,l_l.y,95.0),false,true);this.Pc.SetControlRotation(F.rot(0.0,(-2.0),this.YawAt((l_s+8.0))));}
if(((!this.BenC&&(this.BenT>2.0))&&(this.BenT<3.0))){if(this.BenQ){UE.ExecuteConsoleCommand("HighResShot 1280x720",this.Pc);this.BenC=true;}else {this.Csv(true);}
}
if((this.BenC&&(this.BenT>5.0))){if(this.BenQ){this.BenC=false;}else {this.Csv(false);}
}
if((this.BenT>5.6)){this.Ben+=1;this.BenT=0.0;}
return;}
if((this.Ben===9)){this.Ben=10;this.BenT=0.0;this.StartFilm();return;}
if(((!this.BenC&&(this.BenT>5.0))&&(this.BenT<40.0))){if(!this.BenQ){this.Csv(true);}
}
if((this.BenC&&(this.BenT>45.0))){this.Csv(false);}
if(((this.BenT>48.0)||((this.BenQ&&(this.BenT>8.0))))){UE.QuitGame(this.Pc,"Quit",false);}
}
SetIzb(p_rndm){let l_stari=[],l_mog=[],l_k=0;l_stari=(this.Sv.Izb).slice();F.clear(this.Izb);for(let b_z=0,_62=7;b_z<_62;b_z++){l_mog=(this.Izb).slice();F.clear(l_mog);{const _63=this.TaskZ;for(let b_ti=0;b_ti<_63.length;b_ti++){const b_tz=_63[b_ti];if((b_tz===b_z)){F.push(l_mog,F.g(this.TaskI,b_ti,""));}
}}
l_k=0;if(p_rndm){l_k=F.rndi(0,(F.count(l_mog)-1));if(((F.count(l_mog)>1)&&(F.count(l_stari)===7))){if(F.seq(F.g(l_mog,l_k,""),F.g(l_stari,b_z,""))){l_k=(((l_k+F.rndi(1,(F.count(l_mog)-1))))%F.count(l_mog));}
}
}
F.push(this.Izb,F.g(l_mog,l_k,""));}
}
Oznake(){{const _64=this.Npcs;for(let _64i=0;_64i<_64.length;_64i++){const b_n=_64[_64i];if(F.valid(b_n)){b_n.Marker=(-1);{const _65=this.Izb;for(let b_zi=0;b_zi<_65.length;b_zi++){const b_iz=_65[b_zi];if(F.seq(b_iz,b_n.Id)){b_n.Marker=b_zi;}
}}
}
}}
}
ZG(p_k){let l_i=0;l_i=F.find(this.TaskI,F.g(this.Izb,F.clampi(p_k,0,6),""));if((l_i>=0)){return F.g(this.TaskT,l_i,"");}
return F.g(this.ZGoal,p_k,"");}
JeCilj(p_n){if(!F.valid(p_n)){return false;}
if((p_n.Marker<0)){return false;}
return !this.HasF("z"+F.str(p_n.Marker));}
Posao(){let l_r=false;l_r=false;{const _66=this.Items;for(let _66i=0;_66i<_66.length;_66i++){const b_it=_66[_66i];if(F.valid(b_it)){if(((b_it.Kind>=0)&&(b_it.Kind<4))){l_r=true;}
}
}}
return l_r;}
Vr(p_t){let l_m=0,l_q=0;l_m=((F.trunc(p_t)/60)|0);l_q=(F.trunc(p_t)%60);return F.picks("0","",(l_m<10))+F.str(l_m)+":"+F.picks("0","",(l_q<10))+F.str(l_q);}
Pecat(p_k){let l_t="",l_bs=[],l_df=0;this.SetF("z"+F.str(p_k));this.Rep+=1;this.StampK=p_k;this.StampT=4.2;this.BanT=0.0;this.Sfx("zadatak",0.8);this.Sfx("pecat",1.0);if((p_k<6)){this.Sfx("kapija",0.7);}
this.GoalC=0.0;if((p_k<F.count(this.Spl))){F.setat(this.Spl,p_k,this.Sec,false);}
l_t=F.picks("Pečat "+F.str((p_k+1))+":  ","Dragan:  ",(p_k<6))+this.Vr(this.Sec);l_bs=(this.Sv.BestS).slice();if((F.count(l_bs)===7)){l_df=(this.Sec-F.g(l_bs,p_k,0));if((F.g(l_bs,p_k,0)>1.0)){l_t=l_t+F.picks("   (-","   (+",(l_df<0.0))+this.Vr(F.abs(l_df))+")";}
}
this.Toast(l_t);this.SaveRun();}
Mir(){if((this.Trub>0.0)){if(UE.NotEqual_ObjectObject(this.DlgNpc,this.EvNpc)){this.EndTrub();}
}
if(F.valid(this.EvNpc)){if((UE.NotEqual_ObjectObject(this.DlgNpc,this.EvNpc)&&(this.EvNpc.Follow===1))){this.EvNpc.Follow=2;this.EvNpc.Life=0.0;}
}
if((this.PetT>=0.0)){this.PetT=(-1.0);{const _67=this.Pet;for(let _67i=0;_67i<_67.length;_67i++){const b_b=_67[_67i];if(F.valid(b_b)){b_b.K2_DestroyActor();}
}}
F.clear(this.Pet);}
if(((this.Call>=0)&&(this.Dlg<0))){this.Call=(-1);this.Ring.Stop();}
this.DarkT=0.0;this.EvT=F.max(this.EvT,16.0);}
Smetnje(p_on){if((p_on===!this.Sklon)){return;}
this.Sklon=!p_on;{const _68=this.Mvs;for(let _68i=0;_68i<_68.length;_68i++){const b_m=_68[_68i];if(F.valid(b_m)){b_m.SetActorHiddenInGame(!p_on);b_m.SetActorEnableCollision(p_on);b_m.SetActorTickEnabled(p_on);}
}}
if(!p_on){this.ChoP=this.ChoOn;if(this.ChoOn){this.ChoShow(false);}
}else if(this.ChoP){this.ChoP=false;this.ChoShow(true);}

}
Lak(){return (1.0-(0.06*F.f(F.mini(this.MgTry,5))));}
Rezultat(){if(F.seq(this.Mg,"ritam")){return "Pogodio si "+F.str(this.MgHit)+" od "+F.str(this.MgN)+". Treba bar "+F.str(((((this.MgN+1))/2)|0))+".";}
if(F.seq(this.Mg,"refleks")){return "Pogodio si "+F.str(this.MgHit)+" od "+F.str(F.trunc(this.MgPar))+". Treba bar pola.";}
if(F.seq(this.Mg,"stop")){return "Dobro si parkirao "+F.str(this.MgHit)+" od 3. Treba bar 2.";}
if(F.seq(this.Mg,"mash")){return "Traka je stigla do "+F.str(F.round((F.min(this.MgV,1.0)*100.0)))+"%. Pritiskaj E brže!";}
if(F.seq(this.Mg,"balans")){return "Izdržao si "+F.str(F.trunc(this.MgT))+" od "+F.str(F.trunc(this.MgPar))+" sekundi.";}
if(F.starts(this.Mg,"potera")){return "Uhvatili su te "+F.str(F.round(F.max((this.PotEnd-this.S),1.0)))+" m pre spasa. Ne udaraj u prepreke!";}
if(F.seq(this.Mg,"krij")){return "Našli su te! Čučni iza sanduka i čekaj.";}
if(F.seq(this.Mg,"kadar")){return "U kadru: "+F.str(F.round((this.MgV*100.0)))+"%. Treba bar 55%. Prati ko priča!";}
if(F.seq(this.Mg,"guzva")){return "Dodirnuo si previše ljudi. Sačekaj rupu.";}
if(F.seq(this.Mg,"slikaj")){return "Loše slike. Klikni tek kad je okvir zelen.";}
return "Golub te je stigao. Trči na SHIFT!";}
TickFail(p_DT){this.MgFT+=p_DT;this.P.Locked=true;if(((this.MgFT<0.9)||(this.P.FallT>0.0))){return;}
if(this.KeyOk()){this.Ponovo();}else if((this.Pc.WasInputKeyJustPressed("Q")||this.Pc.WasInputKeyJustPressed("Gamepad_FaceButton_Right"))){this.Odustani();}

}
Ponovo(){let l_t=0,l_s0=0,l_l=V0;this.Sfx("ok",0.6);l_t=this.MgTry;l_s0=this.MgS0;if((((F.starts(this.Mg,"potera")||F.seq(this.Mg,"krij"))||F.seq(this.Mg,"guzva"))||F.seq(this.Mg,"bezi"))){l_l=this.At(l_s0,F.clamp(this.D,(-3.6),3.6));this.P.K2_SetActorLocation(F.vec(l_l.x,l_l.y,100.0),false,true);this.Pc.SetControlRotation(F.rot(0.0,0.0,this.YawAt(l_s0)));this.S=l_s0;this.PrevS=l_s0;this.Fade=0.8;this.FadeTo=0.0;}
this.StartMg(this.MgDef);this.MgTry=l_t;this.MgS0=l_s0;this.MgCd=2.4;this.MgSec=9;if(F.seq(this.Mg,"krij")){this.MgCd=0.0;this.GoMg();}
}
Odustani(){let l_n=0;l_n=this.MgLose;this.MgFl=false;this.MgRdy=true;this.MgTry=0;this.Mg="";this.P.Locked=false;this.Smetnje(true);this.Sfx("los",0.5);if(this.JeCilj(this.DlgNpc)){this.Ban="ZADATAK TE ČEKA";this.BanSub="Bez ovog pečata nema dalje. Vrati se kad si spreman.";this.BanT=3.5;this.GoalC=0.0;}else {this.Open(l_n);}
}
SpawnOgr(p_a,p_b){let l_x=0,l_q=V0,l_ok=false;this.KorW=F.pick(3.3,4.3,F.seq(this.Mg,"guzva"));this.Ogr.ClearInstances();this.Kor=true;l_x=p_a;while((l_x<p_b)){for(let b_sd=0,_69=2;b_sd<_69;b_sd++){l_q=this.At(l_x,((((F.f(b_sd)*2.0)-1.0))*((this.KorW+0.6))));l_ok=true;{const _70=this.Npcs;for(let _70i=0;_70i<_70.length;_70i++){const b_n=_70[_70i];if((F.valid(b_n)&&l_ok)){if(((F.len2(F.vsub(b_n.K2_GetActorLocation(),l_q))<170.0)&&(F.slen(b_n.Nm)>0))){l_ok=false;}
}
}}
if(l_ok){this.Ogr.AddInstance(F.tr(l_q,F.rot(0.0,0.0,this.YawAt(l_x)),F.vec(1.0,1.0,1.0)),true);}
}
l_x+=4.05;}
}
TickKor(){let l_h=0,l_k=0,l_l=V0;if((!this.Kor||(F.abs(this.D)<this.KorW))){return;}
l_h=F.g(this.PH,F.clampi(this.LastI,0,(F.count(this.PH)-1)),0);l_k=(((F.clamp(this.D,(0.0-this.KorW),this.KorW)-this.D))*100.0);l_l=this.P.K2_GetActorLocation();this.P.K2_SetActorLocation(F.vadd(l_l,F.vec((F.cos(l_h)*l_k),(F.sin(l_h)*l_k),0.0)),false,false);this.D=F.clamp(this.D,(0.0-this.KorW),this.KorW);}
Cist(p_x){let l_ok=false,l_c=V0;l_ok=true;l_c=this.At(p_x,0.0);{const _71=this.Npcs;for(let _71i=0;_71i<_71.length;_71i++){const b_n=_71[_71i];if(F.valid(b_n)){if(((F.len2(F.vsub(b_n.K2_GetActorLocation(),l_c))<440.0)&&(F.slen(b_n.Nm)>0))){l_ok=false;}
}
}}
return l_ok;}
TickRok(p_DT){if(((((!this.HasF("vreme")||this.TrZ)||(((this.SanT>=0.0)&&(this.SanT<90.0))))||(this.FilmT>=0.0))||(this.CardOn>0))){return;}
this.Sec+=p_DT;if(this.Busy()){return;}
if(((this.RokM===0)&&(this.Sec>(this.Rok-300.0)))){this.RokM=1;this.Msg("Miloš","Brate, još 5 minuta i idemo kući!");}
if(((this.RokM===1)&&(this.Sec>(this.Rok-60.0)))){this.RokM=2;this.Msg("Miloš","MINUT! Oblačimo jakne!");}
if((!this.HasF("kasno")&&(this.Sec>this.Rok))){this.SetF("kasno");this.RokM=3;this.Msg("Miloš","Brate, odosmo mi. Čekali smo te...");this.Ban="ISTEKLO JE VREME";this.BanSub="Ekipa ide kući. Ipak stigni do kluba!";this.BanT=5.0;this.Sfx("tuzno",0.6);}
}
Rekord(){this.Med=F.picks("KASNO",F.picks("ZLATO",F.picks("SREBRO","BRONZA",(this.Sec<720.0)),(this.Sec<540.0)),this.Kasno);this.NovR=false;if((!this.Kasno&&(((this.Sv.BestT<1.0)||(this.Sec<this.Sv.BestT))))){this.NovR=true;this.Sv.BestT=this.Sec;this.Sv.BestS=(this.Spl).slice();}
}
GoTro(){let l_l=[];if((((this.GateLim()-this.S)<40.0)||(this.S<40.0))){return;}
this.Mir();this.Smetnje(false);this.PhOn=false;this.TroT=0.0;this.TroLd=F.clamp(this.D,(-4.0),4.0);this.TroOk=false;this.TroD=33.0;this.BanT=0.0;let b_a=UE.spawn("/Game/Blueprints/World/BP_Item.BP_Item_C",F.tr(this.At((this.S+33.0),this.TroLd),F.rot(0.0,0.0,(this.YawAt((this.S+33.0))-90.0)),F.vec(1.25,1.25,1.25)));b_a.Init(98,this.MeshTrotinet,F.g(this.SfxS,F.find(this.SfxN,"zvono"),null),600.0);b_a.Scoot=true;b_a.S=(this.S+33.0);b_a.D=this.TroLd;b_a.Mark.SetVisibility(false,true);F.push(this.Items,b_a);this.Tro=b_a;let b_m=UE.spawn("/Game/Blueprints/Characters/BP_NPC.BP_NPC_C",F.tr(this.At((this.S+33.0),this.TroLd),F.rot(0.0,0.0,(this.YawAt((this.S+33.0))+180.0)),F.vec(1.0,1.0,1.0)));b_m.Size=1.12;this.DressEv(b_m,1,false);l_l=(this.EvLook).slice();F.setat(l_l,0,3534.0,false);F.setat(l_l,1,90.0,false);F.setat(l_l,5,1.0,false);F.setat(l_l,6,0.22,false);F.setat(l_l,7,0.01,false);F.setat(l_l,8,0.9,false);F.setat(l_l,9,0.75,false);F.setat(l_l,10,0.05,false);b_m.Look=(l_l).slice();b_m.Build();b_m.Block.SetCollisionEnabled("NoCollision");this.TroJ=b_m;let b_k=this.NewItem(this.MKonus,this.At((this.S+33.0),this.TroLd),(this.YawAt((this.S+33.0))+180.0),83);F.clear(this.Kon);F.push(this.Kon,b_k);this.Ann("trotinet");this.Sfx("svirne",0.7);}
TickScoot(p_a,p_DT){let l_q=V0,l_y=0,l_w=0;p_a.S=(p_a.S-((p_DT*p_a.Speed)/100.0));l_q=this.At(p_a.S,p_a.D);l_y=this.YawAt(p_a.S);l_w=(F.sin((p_a.T*5.0))*4.0);p_a.K2_SetActorLocationAndRotation(F.vec(l_q.x,l_q.y,0.0),F.rot(l_w,0.0,(l_y-90.0)),false,true);if(F.valid(this.TroJ)){this.TroJ.K2_SetActorLocation(F.vec(l_q.x,l_q.y,16.0),false,true);this.TroJ.Pivot.K2_SetWorldRotation(F.rot(l_w,0.0,(l_y+180.0)),false,false);}
if(((F.count(this.Kon)>0)&&!F.starts(this.Mg,"krij"))){if(F.valid(F.g(this.Kon,0,null))){F.g(this.Kon,0,null).K2_SetActorLocationAndRotation(F.vec(l_q.x,l_q.y,5.0),F.rot(0.0,0.0,(l_y+180.0)),false,true);}
}
if(((p_a.T>11.0)||(F.slen(this.Mg)>0))){p_a.Caught=true;if(F.valid(this.TroJ)){this.TroJ.K2_DestroyActor();}
if(!F.seq(this.Mg,"krij")){{const _72=this.Kon;for(let _72i=0;_72i<_72.length;_72i++){const b_c=_72[_72i];if(F.valid(b_c)){b_c.K2_DestroyActor();}
}}
F.clear(this.Kon);}
}
}
TickTro(p_DT){let l_t0=0,l_c=R0,l_y=R0,l_k=0;if((this.UvT<0.0)){this.P.Zum=F.interp(this.P.Zum,F.pick(1.0,0.0,((this.TroT>=0.15)&&(this.TroT<1.7))),p_DT,F.pick(8.0,7.5,((this.TroT>=0.0)&&(this.TroT<1.7))));}
if((this.TroT<0.0)){return;}
l_t0=this.TroT;this.TroT+=p_DT;this.P.Locked=true;this.P.NoLook=true;this.P.PhoneUp=false;if((!F.valid(this.Tro)||(this.TroT>9.0))){this.KrajTro();return;}
l_c=this.P.GetControlRotation();l_y=F.yawto(F.vadd(this.P.K2_GetActorLocation(),F.vec(0.0,0.0,70.0)),F.vadd(this.Tro.K2_GetActorLocation(),F.vec(0.0,0.0,110.0)));l_k=F.min((p_DT*7.0),1.0);this.Pc.SetControlRotation(F.rot(l_c.roll,(F.normaxis(l_c.pitch)+(F.normaxis((F.max(l_y.pitch,(-16.0))-l_c.pitch))*l_k)),(l_c.yaw+(F.normaxis((l_y.yaw-l_c.yaw))*l_k))));this.Tro.Speed=F.pick(430.0,790.0,(this.TroT<1.9));this.TroD=(this.Tro.S-this.S);this.TroOk=((this.TroD<5.6)&&(this.TroD>0.9));if(((F.floor((l_t0*2.4))!==F.floor((this.TroT*2.4)))&&(this.TroD>0.0))){this.Sfx("bip",0.5);}
if(((this.P.K2_GetActorLocation().z<100.0)&&((this.Pc.WasInputKeyJustPressed("SpaceBar")||this.Pc.WasInputKeyJustPressed("Gamepad_FaceButton_Bottom"))))){this.P.LaunchCharacter(F.vec(0.0,0.0,430.0),false,true);}
if((this.TroD<0.75)){if((this.P.K2_GetActorLocation().z>116.0)){this.Toast("Preskočio si trotinet! Ugled +3");this.Rep+=3;this.Sfx("aplauz",0.7);this.Ban="SVAKA ČAST!";this.BanSub="Preskočio si ga kao ogradu.";this.BanT=2.5;this.KrajTro();}else {this.KrajTro();this.Flash=0.4;this.Hurt("Pokosio te trotinet!");}
}
}
KrajTro(){this.TroT=(-1.0);this.Smetnje(true);this.P.Locked=false;this.P.NoLook=false;}
Gost(p_x,p_y,p_yw,p_k,p_clip){let b_m=UE.spawn("/Game/Blueprints/Characters/BP_NPC.BP_NPC_C",F.tr(F.vadd(this.ZurC,F.vec(p_x,p_y,5.0)),F.rot(0.0,0.0,p_yw),F.vec(1.0,1.0,1.0)));this.DressEv(b_m,p_k,true);b_m.Block.SetCollisionEnabled("NoCollision");b_m.HomeYaw=p_yw;if((p_clip===0)){b_m.Dance(900.0);}else {b_m.SetClip(3246.0,288.0);}
F.push(this.Gosti,b_m);return b_m;}
Dvojnik(p_l,p_yw){this.P.SetActorHiddenInGame(true);this.Ja2=this.NovAvatar(p_l,p_yw,this.EmoteA);this.Ja2.Key.SetVisibility(false,false);this.Ja2.Rim.SetVisibility(false,false);}
StartZur(){let l_q=V0,l_an=0,l_r=0,l_gx=0,l_gy=0,l_j=0,l_px=0,l_py=0;this.FinT=0.0;this.ZurT=0.0;this.SkipT=0.0;this.Fade=1.0;this.FadeTo=0.0;this.PhOn=false;this.P.PhoneUp=false;this.P.Alc=0.0;this.P.Drunk=0.0;this.Dance=0.0;this.RainT=0.0;this.Rain.Stop();this.ZurS="";this.Smetnje(false);if(this.Kasno){l_q=this.At(1063.5,0.6);this.P.K2_SetActorLocation(F.vec(l_q.x,l_q.y,95.0),false,true);this.Pc.SetControlRotation(F.rot(0.0,0.0,this.YawAt(1063.0)));this.Dvojnik(F.vec(l_q.x,l_q.y,0.0),this.YawAt(1063.0));this.Sfx("tuzno",0.8);if(F.valid(this.FKas)){this.FKas.GetSequencePlayer().Play();}
return;}
{const _73=this.ZSoba;for(let _73i=0;_73i<_73.length;_73i++){const b_a=_73[_73i];if(F.valid(b_a)){b_a.SetActorHiddenInGame(false);}
}}
this.P.K2_SetActorLocation(F.vadd(this.ZurC,F.vec(1180.0,0.0,97.0)),false,true);this.Pc.SetControlRotation(F.rot(0.0,0.0,0.0));for(let b_i=0,_74=34;b_i<_74;b_i++){l_an=(F.f(b_i)*2.4);l_r=(230.0+(F.f(b_i)*15.5));l_gx=(1150.0+(F.cos(l_an)*l_r));l_gy=(F.sin(l_an)*F.min(l_r,(430.0+(F.f((b_i%5))*52.0))));if(!((((l_gx>1230.0)&&(l_gx<1800.0))&&(F.abs(l_gy)<440.0)))){let b_g0=this.Gost(l_gx,l_gy,(((l_an*57.3)+180.0)+F.rnd((-60.0),60.0)),(b_i%4),(b_i%4));}
}
this.Dvojnik(F.vadd(this.ZurC,F.vec(1180.0,0.0,5.0)),0.0);let b_gm=this.Gost(1215.0,(-128.0),105.0,0,1);let b_g2=this.Gost(2330.0,0.0,180.0,1,1);b_g2.HatMesh=F.g(this.EvHat,2,null);b_g2.Build();b_g2.SetClip(3246.0,288.0);l_j=0;{const _75=this.Npcs;for(let _75i=0;_75i<_75.length;_75i++){const b_n=_75[_75i];if(F.valid(b_n)){if((((F.seq(b_n.Id,"baka")||F.seq(b_n.Id,"miki"))||F.seq(b_n.Id,"nina"))||F.seq(b_n.Id,"velja"))){l_px=F.pick(1262.0,F.pick(1160.0,F.pick(1090.0,1070.0,(l_j===2)),(l_j===1)),(l_j===0));l_py=F.pick(118.0,F.pick(142.0,F.pick((-150.0),80.0,(l_j===2)),(l_j===1)),(l_j===0));l_gy=F.yawto(F.vec(l_px,l_py,0.0),F.vec(1250.0,0.0,0.0)).yaw;b_n.Wk=5;b_n.K2_SetActorLocation(F.vadd(this.ZurC,F.vec(l_px,l_py,5.0)),false,true);b_n.SetActorHiddenInGame(false);b_n.Pivot.K2_SetWorldRotation(F.rot(0.0,0.0,l_gy),false,false);b_n.Hero.PlayAnimation(this.pickan(b_n.HeroEmote,b_n.HeroAnim),true);l_j+=1;}
}
}}
this.Sfx("aplauz",1.0);if(F.valid(this.FZur)){this.FZur.GetSequencePlayer().Play();}
}
pickan(p_a,p_b){if(F.valid(p_a)){return p_a;}
return p_b;}
Kaze(p_id){let l_i=0;l_i=this.NodeI(p_id);if((l_i>=0)){this.VoNode(l_i);this.ZurS=F.g(this.NT,l_i,"");this.ZurN=F.g(this.NS,l_i,"");}
}
TickZur(p_DT){let l_t0=0;l_t0=this.ZurT;this.ZurT+=p_DT;if((this.Fade<0.03)){this.Fade=0.0;}
if((this.Pc.IsInputKeyDown("E")||this.Pc.IsInputKeyDown("Gamepad_FaceButton_Bottom"))){this.SkipT+=p_DT;}else {this.SkipT=F.max((this.SkipT-(p_DT*2.0)),0.0);}
{const _76=this.Gosti;for(let _76i=0;_76i<_76.length;_76i++){const b_g=_76[_76i];if(F.valid(b_g)){b_g.Party=900.0;}
}}
if(this.Kasno){if(((l_t0<3.4)&&(this.ZurT>=3.4))){this.Ring.Play(0.0);this.ZurN="Miloš zove...";this.ZurS="...";}
if(((l_t0<5.6)&&(this.ZurT>=5.6))){this.Ring.Stop();this.Kaze("c9");}
if(((l_t0<14.0)&&(this.ZurT>=14.0))){this.ZurS="";this.Sfx("vat_z",0.4);}
}else {if(((l_t0<0.6)&&(this.ZurT>=0.6))){this.Ann("uspeo");}
if(((l_t0<3.0)&&(this.ZurT>=3.0))){this.Kaze("zu1");}
if(((l_t0<9.0)&&(this.ZurT>=9.0))){this.Kaze("zu2");this.Sfx("aplauz",0.6);}
if(((l_t0<17.5)&&(this.ZurT>=17.5))){this.Kaze("zu3");}
if(((l_t0<22.5)&&(this.ZurT>=22.5))){this.ZurS="";this.Ann("bleja");this.Sfx("aplauz",0.9);}
}
if(((this.ZurT>F.pick(20.0,27.5,this.Kasno))||(((this.SkipT>1.0)&&(this.ZurT>1.0))))){this.Vo.Stop();this.Ring.Stop();this.ZurS="";this.Fin=3;this.FinT=0.0;}
}
LikMx(p_i){let l_a=[];l_a=F.split("2,6,6,12,9,5,4,10,5,10,8,8,9,10,4",",",true);return F.toint(F.g(l_a,p_i,""));}
LikIme(p_i){let l_a=[];l_a=F.split("POL,TEN,OČI,FRIZURA,BOJA KOSE,BRADA,GORNJI DEO,BOJA,ŠARA,DETALJI,PANTALONE,PATIKE,NA GLAVI,BOJA KAPE,NAOČARE",",",true);return F.g(l_a,p_i,"");}
LikTab(p_t){let l_a=[];l_a=F.split("0;1;2|3;4;5|6;7;8;9;10;11|12;13;14","|",true);return F.g(l_a,F.clampi(p_t,0,3),"");}
LikIko(p_i){let l_a=[];l_a=F.split("34,-1,-1,0,-1,12,30,-1,-1,-1,-1,-1,17,-1,26",",",true);return F.toint(F.g(l_a,p_i,""));}
LikOpis(p_i){let l_s="",l_a=[];l_s="";if((p_i===0)){l_s="Muško,Žensko";}
if((p_i===3)){l_s="Čupava,Fejd,Zalizana,Kovrdžava,Na nulu,Duga,Paž,Šiške,Rep,Punđa,Pletenice,Ćelav";}
if((p_i===5)){l_s="Bez brade,Čekinje,Brkovi,Kozja,Puna brada";}
if((p_i===6)){l_s="Duks,Puf jakna,Trenerka,Bunda";}
if((p_i===8)){l_s="Bez,Pruge,Pola-pola,Maskirna,Kockice";}
if((p_i===12)){l_s="Ništa,Kačket,Kačket unazad,Zimska kapa,Kapa s kićankom,Deda Mraz,Šajkača,Žurka,Slušalice";}
if((p_i===14)){l_s="Bez naočara,Obične,Za sunce,Zvezde";}
if((F.slen(l_s)===0)){return "";}
l_a=F.split(l_s,",",true);return F.g(l_a,F.clampi(F.g(this.Lik,p_i,0),0,(F.count(l_a)-1)),"");}
Boja(p_t,p_i){let l_s="",l_a=[],l_b=[];l_s="";if((p_t===1)){l_s=".74,.50,.38;.62,.38,.27;.50,.285,.185;.36,.19,.115;.22,.108,.062;.115,.055,.034";}
if((p_t===2)){l_s=".10,.045,.018;.17,.10,.03;.09,.20,.08;.06,.19,.42;.22,.27,.32;.03,.02,.015";}
if((p_t===4)){l_s=".012,.01,.009;.045,.022,.011;.13,.062,.026;.36,.2,.07;.72,.52,.24;.3,.065,.018;.55,.55,.57;.75,.06,.3;.05,.2,.7";}
if((((p_t===7)||(p_t===9))||(p_t===13))){l_s=".02,.02,.024;.75,.75,.77;.62,.025,.03;.03,.09,.5;.02,.27,.1;.8,.42,.02;.85,.1,.4;.22,.05,.5;.02,.4,.5;.2,.2,.22";}
if((p_t===10)){l_s=".018,.018,.022;.16,.16,.18;.03,.06,.2;.12,.2,.38;.24,.18,.1;.06,.1,.05;.6,.6,.62;.4,.03,.05";}
if((p_t===11)){l_s=".8,.8,.82;.02,.02,.024;.65,.03,.03;.04,.12,.6;.05,.45,.15;.85,.45,.03;.8,.12,.42;.3,.08,.6";}
l_a=F.split(l_s,";",true);l_b=F.split(F.g(l_a,F.clampi(p_i,0,(F.count(l_a)-1)),""),",",true);return F.vec(F.tofloat(F.g(l_b,0,"")),F.tofloat(F.g(l_b,1,"")),F.tofloat(F.g(l_b,2,"")));}
PodesiLik(){let l_s=[];if((F.count(this.Lik)!==15)){l_s=F.split("0,1,0,0,1,0,0,2,0,1,2,0,0,3,0",",",true);F.clear(this.Lik);{const _77=l_s;for(let _77i=0;_77i<_77.length;_77i++){const b_x=_77[_77i];F.push(this.Lik,F.toint(b_x));}}
}
{const _78=this.Lik;for(let b_i=0;b_i<_78.length;b_i++){const b_v=_78[b_i];F.setat(this.Lik,b_i,F.clampi(b_v,0,(this.LikMx(b_i)-1)),false);}}
if((F.g(this.Lik,0,0)===1)){F.setat(this.Lik,5,0,false);}
}
Cpd(p_c,p_k,p_q){p_c.SetCustomPrimitiveDataFloat(p_k,p_q.x);p_c.SetCustomPrimitiveDataFloat((p_k+1),p_q.y);p_c.SetCustomPrimitiveDataFloat((p_k+2),p_q.z);}
Boji(p_c){this.Cpd(p_c,0,this.Boja(1,F.g(this.Lik,1,0)));this.Cpd(p_c,3,this.Boja(4,F.g(this.Lik,4,0)));this.Cpd(p_c,6,this.Boja(7,F.g(this.Lik,7,0)));this.Cpd(p_c,9,this.Boja(9,F.g(this.Lik,9,0)));this.Cpd(p_c,12,this.Boja(10,F.g(this.Lik,10,0)));this.Cpd(p_c,15,this.Boja(11,F.g(this.Lik,11,0)));this.Cpd(p_c,20,this.Boja(2,F.g(this.Lik,2,0)));this.Cpd(p_c,23,this.Boja(13,F.g(this.Lik,13,0)));p_c.SetCustomPrimitiveDataFloat(18,F.f(F.g(this.Lik,8,0)));p_c.SetCustomPrimitiveDataFloat(19,F.pick(0.8,0.0,(F.g(this.Lik,5,0)===1)));}
Obuci(p_b,p_h,p_k,p_n,p_z){let l_sk=false;l_sk=((F.g(this.Lik,12,0)>0)&&(F.g(this.Lik,12,0)<7));p_b.SetSkeletalMeshAsset(F.g(this.BodyL,((F.g(this.Lik,0,0)*4)+F.g(this.Lik,6,0)),null));if(l_sk){p_h.SetStaticMesh(F.g(this.HairH,F.g(this.Lik,3,0),null));}else {p_h.SetStaticMesh(F.g(this.HairL,F.g(this.Lik,3,0),null));}
p_k.SetStaticMesh(F.g(this.HatL,F.g(this.Lik,12,0),null));p_n.SetStaticMesh(F.g(this.GlsL,F.g(this.Lik,14,0),null));p_z.SetStaticMesh(F.g(this.BrdL,F.g(this.Lik,5,0),null));this.Boji(p_b);this.Boji(p_h);this.Boji(p_k);this.Boji(p_n);this.Boji(p_z);this.NaGlavu(p_h,p_b);this.NaGlavu(p_k,p_b);this.NaGlavu(p_n,p_b);this.NaGlavu(p_z,p_b);}
NaGlavu(p_c,p_b){p_c.K2_AttachToComponent(p_b,F.name("Head"),"KeepRelative","KeepRelative","KeepRelative",false);}
ObuciIgraca(){this.PodesiLik();this.Obuci(this.P.Mesh,this.P.Hair,this.P.Hat,this.P.Glasses,this.P.Beard);this.P.Glava(false);}
ObuciAv(){let l_kp=0;if(F.valid(this.Av)){l_kp=F.g(this.Lik,12,0);if(((this.Mode===6)&&(this.LikT===1))){F.setat(this.Lik,12,0,false);}
this.Obuci(this.Av.Body,this.Av.Hair,this.Av.Hat,this.Av.Glasses,this.Av.Beard);F.setat(this.Lik,12,l_kp,false);}
}
NovAvatar(p_l,p_y,p_anim){let b_a=UE.spawn("/Game/Blueprints/Characters/BP_PlayerAvatar.BP_PlayerAvatar_C",F.tr(p_l,F.rot(0.0,0.0,p_y),F.vec(1.0,1.0,1.0)));this.Obuci(b_a.Body,b_a.Hair,b_a.Hat,b_a.Glasses,b_a.Beard);b_a.Body.PlayAnimation(p_anim,true);return b_a;}
LobKam(){if((this.Mode===6)){if((this.LikT===0)){return F.vec(425.0,92.0,117.0);}
if((this.LikT===1)){return F.vec(118.0,25.0,171.0);}
if((this.LikT===2)){return F.vec(360.0,76.0,124.0);}
return F.vec(128.0,27.0,174.0);}
return F.vec(330.0,92.0,92.0);}
OtvoriLobi(){this.PodesiLik();if((this.Lob&&F.valid(this.Av))){return;}
this.Lob=true;this.LobT=0.0;this.LikR=0.0;this.LikRc=0.0;this.Smetnje(false);if(!F.valid(this.Av)){this.Av=this.NovAvatar(this.At(this.LobS,this.LobD),((this.YawAt(this.LobS)+180.0)+this.LobY),this.IdleA);}
this.LobC=this.LobKam();this.Av.Cam.K2_SetRelativeLocation(this.LobC,false,false);this.P.SetActorHiddenInGame(true);this.Pc.SetViewTargetWithBlend(this.Av,0.0,"VTBlend_Cubic",0.0,false);this.GoalOk=false;this.TickStr(0.0);{const _79=this.Npcs;for(let _79i=0;_79i<_79.length;_79i++){const b_n=_79[_79i];if(F.valid(b_n)){if((F.len2(F.vsub(b_n.K2_GetActorLocation(),this.At(this.LobS,this.LobD)))<1100.0)){b_n.SetActorHiddenInGame(true);}
}
}}
}
ZatvoriLobi(){if(!this.Lob){return;}
this.Lob=false;this.Smetnje(true);this.Pc.SetViewTargetWithBlend(this.P,0.0,"VTBlend_Cubic",0.0,false);this.P.SetActorHiddenInGame(false);if(F.valid(this.Av)){this.Av.K2_DestroyActor();}
this.Av=null;this.ObuciIgraca();{const _80=this.Npcs;for(let _80i=0;_80i<_80.length;_80i++){const b_n=_80[_80i];if(F.valid(b_n)){if((b_n.Wk!==5)){b_n.SetActorHiddenInGame(false);}
}
}}
}
TickLobi(p_DT){let l_k=0,l_m=false,l_sw=0;if((!this.Lob||!F.valid(this.Av))){return;}
this.LobT+=p_DT;l_k=F.min((p_DT*4.5),1.0);this.LobC=F.vlerp(this.LobC,this.LobKam(),l_k);l_m=(this.Mode!==6);l_sw=F.pick(1.0,0.12,l_m);if(l_m){this.LikR=0.0;}
this.Av.Cam.K2_SetRelativeLocation(F.vadd(this.LobC,F.vec(((8.0*l_sw)*F.sin((this.LobT*0.21))),((9.0*l_sw)*F.sin((this.LobT*0.17))),((4.0*l_sw)*F.sin((this.LobT*0.13))))),false,false);this.LobP=F.interp(this.LobP,F.pick(3.0,(-3.0),l_m),p_DT,3.0);this.Av.Cam.K2_SetRelativeRotation(F.rot(0.0,this.LobP,180.0),false,false);this.LikRc=F.interp(this.LikRc,this.LikR,p_DT,9.0);this.Av.Body.K2_SetRelativeRotation(F.rot(0.0,0.0,((this.LikRc-90.0)+F.pick((-10.0),(-14.0),l_m))),false,false);this.LobF-=p_DT;if(((this.LobF<=0.0)&&F.valid(this.Vat))){this.LobF=F.rnd(1.6,4.2);this.Vat.Sa(F.rndi(0,12),F.rndi(0,3),F.rnd(3200.0,5600.0),F.hsv(F.rnd(0.0,360.0),0.8,1.0,1.0),F.rnd(8000.0,14000.0));}
}
OtvoriLik(){this.OtvoriLobi();this.LikT=0;}
ZatvoriLik(){this.Sv.Lik=(this.Lik).slice();this.ObuciIgraca();this.SaveSet();}
LikMenjaj(p_i,p_d){let l_m=0;l_m=this.LikMx(p_i);if(((p_i===5)&&(F.g(this.Lik,0,0)===1))){return;}
F.setat(this.Lik,p_i,((((F.g(this.Lik,p_i,0)+p_d)+l_m))%l_m),false);if((p_i===0)){F.setat(this.Lik,3,F.picki(5,0,(F.g(this.Lik,0,0)===1)),false);F.setat(this.Lik,5,0,false);}
this.Sfx("klik",0.5);this.ObuciAv();}
LikSluc(){let l_m=0;for(let b_i=0,_81=15;b_i<_81;b_i++){l_m=this.LikMx(b_i);F.setat(this.Lik,b_i,F.rndi(0,(l_m-1)),false);}
if((F.g(this.Lik,0,0)===1)){F.setat(this.Lik,5,0,false);F.setat(this.Lik,3,F.rndi(5,10),false);}else {F.setat(this.Lik,3,F.picki(11,F.rndi(0,4),(F.rnd(0.0,1.0)<0.08)),false);}
if(((F.g(this.Lik,4,0)>5)&&(F.rnd(0.0,1.0)<0.6))){F.setat(this.Lik,4,F.rndi(0,5),false);}
if((F.g(this.Lik,9,0)===F.g(this.Lik,7,0))){F.setat(this.Lik,9,F.picki(1,0,(F.g(this.Lik,7,0)===0)),false);}
if((F.rnd(0.0,1.0)<0.5)){F.setat(this.Lik,12,0,false);}
if((F.rnd(0.0,1.0)<0.6)){F.setat(this.Lik,14,0,false);}
this.ObuciAv();this.Sfx("ok",0.5);}
LikIdi(p_t){this.LikT=(((p_t+4))%4);this.Btn=0;this.Sfx("klik",0.5);this.ObuciAv();}
TickLikKeys(){let l_a=[],l_n=0,l_k=0,l_q=0;l_a=F.split(this.LikTab(this.LikT),";",true);l_n=F.count(l_a);this.BtnN=(l_n+2);l_k=this.KeyDir();if((l_k===1)){this.Btn=(((this.Btn+1))%this.BtnN);this.Sfx("klik",0.4);}
if((l_k===2)){this.Btn=((((this.Btn+this.BtnN)-1))%this.BtnN);this.Sfx("klik",0.4);}
if(((this.Btn<l_n)&&(((l_k===0)||(l_k===3))))){this.LikMenjaj(F.toint(F.g(l_a,this.Btn,"")),((l_k-1)-F.picki(1,0,(l_k===3))));}
l_q=this.KeyNum();if((l_q>=0)){this.LikIdi(l_q);return;}
if(this.KeyOk()){if((this.Btn<l_n)){this.LikMenjaj(F.toint(F.g(l_a,this.Btn,"")),1);}else {this.LikDugme((this.Btn-l_n));}
}else if(this.KeyBack()){this.LikDugme(2);}

}
LikDugme(p_b){if((p_b===0)){this.LikSluc();return;}
this.ZatvoriLik();this.Sfx("ok",0.6);if((this.LikNov&&(p_b===1))){this.LikNov=false;this.NovaIgra();return;}
this.LikNov=false;this.GoMode(0);}
NovaIgra(){this.Sv.HasRun=false;this.SetIzb(true);this.Oznake();this.EvT=75.0;this.GoMode(1);this.Fade=1.0;this.Zone=(-1);this.Call=this.NodeI("c0");this.CallN=1;this.CallT=(-4.0);}
Rod(p_t){let l_r="",l_a=[],l_q=[];if((F.count(this.Lik)!==15)){return p_t;}
if((F.g(this.Lik,0,0)===0)){return p_t;}
l_r=p_t;l_a=F.split(this.RodT,"|",true);{const _82=l_a;for(let _82i=0;_82i<_82.length;_82i++){const b_p_=_82[_82i];l_q=F.split(b_p_,">",true);l_r=F.repl(l_r,F.g(l_q,0,""),F.g(l_q,1,""),"CaseSensitive");}}
return l_r;}
GoUvod(){let l_pol=false;this.UvT=0.0;this.UvS=this.S;this.UvI=null;this.UvTx="EJ, STANI!";this.UvPod="Policija te je primetila!";this.P.Locked=true;this.P.NoLook=true;if(F.seq(this.Mg,"bezi")){this.UvTx="GRUUU!!!";this.UvPod="Golub Obrad te je izabrao.";this.UvI=UE.spawn("/Game/Blueprints/World/BP_Item.BP_Item_C",F.tr(this.At((this.S-10.0),F.clamp(this.D,(-3.0),3.0)),F.rot(0.0,0.0,this.YawAt(this.S)),F.vec(1.5,1.5,1.5)));this.UvI.Init(99,this.MeshGolub,null,400.0);this.UvI.Mark.SetVisibility(false,true);return;}
l_pol=F.seq(this.Mg,"potera");if(!l_pol){this.UvTx="EJ! STANI BRE!";this.UvPod=F.picks("Kum Žuti i momci hoće da popričaju.","Dule i ortak hoće svoje pare!",F.has(this.MgTit,"ŽUT",false,false));}
this.SpawnLov((this.S-15.0),F.clamp((this.D-0.9),(-3.4),2.4),0,l_pol);this.SpawnLov((this.S-17.5),F.clamp((this.D+1.2),(-2.4),3.4),1,l_pol);}
TickUvod(p_DT){let l_t0=0,l_c=R0,l_pl=V0,l_cilj=V0,l_ds=0,l_q=V0,l_y=R0,l_k=0;l_t0=this.UvT;this.UvT+=p_DT;this.P.Locked=true;this.P.NoLook=true;l_c=this.P.GetControlRotation();l_pl=F.vadd(this.P.K2_GetActorLocation(),F.vec(0.0,0.0,70.0));l_cilj=F.vsub(F.vadd(l_pl,F.scale(F.fwd(F.rot(0.0,0.0,this.YawAt(this.UvS))),500.0)),F.vec(0.0,0.0,30.0));if((this.UvT<2.9)){if(F.valid(this.UvI)){l_cilj=F.vadd(this.UvI.K2_GetActorLocation(),F.vec(0.0,0.0,(100.0+(12.0*F.abs(F.sin((this.UvT*9.0)))))));this.UvI.K2_SetActorLocation(F.vadd(this.At((this.UvS-10.0),F.clamp(this.D,(-3.0),3.0)),F.vec(0.0,0.0,(14.0*F.abs(F.sin((this.UvT*9.0)))))),false,true);}
{const _83=this.Ch;for(let b_i=0;b_i<_83.length;b_i++){const b_m=_83[b_i];if(F.valid(b_m)){l_ds=(((this.UvS-9.0)-(F.f(b_i)*2.2))-(6.0*F.clamp((1.0-(this.UvT/1.1)),0.0,1.0)));l_q=this.At(l_ds,F.clamp((this.D+F.pick(1.2,(-0.4),(b_i===1))),(-3.4),3.4));b_m.Step(l_q,this.YawAt(l_ds),p_DT);if(((l_t0<1.1)&&(this.UvT>=1.1))){b_m.SetClip(1554.0,396.0);}
if((b_i===0)){l_cilj=F.vadd(l_q,F.vec(0.0,0.0,152.0));}
}
}}
}
this.P.Zum=F.interp(this.P.Zum,F.pick(F.pick(0.72,0.9,F.valid(this.UvI)),0.0,((this.UvT>0.45)&&(this.UvT<2.7))),p_DT,6.5);l_y=F.yawto(l_pl,l_cilj);l_k=F.min((p_DT*F.pick(9.0,8.0,(this.UvT<2.9))),1.0);this.Pc.SetControlRotation(F.rot(l_c.roll,(F.normaxis(l_c.pitch)+(F.normaxis((l_y.pitch-l_c.pitch))*l_k)),(l_c.yaw+(F.normaxis((l_y.yaw-l_c.yaw))*l_k))));if(((l_t0<0.95)&&(this.UvT>=0.95))){if(F.valid(this.UvI)){this.Sfx("gru",1.0);}else if(F.seq(this.Mg,"potera")){this.Ann("stani");this.SirN=0;}else {this.Ann("stani2");this.Sfx("svirne",0.3);}

}
if((this.UvT>3.7)){this.UvT=(-1.0);this.P.Zum=0.0;this.P.NoLook=false;}
}
GoKrij(){let l_g_=0,l_i=0,l_d=0,l_cs=0,l_cd=0,l_o=V0,l_y=R0;this.PotEnd=F.min((this.S+this.MgPar),(this.GateLim()-6.0));this.SpawnOgr((this.S-4.0),(this.PotEnd+2.0));this.MgV=0.0;this.MgHit=0;this.MgTx="";F.clear(this.GSt);F.clear(this.GLat);F.clear(this.GDn);this.KrHv=0.0;this.KrN=0.0;this.NovSan((this.S+5.0),(-2.1));l_g_=(this.S+15.5);l_i=0;while((l_g_<(this.PotEnd-5.0))){l_d=F.pick((-2.1),2.1,((l_i%2)===0));this.NovSan((l_g_-4.7),l_d);this.NovSan((l_g_+4.7),l_d);this.SpawnLov(l_g_,(0.0-l_d),l_i,false);let b_kk=this.NewItem(this.MKonus,this.At(l_g_,0.0),0.0,83);b_kk.S=l_g_;b_kk.D=l_d;F.push(this.Kon,b_kk);F.push(this.GSt,0);F.push(this.GLat,(0.0-l_d));F.push(this.GDn,0);l_g_+=16.0;l_i+=1;}
this.P.Locked=true;this.P.NoLook=true;this.KrT=0.0;this.KrC=0.0;if((this.MgTry>0)){this.IdiIza();return;}
this.KrF=0;this.P.Glava(true);l_cs=F.g(this.Cov,0,null).S;l_cd=F.g(this.Cov,0,null).D;l_o=F.vadd(this.At((l_cs+2.7),(l_cd+2.3)),F.vec(0.0,0.0,185.0));l_y=F.yawto(l_o,F.vadd(this.At((l_cs-1.6),l_cd),F.vec(0.0,0.0,95.0)));this.KrCam=UE.spawn("/Script/Engine.CameraActor",F.tr(l_o,l_y,F.vec(1.0,1.0,1.0)));this.Pc.SetViewTargetWithBlend(this.KrCam,0.55,"VTBlend_Cubic",0.0,false);}
NovSan(p_s,p_d){let b_c=this.NewItem(this.MSanduk,this.At(p_s,p_d),this.YawAt(p_s),82);b_c.S=p_s;b_c.D=p_d;b_c.SetActorScale3D(F.vec(1.0,1.35,0.8));b_c.Mesh.SetCollisionProfileName(F.name("BlockAll"),true);F.push(this.Cov,b_c);}
IdiIza(){let l_l=V0;l_l=this.At((F.g(this.Cov,0,null).S-1.35),F.g(this.Cov,0,null).D);this.P.K2_SetActorLocation(F.vec(l_l.x,l_l.y,96.0),false,true);this.P.Sedi=true;this.KrF=2;this.KrT=0.0;this.Pc.SetControlRotation(F.rot(0.0,(-4.0),this.YawAt(F.g(this.Cov,0,null).S)));}
TickKrU(p_DT){let l_cs=0,l_l=V0,l_q=V0,l_v=V0,l_c=R0;this.KrT+=p_DT;this.P.Locked=true;this.P.NoLook=true;this.MgV=0.0;this.MgSt=2;l_cs=F.g(this.Cov,0,null).S;l_l=this.P.K2_GetActorLocation();l_q=this.At((l_cs-1.35),F.g(this.Cov,0,null).D);l_v=F.vec((l_q.x-l_l.x),(l_q.y-l_l.y),0.0);if((this.KrF===0)){if(((F.len2(l_v)<22.0)||(this.KrT>4.0))){this.P.CharacterMovement.Velocity=F.vec(0.0,0.0,0.0);this.IdiIza();this.KrF=1;return;}
if((this.KrT>0.3)){this.P.CharacterMovement.Velocity=F.scale(F.norm2(l_v),240.0);}
l_c=this.P.GetControlRotation();this.Pc.SetControlRotation(F.rot(0.0,0.0,(l_c.yaw+(F.normaxis((F.yawto(F.vec(0.0,0.0,0.0),l_v).yaw-l_c.yaw))*F.min((p_DT*7.0),1.0)))));return;}
if((this.KrF===1)){if((this.KrT>1.35)){this.Pc.SetViewTargetWithBlend(this.P,0.5,"VTBlend_Cubic",0.0,false);this.KrF=2;this.KrT=0.0;this.Sfx("bip",0.5);}
return;}
if((this.KrT>0.42)){this.P.Glava(false);}
if(((this.KrT>0.55)&&this.P.DuckK)){this.KrF=3;this.KrT=0.0;this.KrC=1.5;this.P.Sedi=false;this.P.Locked=false;this.P.NoLook=false;this.Sfx("ok",0.6);if(F.valid(this.KrCam)){this.KrCam.K2_DestroyActor();}
}
}
Iza(){let l_r=false,l_ds=0;if(!this.P.Duck){return false;}
l_r=false;{const _84=this.Cov;for(let _84i=0;_84i<_84.length;_84i++){const b_c=_84[_84i];if(F.valid(b_c)){l_ds=(b_c.S-this.S);if((((l_ds>(-0.3))&&(l_ds<2.6))&&(F.abs((b_c.D-this.D))<1.65))){l_r=true;}
}
}}
return l_r;}
TickKrij(p_DT){let l_l=V0,l_see=false,l_cuju=false,l_bl=0,l_blS=0,l_iza=false,l_kk=null,l_gs=0,l_gd=0,l_u=0,l_gl=false,l_lt=0,l_lc=0,l_q=V0,l_yy=0,l_tk=0,l_v=V0,l_dd=0,l_an=0,l_od=0,l_st=0;l_l=this.P.K2_GetActorLocation();l_see=false;l_cuju=false;l_bl=999.0;l_blS=0;l_iza=this.Iza();this.KrC=F.max((this.KrC-p_DT),0.0);this.BubT=F.max((this.BubT-p_DT),0.0);{const _85=this.Ch;for(let b_i=0;b_i<_85.length;b_i++){const b_m=_85[b_i];if((F.valid(b_m)&&(b_i<F.count(this.Kon)))){l_kk=F.g(this.Kon,b_i,null);l_gs=l_kk.S;l_gd=l_kk.D;l_u=((this.MgT+(F.f(b_i)*3.7))+1.0);l_u=(l_u-(F.floor((l_u/11.0))*11.0));l_gl=(l_u<5.4);l_lt=F.pick((0.0-(l_gd*((0.85+(0.35*F.sin((l_u*1.05))))))),(0.0-(l_gd*1.12)),l_gl);l_lc=F.g(this.GLat,b_i,0);l_lc+=F.clamp((l_lt-l_lc),(0.0-(p_DT*1.7)),(p_DT*1.7));F.setat(this.GLat,b_i,l_lc,false);l_q=this.At(l_gs,l_lc);l_yy=((this.YawAt(l_gs)+180.0)+(36.0*F.sin((l_u*1.25))));if(!l_gl){l_yy=(F.yawto(this.At(l_gs,l_gd),this.At(l_gs,(0.0-l_gd))).yaw+(14.0*F.sin((l_u*2.0))));}
b_m.Step(F.vec(l_q.x,l_q.y,0.0),l_yy,p_DT);l_tk=b_m.Turn;l_kk.K2_SetActorLocationAndRotation(F.vec(l_q.x,l_q.y,4.0),F.rot(0.0,0.0,l_tk),false,true);l_v=F.vec((l_l.x-l_q.x),(l_l.y-l_q.y),0.0);l_dd=F.len2(l_v);l_an=F.abs(F.normaxis((F.yawto(F.vec(0.0,0.0,0.0),l_v).yaw-l_tk)));l_od=F.abs(F.normaxis(((this.YawAt(l_gs)+180.0)-l_tk)));l_st=F.picki(1,0,(l_od>62.0));if(((l_st===1)&&(l_u>9.8))){l_st=3;}
if(((this.KrF===3)&&(this.KrC<=0.0))){if((l_dd<150.0)){this.MgV+=(p_DT*2.2);l_see=true;l_st=2;}
if(((l_dd<900.0)&&(this.P.Speed>300.0))){l_cuju=true;l_st=2;}
if(((((this.S<(l_gs+0.4))&&!l_iza)&&(l_dd<F.pick(1040.0,1450.0,this.P.Duck)))&&(l_an<F.pick(23.0,32.0,this.P.Duck)))){l_see=true;l_st=2;}
}
if((((l_st===2)&&(F.g(this.GSt,b_i,0)!==2))&&(this.BubT<=0.0))){this.BubT=6.0;this.Ann("kotamo");}
F.setat(this.GSt,b_i,l_st,false);if(((l_gs>(this.S-0.5))&&((l_gs-this.S)<l_bl))){l_bl=(l_gs-this.S);l_blS=l_st;}
}
}}
if((this.KrF<3)){this.TickKrU(p_DT);return;}
if((l_see||l_cuju)){this.KrN=1.2;this.MgSt=1;this.MgV+=((p_DT*F.pick(0.42,0.8,this.P.Duck))*this.Lak());if((F.rnd(0.0,1.0)<(p_DT*5.0))){this.Sfx("bip",0.4);}
}else {this.MgSt=F.picki(2,0,l_iza);this.MgV=F.max((this.MgV-(p_DT*F.pick(0.75,0.3,l_iza))),0.0);if((this.KrN>0.0)){this.KrN-=p_DT;if(((this.KrN<=0.0)&&(this.MgV<0.6))){this.Ann("nista");}
}
}
if(l_see){this.MgTx="VIDE TE! Čučni iza sanduka!";}else if(l_cuju){this.MgTx="ČUJU TE! Ne trči!";}else if((l_bl>13.0)){this.MgTx="Šunjaj se do sledećeg sanduka";}else if((l_blS===1)){this.MgTx="Ne gleda: SAD KRENI!";}else if((l_blS===3)){this.MgTx="Okreće se! Brzo iza sanduka!";}else if(l_iza){this.MgTx="Sakriven si. Čekaj da se okrene...";}else {this.MgTx="Gleda ovamo: brzo iza sanduka!";}





this.Iza_=l_iza;this.MgB=F.clamp((((this.S-this.MgS0))/F.max((this.PotEnd-this.MgS0),1.0)),0.0,1.0);if((this.MgV>=1.0)){this.Sfx("los",0.9);this.EndMg(false);}else if((this.S>=this.PotEnd)){this.EndMg(true);}

}
Zivo(p_id){return (((((F.seq(p_id,"trc")||F.seq(p_id,"tr5a"))||F.seq(p_id,"trw"))||F.seq(p_id,"sn3"))||F.seq(p_id,"sn5"))||F.seq(p_id,"tr4a"));}
TickKadar(p_DT){let l_i=0,l_c=V0,l_r=R0,l_q=R0,l_gur=0,l_on=false;this.P.Locked=true;this.TrZ=true;this.P.Zum=F.interp(this.P.Zum,0.3,p_DT,4.0);this.KdT+=p_DT;if(((this.KdI<0)||(((this.KdT>0.8)&&!this.Vo.IsPlaying())))){this.KdI+=1;this.KdT=0.0;if((this.KdI>5)){this.EndMg((this.MgV>=0.55));return;}
l_i=this.NodeI("sn"+F.str((this.KdI+1)));this.VoNode(l_i);this.MgTx=F.g(this.NT,l_i,"");this.KdN=F.g(this.NS,l_i,"");{const _86=this.Npcs;for(let _86i=0;_86i<_86.length;_86i++){const b_n=_86[_86i];if(F.valid(b_n)){if((F.seq(b_n.Nm,this.KdN)&&(F.len2(F.vsub(b_n.K2_GetActorLocation(),this.P.K2_GetActorLocation()))<2500.0))){this.KdM=b_n;if(this.Zivo(F.g(this.NId,l_i,""))){b_n.Gluma();}
}
}
}}
}
if(!F.valid(this.KdM)){return;}
l_c=UE.GetPlayerCameraManager(0).GetCameraLocation();l_r=F.yawto(l_c,F.vadd(this.KdM.K2_GetActorLocation(),F.vec(0.0,0.0,150.0)));l_q=this.Pc.GetControlRotation();l_gur=F.pick(55.0,0.0,((this.KdI===2)&&(this.KdT<0.45)));this.Pc.SetControlRotation(F.rot(l_q.roll,(F.normaxis(l_q.pitch)+((F.sin((this.MgT*1.9))*p_DT)*2.0)),(l_q.yaw+((((F.sin((this.MgT*1.3))*4.0)+l_gur))*p_DT))));l_on=((F.abs(F.normaxis((l_r.yaw-l_q.yaw)))<9.0)&&(F.abs(F.normaxis((l_r.pitch-l_q.pitch)))<12.0));this.MgB=F.pick(1.0,0.0,l_on);if((this.KdT>1.1)){this.KdUk+=p_DT;if(l_on){this.KdOk+=p_DT;}
this.MgV=(this.KdOk/F.max(this.KdUk,0.01));}
this.MgA=F.clamp((this.MgA+(p_DT*F.pick(820.0,(-300.0),l_on))),900.0,20000.0);}
picks2(p_x){if((p_x>0.0)){return ((0.0-p_x)-0.4);}
return (0.4-p_x);}
TickProlaz(p_DT){let l_cs=0,l_l=V0;if((((!F.valid(this.Cho)||!this.HasF("trio"))||this.Sklon)||this.GoOn)){return;}
l_cs=this.SOf(this.Cho.K2_GetActorLocation(),(-1));if((this.ChK===0)){this.ChPt-=p_DT;if((this.ChoOn&&(F.abs((l_cs-this.S))>45.0))){this.ChoShow(false);}
if(((((((((this.ChPt<=0.0)&&(this.Dlg<0))&&(this.CardOn===0))&&(this.AttT<=0.0))&&(this.Call<0))&&(this.SanT<0.0))&&(this.S>150.0))&&(this.S<1010.0))){if(this.ChoOn){this.ChoShow(false);}
this.ChDr=F.pick(1.0,(-1.0),(F.rnd(0.0,1.0)<0.6));this.ChSd=F.pick((-1.4),1.4,(this.D>0.0));this.ChSt=0.0;l_l=this.At((this.S-(this.ChDr*30.0)),this.ChSd);this.Cho.K2_SetActorLocation(F.vec(l_l.x,l_l.y,100.0),false,true);this.ChoShow(true);this.ChK=1;this.ChTr=0.0;this.ChoT=F.rnd(2.0,3.0);}
return;}
this.ChTr+=p_DT;if(((this.ChTr>0.8)&&(this.Cho.Spd<180.0))){this.ChSt+=p_DT;if((this.ChSt>0.35)){this.ChSt=(-0.6);this.ChSd=F.clamp(this.picks2(this.ChSd),(-3.4),3.4);}
}
this.Cho.CallP=this.At(F.clamp((l_cs+(this.ChDr*7.0)),2.0,1070.0),this.ChSd);this.Cho.CallT=0.4;if((((this.ChDr*((l_cs-this.S)))>42.0)||(this.ChTr>15.0))){this.ChoShow(false);this.Cho.CallT=0.0;this.ChK=0;this.ChPt=F.rnd(75.0,130.0);}
}
SanKad(){if(((((this.SanT>=0.0)||this.HasF("san"))||!this.HasF("trio"))||!F.valid(this.SanR))){return;}
if(((((((((((((((this.S<846.0)||(this.S>1000.0))||(this.Dlg>=0))||(this.CardOn>0))||(this.AttT>0.0))||(F.slen(this.Mg)>0))||(this.Call>=0))||(this.TroT>=0.0))||(this.BanT>0.0))||(this.StampT>0.0))||(this.P.FallT>0.0))||this.PhOn)||(this.Trub>0.0))||F.valid(this.EvNpc))){return;}
this.GoSan();}
GoSan(){this.SanT=0.0;this.SanK=0;this.SanS="";this.SanS0=(this.S-50.0);this.SetF("san");this.P.Locked=true;this.P.NoLook=true;this.Smetnje(false);{const _87=this.SanA;for(let _87i=0;_87i<_87.length;_87i++){const b_a=_87[_87i];b_a.SetActorHiddenInGame(false);}}
this.SanCam=UE.spawn("/Script/Engine.CameraActor",F.tr(F.vadd(this.At(this.S,(-30.0)),F.vec(0.0,0.0,2600.0)),F.rot(0.0,0.0,0.0),F.vec(1.0,1.0,1.0)));this.Fade=0.7;this.FadeTo=0.0;this.Pc.SetViewTargetWithBlend(this.SanCam,0.0,"VTBlend_Linear",0.0,false);this.Sfx("prelaz",0.6);this.Zvonca();}
Zvonca(){let l_i=0;l_i=F.find(this.DalN,"zvoncici");if((l_i>=0)){UE.PlaySound2D(F.g(this.DalS,l_i,null),(0.7*this.VolM),1.0);}
}
SanRec(p_id){let l_i=0;l_i=this.NodeI(p_id);this.SanN=this.Up_(F.g(this.NS,l_i,""));this.SanS=F.g(this.NT,l_i,"");this.VoNode(l_i);}
Up_(p_t){return UE.ToUpper(p_t);}
TickSan(p_DT){let l_tail=false,l_t=0,l_s=0,l_l=V0,l_y=0,l_ff=V0,l_rr=V0,l_pr=false,l_o=V0,l_g=V0,l_pl=V0;l_tail=(this.SanT>=90.0);this.SanT+=p_DT;l_t=this.SanT;if(l_tail){l_t=((this.SanT-90.0)+this.SanE);}
l_s=(this.SanS0+(l_t*11.0));l_l=F.vadd(this.At(l_s,(-24.0)),F.vec(0.0,0.0,(2300.0+(110.0*F.sin((l_t*1.1))))));l_y=this.YawAt(l_s);l_ff=F.fwd(F.rot(0.0,0.0,l_y));l_rr=F.right(F.rot(0.0,0.0,l_y));this.SanR.K2_SetActorLocationAndRotation(l_l,F.rot((3.0*F.cos((l_t*1.1))),0.0,(l_y-90.0)),false,true);{const _88=this.SanI;for(let b_i=0;b_i<_88.length;b_i++){const b_d_=_88[b_i];b_d_.K2_SetActorRelativeRotation(F.rot((9.0*F.sin(((l_t*11.0)+(F.f(b_i)*1.7)))),0.0,0.0),false,true);}}
if(l_tail){if((this.SanT>95.0)){this.SanT=(-1.0);{const _89=this.SanA;for(let _89i=0;_89i<_89.length;_89i++){const b_a=_89[_89i];b_a.SetActorHiddenInGame(true);}}
}
return;}
this.P.Locked=true;this.P.NoLook=true;l_pr=((l_t>1.0)&&this.KeyOk());if(((this.SanK<3)&&F.valid(this.SanCam))){l_o=F.vadd(F.vadd(F.vadd(l_l,F.scale(l_ff,(1180.0-(40.0*l_t)))),F.scale(l_rr,(430.0-(60.0*l_t)))),F.vec(0.0,0.0,260.0));l_g=F.vadd(F.vadd(l_l,F.scale(l_ff,260.0)),F.vec(0.0,0.0,130.0));if((this.SanK>0)){l_o=F.vadd(F.vadd(F.vadd(l_l,F.scale(l_ff,(226.0+(8.0*F.sin((l_t*2.0)))))),F.scale(l_rr,(34.0*F.sin((l_t*0.8))))),F.vec(0.0,0.0,205.0));l_g=F.vadd(l_l,F.vec(0.0,0.0,165.0));}
this.SanCam.K2_SetActorLocationAndRotation(l_o,F.yawto(l_o,l_g),false,true);}
if(((this.SanK===0)&&(l_t>2.0))){this.SanK=1;this.SanRec("san1");}
if((((this.SanK===1)&&(l_t>4.0))&&!this.Vo.IsPlaying())){this.SanK=2;this.SanRec("san2");this.SanM=l_t;}
if((((this.SanK===2)&&(l_t>(this.SanM+1.2)))&&!this.Vo.IsPlaying())){this.SanK=3;this.SanM=l_t;this.SanRec("san3");this.Pc.SetViewTargetWithBlend(this.P,0.0,"VTBlend_Linear",0.0,false);this.Zvonca();if(F.valid(this.Vat)){for(let b_i2=0,_90=4;b_i2<_90;b_i2++){this.Vat.Sa(F.rndi(0,12),(b_i2%4),F.rnd(2600.0,4600.0),F.hsv((F.f(b_i2)*90.0),0.85,1.0,1.0),F.rnd(7000.0,11000.0));}
}
this.SanS0=((this.S+6.0)-(l_t*11.0));}
if((this.SanK===3)){l_pl=F.vadd(this.P.K2_GetActorLocation(),F.vec(0.0,0.0,60.0));this.Pc.SetControlRotation(F.yawto(l_pl,F.vadd(l_l,F.vec(0.0,0.0,100.0))));this.P.Zum=0.35;}
if((l_pr||((((this.SanK===3)&&(l_t>(this.SanM+2.0)))&&!this.Vo.IsPlaying())))){if((this.SanK<3)){this.Vo.Stop();this.Pc.SetViewTargetWithBlend(this.P,0.0,"VTBlend_Linear",0.0,false);}
if(F.valid(this.SanCam)){this.SanCam.K2_DestroyActor();}
this.SanE=l_t;this.SanT=90.0;this.SanS="";this.P.Zum=0.0;this.P.Locked=false;this.P.NoLook=false;this.Pc.SetControlRotation(F.rot(0.0,0.0,this.YawAt(this.S)));this.Smetnje(true);this.AddMoney(200);this.Toast("Poklon od Bake: 200 RSD");this.Sfx("novac",0.7);}
}
ChOdmah(){this.ChPt=0.0;}
}
export class Cuvar extends B.CuvarB{constructor(...a){super(...a);this.VolM=0.7;this.VolV=1.0;this.Sens=1.0;this.Kval=2;this.HasRun=false;this.Zone=0;this.Money=0;this.Rep=0;this.Pop=0;this.Flags=[];this.PassI=0;this.Falls=0;this.Spent=0;this.Met=0;this.Clips=0;this.Dead=0;this.Wrong=0;this.Sec=0;this.Batt=0;this.Titles=[];this.Runs=0;this.Izb=[];this.Spl=[];this.BestT=0.0;this.BestS=[];this.Lik=[];this.DuckH=false;this.posle&&this.posle()}
Dummy(){}
}
export class Kapija extends B.KapijaB{constructor(...a){super(...a);this.Koja=0;this.Otv=0.0;this.posle&&this.posle()}
Otvori(p_on,p_DT){let l_c=0,l_k=0;l_c=F.pick(1.0,0.0,p_on);if((F.abs((this.Otv-l_c))<0.0005)){return;}
this.Otv=F.clamp((this.Otv+F.pick((p_DT*0.55),(0.0-(p_DT*2.0)),p_on)),0.0,1.0);l_k=((this.Otv*this.Otv)*((3.0-(2.0*this.Otv))));this.Zavesa.SetRelativeScale3D(F.vec(1.0,1.25,F.max((1.0-l_k),0.02)));this.Zavesa.K2_SetRelativeLocation(F.vec(0.0,0.0,(10.0+(520.0*l_k))),false,false);this.Zavesa.SetScalarParameterValueOnMaterials(F.name("Otv"),this.Otv);if((this.Otv>0.35)){this.Kut.SetCollisionEnabled("NoCollision");}else {this.Kut.SetCollisionEnabled("QueryAndPhysics");}
}
}
export class Vatromet extends B.VatrometB{constructor(...a){super(...a);this.T=(-1.0);this.Ix=0;this.QT=[];this.QL=[];this.QC=[];this.QR=[];this.Poz=[];this.Kula=V0;this.SI=0;this.SV=[];this.ST=[];this.FlC=V0;this.NxT=0.0;this.SnT=0.0;this.Kk=0;this.FoT=0.0;this.Boom=[];this.Zv=null;this.N0=0.0;this.posle&&this.posle()}
ReceiveBeginPlay(){for(let b_i=0,_1=72;b_i<_1;b_i++){this.Ism.AddInstance(F.tr(F.vec(0.0,0.0,(-50000.0)),F.rot(0.0,0.0,0.0),F.vec(1.0,1.0,1.0)),true);this.Ism.SetCustomDataValue(b_i,0,(-9999.0),(b_i===71));}
for(let b_j=0,_2=6;b_j<_2;b_j++){F.push(this.SV,F.vec(0.0,0.0,0.0));F.push(this.ST,(-99.0));}
this.Bljesak.SetVisibility(false,true);}
Shell(p_l,p_typ,p_R0,p_c,p_h,p_rise){let l_i=0;let [b_cr,b_cg,b_cb,b_ca]=UE.BreakColor(p_c);l_i=this.Ix;this.Ix=(((this.Ix+1))%72);this.Ism.UpdateInstanceTransform(l_i,F.tr(p_l,F.rot(0.0,0.0,0.0),F.vec(1.0,1.0,1.0)),true,false,true);this.Ism.SetCustomDataValue(l_i,0,(F.now()+p_rise),false);this.Ism.SetCustomDataValue(l_i,1,p_R0,false);this.Ism.SetCustomDataValue(l_i,2,F.f(p_typ),false);this.Ism.SetCustomDataValue(l_i,3,b_cr,false);this.Ism.SetCustomDataValue(l_i,4,b_cg,false);this.Ism.SetCustomDataValue(l_i,5,b_cb,false);this.Ism.SetCustomDataValue(l_i,6,F.rnd(0.0,6.28),false);this.Ism.SetCustomDataValue(l_i,7,p_h,true);if((p_typ!==5)){F.push(this.QT,(F.now()+p_rise));F.push(this.QL,p_l);F.push(this.QC,F.vec(b_cr,b_cg,b_cb));F.push(this.QR,p_R0);}
}
Start(){this.T=0.0;this.NxT=5.0;this.Kk=0;this.FoT=0.0;}
Mala(p_l){this.Shell(F.vadd(p_l,F.vec(0.0,0.0,30.0)),0,260.0,F.hsv(F.rnd(0.0,60.0),0.7,1.0,1.0),10.0,0.0);}
Boja(p_k){return F.hsv((((p_k-F.floor(p_k)))*360.0),0.82,1.0,1.0);}
Sa(p_i,p_typ,p_R0,p_c,p_z){let l_q=V0;l_q=F.g(this.Poz,(((((p_i%F.count(this.Poz)))+F.count(this.Poz)))%F.count(this.Poz)),V0);this.Shell(F.vec((l_q.x+F.rnd((-900.0),900.0)),(l_q.y+F.rnd((-900.0),900.0)),p_z),p_typ,p_R0,p_c,p_z,1.1);}
Program(p_DT){let l_t0=0,l_n=0,l_zlato=C0,l_kk_=0,l_pp=0,l_r=0,l_z=0;if((this.T<0.0)){return;}
l_t0=this.T;this.T+=p_DT;l_n=F.count(this.Poz);l_zlato=F.color(1.0,0.62,0.18,1.0);if(((l_t0<3.9)&&(this.T>=3.9))){for(let b_i=0,_3=l_n;b_i<_3;b_i++){this.Sa(b_i,0,5200.0,this.Boja((F.f(b_i)*0.077)),9500.0);}
UE.PlaySound2D(this.Zv,0.8,1.0);}
if(((this.T>4.9)&&(this.T<46.0))){this.FoT-=p_DT;if((this.FoT<=0.0)){this.FoT=1.5;for(let b_k=0,_4=3;b_k<_4;b_k++){this.Shell(F.vadd(this.Kula,F.vec(0.0,0.0,(F.f(b_k)*(-5200.0)))),5,3600.0,this.Boja(((this.T*0.06)+(F.f(b_k)*0.2))),0.0,0.0);}
this.Shell(F.vadd(this.Kula,F.vec(0.0,0.0,3500.0)),this.pick2(0,2),5200.0,this.Boja((this.T*0.11)),200.0,0.4);}
}
if((this.T<this.NxT)){return;}
this.Kk+=1;l_kk_=F.f(this.Kk);if((this.T<13.0)){this.NxT=(this.T+0.17);l_pp=(this.Kk%(((2*l_n)-2)));this.Sa(F.picki(l_pp,(((2*l_n)-2)-l_pp),(l_pp<l_n)),0,4200.0,this.Boja((l_kk_*0.04)),(7000.0+(2500.0*F.abs(F.sin((l_kk_*0.35))))));this.Sa(((l_n-1)-F.picki(l_pp,(((2*l_n)-2)-l_pp),(l_pp<l_n))),0,3000.0,this.Boja(((l_kk_*0.04)+0.45)),12500.0);return;}
if((this.T<21.0)){this.NxT=(this.T+0.21);this.Sa(F.rndi(0,(l_n-1)),this.pick2(0,3),F.rnd(4500.0,6800.0),this.Boja(F.rnd(0.0,1.0)),F.rnd(7000.0,13000.0));this.Sa(F.rndi(0,(l_n-1)),0,F.rnd(2600.0,4200.0),this.Boja(F.rnd(0.0,1.0)),F.rnd(5500.0,9000.0));return;}
if((this.T<28.0)){this.NxT=(this.T+0.36);l_r=F.rndi(0,(l_n-1));l_z=F.rnd(8000.0,12500.0);this.Sa(l_r,1,6200.0,this.Boja((l_kk_*0.13)),l_z);this.Sa(l_r,0,3200.0,this.Boja(((l_kk_*0.13)+0.5)),l_z);return;}
if((this.T<36.0)){this.NxT=(this.T+0.27);this.Sa(F.rndi(0,(l_n-1)),2,F.rnd(5600.0,7800.0),l_zlato,F.rnd(9500.0,14000.0));return;}
if((this.T<44.0)){this.NxT=(this.T+0.13);this.Sa(F.rndi(0,(l_n-1)),F.rndi(0,3),F.rnd(4800.0,8200.0),this.Boja(F.rnd(0.0,1.0)),F.rnd(7500.0,15000.0));return;}
if((this.T<45.5)){this.NxT=(this.T+1.6);for(let b_j=0,_5=l_n;b_j<_5;b_j++){this.Sa(b_j,2,8600.0,l_zlato,13500.0);}
return;}
if((this.T<100.0)){this.NxT=(this.T+F.rnd(0.6,1.7));}else {this.NxT=(this.T+F.rnd(7.0,15.0));}
this.Sa(F.rndi(0,(l_n-1)),F.rndi(0,3),F.rnd(4200.0,6600.0),this.Boja(F.rnd(0.0,1.0)),F.rnd(7500.0,12500.0));}
pick2(p_a,p_b){return F.picki(p_a,p_b,(F.rnd(0.0,1.0)<0.6));}
Par(p_n,p_v){UE.SetVectorParameterValue("/Game/Effects/MPC_Vatromet.MPC_Vatromet",F.name(p_n),p_v);}
ReceiveTick(p_DeltaSeconds){this.Tik(p_DeltaSeconds);}
Tik(p_DT){let l_t=0,l_del=0,l_c=V0,l_r=0,l_l=V0,l_a=0,l_k=0,l_v=V0,l_m=0,l_las=false,l_li=0;this.Program(p_DT);l_t=F.now();UE.SetScalarParameterValue("/Game/Effects/MPC_Vatromet.MPC_Vatromet",F.name("Sada"),l_t);this.SnT-=p_DT;l_del=(-1);{const _6=this.QT;for(let b_i=0;b_i<_6.length;b_i++){const b_q=_6[b_i];if(((l_del<0)&&(b_q<=l_t))){l_del=b_i;}
}}
if((l_del>=0)){l_c=F.g(this.QC,l_del,V0);l_r=F.g(this.QR,l_del,0);l_l=F.g(this.QL,l_del,V0);F.removeat(this.QT,l_del);F.removeat(this.QC,l_del);F.removeat(this.QR,l_del);F.removeat(this.QL,l_del);if((l_r>1000.0)){this.SI=(((this.SI+1))%6);F.setat(this.SV,this.SI,l_c,false);F.setat(this.ST,this.SI,l_t,false);this.Par("P"+F.str(this.SI),F.color(l_l.x,l_l.y,l_l.z,l_r));this.FlC=F.vadd(this.FlC,F.scale(l_c,0.45));if((this.SnT<=0.0)){this.SnT=0.11;UE.PlaySound2D(F.g(this.Boom,F.rndi(0,(F.count(this.Boom)-1)),null),(F.pick(0.10,F.pick(0.42,0.2,(this.T<47.0)),(this.T<0.0))*F.rnd(0.7,1.1)),F.rnd(0.8,1.15));}
}
}
if((this.T<0.0)){return;}
for(let b_j=0,_7=6;b_j<_7;b_j++){l_a=(l_t-F.g(this.ST,b_j,0));l_k=F.pick(F.clamp((1.0-(l_a/3.0)),0.0,1.0),0.0,(l_a<3.0));l_v=F.g(this.SV,b_j,V0);this.Par("C"+F.str(b_j),F.color(((l_v.x*l_k)*l_k),((l_v.y*l_k)*l_k),((l_v.z*l_k)*l_k),1.0));}
this.FlC=F.scale(this.FlC,F.max((1.0-(p_DT*3.2)),0.0));l_m=F.min(F.max(this.FlC.x,F.max(this.FlC.y,this.FlC.z)),2.2);this.Bljesak.SetVisibility((l_m>0.02),false);if((l_m>0.02)){this.Bljesak.SetIntensity((l_m*1.1));this.Bljesak.SetLightColor(F.color((this.FlC.x/l_m),(this.FlC.y/l_m),(this.FlC.z/l_m),1.0),true);}
l_las=((this.T>0.3)&&(this.T<47.5));l_li=F.clamp((((this.T-0.3))*0.5),0.0,1.0);this.Z0.SetVisibility(l_las,false);this.Z1.SetVisibility(l_las,false);this.Z2.SetVisibility(l_las,false);this.Z3.SetVisibility(l_las,false);this.Z4.SetVisibility(l_las,false);this.Z5.SetVisibility(l_las,false);if(l_las){this.Zr(this.Z0,0.0);this.Zr(this.Z1,1.0);this.Zr(this.Z2,2.0);this.Zr(this.Z3,3.0);this.Zr(this.Z4,4.0);this.Zr(this.Z5,5.0);}
}
Zr(p_z,p_i){p_z.K2_SetWorldRotation(F.rot(0.0,((-52.0)+(24.0*F.sin(((this.T*0.7)+(p_i*1.1))))),(((p_i*60.0)+(this.T*16.0))+(20.0*F.sin(((this.T*0.5)+p_i))))),false,false);}
}
export class Auto extends B.AutoB{constructor(...a){super(...a);this.Kind=0;this.Sp=0;this.Dp=0;this.Vel=0.0;this.Go=false;this.Spin=0.0;this.Rad=33.5;this.Yw=0.0;this.HonkT=0.0;this.HidS=0.0;this.Shake=0.0;this.T0=0.0;this.T1=0.0;this.T2=0.0;this.T3=0.0;this.O0=0.0;this.O1=0.0;this.O2=0.0;this.O3=0.0;this.posle&&this.posle()}
Vrata(p_i,p_v){if((p_i===0)){this.T0=p_v;}
if((p_i===1)){this.T1=p_v;}
if((p_i===2)){this.T2=p_v;}
if((p_i===3)){this.T3=p_v;}
}
DoorTick(p_DT){this.O0+=F.clamp((this.T0-this.O0),(0.0-(p_DT*2.0)),(p_DT*2.0));this.O1+=F.clamp((this.T1-this.O1),(0.0-(p_DT*2.0)),(p_DT*2.0));this.O2+=F.clamp((this.T2-this.O2),(0.0-(p_DT*2.0)),(p_DT*2.0));this.O3+=F.clamp((this.T3-this.O3),(0.0-(p_DT*2.0)),(p_DT*2.0));this.D0.K2_SetRelativeRotation(F.rot(0.0,0.0,(this.O0*62.0)),false,false);this.D1.K2_SetRelativeRotation(F.rot(0.0,0.0,(0.0-(this.O1*62.0))),false,false);this.D2.K2_SetRelativeRotation(F.rot(0.0,0.0,(this.O2*62.0)),false,false);this.D3.K2_SetRelativeRotation(F.rot(0.0,0.0,(0.0-(this.O3*62.0))),false,false);}
Zatvoreno(){return ((((((((this.O0+this.O1)+this.O2)+this.O3)+this.T0)+this.T1)+this.T2)+this.T3)<0.01);}
Svetla(p_on){this.L0.SetVisibility(p_on,false);this.L1.SetVisibility(p_on,false);this.Telo.SetScalarParameterValueOnMaterials(F.name("Upaljeno"),F.pick(9.0,0.25,p_on));}
Upali(){this.Svetla(true);this.Motor.Play(0.0);this.Motor.SetPitchMultiplier(0.75);this.Shake=1.0;}
Kreni(){this.Go=true;this.HidS=0.0;}
Pomeri(p_l,p_y,p_ds){this.Spin+=((p_ds/this.Rad)*57.2958);this.K2_SetActorLocationAndRotation(p_l,F.rot(0.0,0.0,p_y),false,false);this.W0.K2_SetRelativeRotation(F.rot(0.0,(0.0-this.Spin),0.0),false,false);this.W1.K2_SetRelativeRotation(F.rot(0.0,(0.0-this.Spin),0.0),false,false);this.W2.K2_SetRelativeRotation(F.rot(0.0,(0.0-this.Spin),0.0),false,false);this.W3.K2_SetRelativeRotation(F.rot(0.0,(0.0-this.Spin),0.0),false,false);this.Motor.SetPitchMultiplier(((0.8+(((this.Vel%520.0))/900.0))+(this.Vel/4000.0)));}
Nestani(){this.Go=false;this.Motor.Stop();this.SetActorHiddenInGame(true);this.SetActorEnableCollision(false);}
ReceiveBeginPlay(){this.Yw=this.K2_GetActorRotation().yaw;this.Svetla(false);}
ReceiveTick(p_DeltaSeconds){this.DoorTick(p_DeltaSeconds);}
}
export class Pokret extends B.PokretB{constructor(...a){super(...a);this.Lat=0.0;this.LatT=0.0;this.StuT=0.0;this.Duh=0.0;this.posle&&this.posle()}
Slob(p_l,p_dr,p_dug){let [b_h,b_blok]=UE.SphereTraceSingle(F.vadd(p_l,F.scale(p_dr,70.0)),F.vadd(p_l,F.scale(p_dr,p_dug)),40.0,"TraceTypeQuery2");return !b_blok;}
Izbegni(p_DT,p_l,p_dr){let l_sd=V0,l_fr=false,l_tp=0,l_ok=false,l_c=0;l_sd=F.right(F.yawto(F.vec(0.0,0.0,0.0),p_dr));this.Duh=F.max((this.Duh-p_DT),0.0);l_fr=this.Slob(F.vadd(p_l,F.scale(l_sd,this.Lat)),p_dr,430.0);l_tp=1.0;if(!l_fr){l_ok=false;for(let b_i=0,_1=5;b_i<_1;b_i++){if(!l_ok){l_c=F.pick(0.0,F.pick(140.0,F.pick((-140.0),F.pick(250.0,(-250.0),(b_i===3)),(b_i===2)),(b_i===1)),(b_i===0));if(this.Slob(F.vadd(p_l,F.scale(l_sd,l_c)),p_dr,520.0)){l_ok=true;this.LatT=l_c;}
}
}
l_tp=F.pick(0.4,0.0,l_ok);this.StuT+=p_DT;if((this.StuT>1.6)){this.Duh=2.2;this.StuT=0.0;}
}else {this.StuT=0.0;if((((F.abs(this.LatT)>1.0)&&(F.abs((this.Lat-this.LatT))<12.0))&&this.Slob(p_l,p_dr,700.0))){this.LatT=0.0;}
}
if((this.Duh>0.0)){l_tp=0.75;}
this.Pace=F.interp(this.Pace,l_tp,p_DT,3.5);this.Lat=F.interp(this.Lat,this.LatT,p_DT,2.4);}
Place(){let l_t=0,l_b=0;l_t=(F.now()+this.Phase);l_b=(this.Bob*0.05);let b_l=this.Route.GetLocationAtDistanceAlongSpline(this.Dist,"Local");let b_y=this.Route.GetRotationAtDistanceAlongSpline(this.Dist,"Local");this.Body.K2_SetRelativeLocationAndRotation(F.vadd(F.vadd(b_l,F.vec(0.0,0.0,(this.Bob*F.sin((l_t*0.8))))),F.scale(F.right(F.rot(0.0,0.0,b_y.yaw)),this.Lat)),F.rot((this.Trim+(l_b*F.sin((l_t*0.7)))),(l_b*F.sin((l_t*0.9))),(b_y.yaw+90.0)),false,false);}
ReceiveTick(p_DeltaSeconds){let b_dr=this.Route.GetDirectionAtDistanceAlongSpline(this.Dist,"Local");let b_l=F.vadd(this.Route.GetLocationAtDistanceAlongSpline(this.Dist,"Local"),F.vec(0.0,0.0,95.0));if(F.valid(this.RiderMesh)){this.Izbegni(p_DeltaSeconds,b_l,b_dr);}else if(this.Looped){this.Pace=F.interp(this.Pace,F.pick(1.0,0.0,this.Slob(b_l,b_dr,480.0)),p_DeltaSeconds,3.5);}

this.Dist=(((this.Dist+((this.Speed*this.Pace)*p_DeltaSeconds)))%F.max(this.Route.GetSplineLength(),1.0));this.Place();}
}
export class Hud extends B.HudB{constructor(...a){super(...a);this.Ty=0.0;this.Dr=false;this.Hv=(-1);this.Gm=null;this.U_=1.0;this.W=0;this.Hb=0;this.My=0;this.Mx=0;this.Click=false;this.T0=0;this.Ox=0;this.Oy=0;this.posle&&this.posle()}
Up(p_t){return F.repl(F.repl(F.repl(F.repl(F.repl(F.upper(p_t),"č","Č"),"ć","Ć"),"š","Š"),"ž","Ž"),"đ","Đ");}
Tx(p_t,p_x,p_y,p_size,p_c,p_al){let l_k=0,l_px=0;let [b_tw,b_th]=this.GetTextSize(p_t,"/Game/UI/F_Tekst.F_Tekst",1.0);l_k=(((p_size*1.06)*this.U_)/F.max(b_th,1.0));l_px=(p_x*this.U_);let [b_cr,b_cg,b_cb,b_ca]=UE.BreakColor(p_c);if((p_al===1)){l_px-=((b_tw*l_k)*0.5);}
if((p_al===2)){l_px-=(b_tw*l_k);}
this.DrawText(p_t,F.color(0.0,0.0,0.0,(0.55*b_ca)),(l_px+(1.6*this.U_)),(((p_y+1.8))*this.U_),"/Game/UI/F_Tekst.F_Tekst",l_k);this.DrawText(p_t,p_c,l_px,(p_y*this.U_),"/Game/UI/F_Tekst.F_Tekst",l_k);}
Tn(p_t,p_x,p_y,p_size,p_c,p_al){let l_k=0,l_px=0;let [b_tw,b_th]=this.GetTextSize(p_t,"/Game/UI/BlejaNeon_Font.BlejaNeon_Font",1.0);l_k=(((p_size*1.25)*this.U_)/F.max(b_th,1.0));l_px=(p_x*this.U_);let [b_cr,b_cg,b_cb,b_ca]=UE.BreakColor(p_c);if((p_al===1)){l_px-=((b_tw*l_k)*0.5);}
if((p_al===2)){l_px-=(b_tw*l_k);}
this.DrawText(p_t,F.color(0.0,0.0,0.0,(0.5*b_ca)),(l_px+((p_size*this.U_)*0.05)),(((p_y+(p_size*0.05)))*this.U_),"/Game/UI/BlejaNeon_Font.BlejaNeon_Font",l_k);this.DrawText(p_t,p_c,l_px,(p_y*this.U_),"/Game/UI/BlejaNeon_Font.BlejaNeon_Font",l_k);}
Tw(p_t,p_size){let [b_tw,b_th]=this.GetTextSize(p_t,"/Game/UI/F_Tekst.F_Tekst",1.0);return (((b_tw*p_size)*1.06)/F.max(b_th,1.0));}
Uk(p_t,p_size,p_mx){return F.min(p_size,((p_size*p_mx)/F.max(this.Tw(p_t,p_size),1.0)));}
Ob(p_x,p_y,p_w_,p_h,p_u,p_v,p_uw,p_vh,p_c){this.DrawTexture("/Game/UI/T_UI_Oblik.T_UI_Oblik",p_x,p_y,p_w_,p_h,p_u,p_v,p_uw,p_vh,p_c,"BLEND_Translucent",1.0,false,0.0,UE.MakeVector2D(0.0,0.0));}
Kutija(p_x,p_y,p_w_,p_h,p_r,p_c){let l_x0=0,l_y0=0,l_x1=0,l_y1=0,l_q=0,l_a=0;l_x0=F.f(F.round((p_x*this.U_)));l_y0=F.f(F.round((p_y*this.U_)));l_x1=F.f(F.round((((p_x+p_w_))*this.U_)));l_y1=F.f(F.round((((p_y+p_h))*this.U_)));l_q=F.f(F.round((F.min(p_r,(F.min(p_w_,p_h)*0.5))*this.U_)));l_a=0.2656;this.Ob(l_x0,l_y0,l_q,l_q,0.0,0.0,0.0664,0.0664,p_c);this.Ob((l_x1-l_q),l_y0,l_q,l_q,0.1836,0.0,0.0664,0.0664,p_c);this.Ob(l_x0,(l_y1-l_q),l_q,l_q,0.0,0.1836,0.0664,0.0664,p_c);this.Ob((l_x1-l_q),(l_y1-l_q),l_q,l_q,0.1836,0.1836,0.0664,0.0664,p_c);this.DrawRect(p_c,(l_x0+l_q),l_y0,((l_x1-l_x0)-(l_q*2.0)),(l_y1-l_y0));if(((l_y1-l_y0)>(l_q*2.0))){this.DrawRect(p_c,l_x0,(l_y0+l_q),l_q,((l_y1-l_y0)-(l_q*2.0)));this.DrawRect(p_c,(l_x1-l_q),(l_y0+l_q),l_q,((l_y1-l_y0)-(l_q*2.0)));}
}
Krug(p_x,p_y,p_r,p_c){this.Ob((((p_x-p_r))*this.U_),(((p_y-p_r))*this.U_),((p_r*2.0)*this.U_),((p_r*2.0)*this.U_),0.75,0.0,0.25,0.25,p_c);}
Prsten(p_x,p_y,p_r,p_c){this.Ob((((p_x-p_r))*this.U_),(((p_y-p_r))*this.U_),((p_r*2.0)*this.U_),((p_r*2.0)*this.U_),0.75,0.25,0.25,0.25,p_c);}
Sjaj(p_x,p_y,p_w_,p_h,p_c){this.Ob((p_x*this.U_),(p_y*this.U_),(p_w_*this.U_),(p_h*this.U_),0.5,0.0,0.25,0.25,p_c);}
Prelaz(p_x,p_y,p_w_,p_h,p_c){this.Ob((p_x*this.U_),(p_y*this.U_),(p_w_*this.U_),(p_h*this.U_),0.012,0.30,0.48,0.12,p_c);}
Bx(p_x,p_y,p_w_,p_h,p_c){if(((((p_w_>=18.0)&&(p_h>=18.0))&&(p_w_<(this.W-1.0)))&&(p_h<1070.0))){this.Kutija(p_x,p_y,p_w_,p_h,14.0,p_c);}else {this.DrawRect(p_c,(p_x*this.U_),(p_y*this.U_),(p_w_*this.U_),(p_h*this.U_));}
}
Panel(p_x,p_y,p_w_,p_h,p_a){this.Kutija(p_x,p_y,p_w_,p_h,22.0,F.color(0.016,0.010,0.045,p_a));}
Lines(p_t,p_x,p_y,p_size,p_c,p_al){let l_ls=[];l_ls=F.split(p_t,"^",false);{const _1=l_ls;for(let b_i=0;b_i<_1.length;b_i++){const b_l=_1[b_i];this.Tx(b_l,p_x,(p_y+((F.f(b_i)*p_size)*1.18)),p_size,p_c,p_al);}}
}
World(){let l_pl=V0,l_q=V0,l_m=0;l_pl=this.Gm.P.K2_GetActorLocation();{const _2=this.Gm.Npcs;for(let _2i=0;_2i<_2.length;_2i++){const b_n=_2[_2i];if(F.valid(b_n)){this.Tag(b_n);}
}}
if(F.valid(this.Gm.EvNpc)){this.Tag(this.Gm.EvNpc);}
{const _3=this.Gm.Items;for(let _3i=0;_3i<_3.length;_3i++){const b_it=_3[_3i];if(F.valid(b_it)){if(!b_it.Scoot){l_q=this.Project(F.vadd(b_it.K2_GetActorLocation(),F.vec(0.0,0.0,190.0)),false);l_m=(F.len2(F.vsub(b_it.K2_GetActorLocation(),l_pl))/100.0);if((l_q.z>0.0)){this.Tx(F.picks("GOLUB",F.g(this.Gm.ItN,F.clampi(b_it.Kind,0,3),""),b_it.Chase)+"  "+F.str(F.round(l_m))+" m",(l_q.x/this.U_),(l_q.y/this.U_),26.0,F.color(1.0,0.8,0.2,1.0),1);}
}
}
}}
}
Tag(p_n){let l_ds=0,l_q=V0,l_x=0,l_y=0,l_a=0,l_w2=0;l_ds=p_n.Dist;if(((l_ds>1700.0)||(this.Gm.Dlg>=0))){return;}
l_q=this.Project(F.vadd(p_n.K2_GetActorLocation(),F.vec(0.0,0.0,(206.0*p_n.Size))),false);if((l_q.z<=0.0)){return;}
l_x=(l_q.x/this.U_);l_y=(l_q.y/this.U_);l_a=F.clamp((((1700.0-l_ds))/500.0),0.0,1.0);if((p_n.BubT>0.0)){let [b_bw,b_bh]=this.GetTextSize(p_n.Bubble,"/Game/UI/F_Tekst.F_Tekst",1.0);l_w2=(((b_bw/F.max(b_bh,1.0))*28.0)+28.0);this.Bx((l_x-(l_w2*0.5)),(l_y-78.0),l_w2,42.0,F.color(1.0,0.96,0.88,(0.93*l_a)));this.Bx((l_x-5.0),(l_y-37.0),10.0,10.0,F.color(1.0,0.96,0.88,(0.93*l_a)));this.DrawText(p_n.Bubble,F.color(0.02,0.01,0.05,l_a),((((l_x-(l_w2*0.5))+14.0))*this.U_),(((l_y-73.0))*this.U_),"/Game/UI/F_Tekst.F_Tekst",((28.0*this.U_)/F.max(b_bh,1.0)));}
if((l_ds<1100.0)){this.Tx(p_n.Nm,l_x,(l_y-24.0),22.0,F.color(1.0,0.85,0.55,l_a),1);}
if((p_n.Marker>=0)){if(!this.Gm.HasF("z"+F.str(p_n.Marker))){this.Tx("!",l_x,((l_y-150.0)-(6.0*F.sin((this.Gm.Real*5.0)))),64.0,F.color(1.0,0.75,0.05,l_a),1);}
}
}
Sat(){let l_s=0,l_m=0,l_hh=0,l_mm=0;l_s=this.Gm.S;l_m=F.trunc(((F.clamp(l_s,0.0,263.0)/264.0)*59.0));if((this.Gm.HasF("vatromet")||(l_s>345.0))){l_m=(60+F.trunc((F.clamp((((l_s-264.0))/805.0),0.0,1.0)*230.0)));}
l_hh=(((23+((l_m/60)|0)))%24);l_mm=(l_m%60);return F.picks("0","",(l_hh<10))+F.str(l_hh)+":"+F.picks("0","",(l_mm<10))+F.str(l_mm);}
Kvaka(p_x,p_y,p_s,p_c){this.Ob((((p_x-(p_s*0.75)))*this.U_),(((p_y-(p_s*0.75)))*this.U_),((p_s*1.5)*this.U_),((p_s*1.5)*this.U_),0.0,0.5,0.25,0.25,p_c);}
Pr(p_s){let l_a=0,l_r=0,l_ok=false;l_a=0.0;l_r=1.0;l_ok=false;{const _4=this.Gm.GateS;for(let b_i=0;b_i<_4.length;b_i++){const b_g_=_4[b_i];if((!l_ok&&(p_s<=b_g_))){l_ok=true;l_r=(((F.f(b_i)+F.clamp((((p_s-l_a))/F.max((b_g_-l_a),1.0)),0.0,1.0)))/7.0);}
l_a=b_g_;}}
if(!l_ok){l_r=F.min((((6.0+(((p_s-l_a))/28.0)))/7.0),1.0);}
return l_r;}
ZC(p_i){let l_a=[];l_a=F.split(".10,38,186,215,18,322,340",",",true);return F.hsv(F.tofloat(F.g(l_a,F.clampi(p_i,0,6),"")),0.72,1.0,1.0);}
Traka(){let l_c=0,l_y=0,l_dx=0,l_x0=0,l_s=0,l_pr=0,l_tk=0,l_o=0,l_hit=false,l_a=0,l_tc=C0,l_x=0,l_on=false,l_cur=false,l_xe=0;l_c=(this.W*0.5);l_y=88.0;l_dx=66.0;l_x0=(l_c-(l_dx*3.0));l_s=this.Gm.S;l_pr=(this.Pr(l_s)*7.0);l_tk=F.clamp(l_pr,0.0,6.0);l_o=(this.Gm.Rok-this.Gm.Sec);l_hit=((l_o<60.0)&&(l_o>0.0));l_a=1.0;if(l_hit){l_a=(0.6+(0.4*F.sin((this.Gm.Real*8.0))));}
l_tc=F.color(1.0,F.pick(0.25,F.pick(0.7,1.0,(l_o<300.0)),(l_o<60.0)),F.pick(0.25,F.pick(0.25,1.0,(l_o<300.0)),(l_o<60.0)),l_a);this.Sjaj((l_c-330.0),(-60.0),660.0,230.0,F.color(0.0,0.0,0.02,0.55));this.Tn(F.picks(this.Gm.Vr(l_o),"KASNO",(l_o>0.0)),l_c,14.0,38.0,l_tc,1);this.Kutija(l_x0,(l_y-3.0),(l_dx*6.0),6.0,3.0,F.color(1.0,1.0,1.0,0.22));if((l_tk>0.1)){this.Kutija(l_x0,(l_y-3.0),(l_dx*l_tk),6.0,3.0,F.color(1.0,0.72,0.2,1.0));}
{const _5=this.Gm.GateS;for(let b_i=0;b_i<_5.length;b_i++){const b_g_=_5[b_i];l_x=(l_x0+(l_dx*F.f(b_i)));l_on=this.Gm.HasF("z"+F.str(b_i));l_cur=(b_i===this.Gm.Zone);if(l_on){this.Krug(l_x,l_y,15.0,F.color(0.12,0.72,0.28,1.0));this.Kvaka(l_x,l_y,16.0,F.color(1.0,1.0,1.0,1.0));}else {if(l_cur){this.Krug(l_x,l_y,(20.0+(2.0*F.sin((this.Gm.Real*4.0)))),F.color(1.0,0.72,0.2,0.35));}
this.Krug(l_x,l_y,15.0,this.pickc(F.color(1.0,0.72,0.2,1.0),F.color(0.10,0.08,0.18,1.0),l_cur));this.Tx(F.str((b_i+1)),l_x,(l_y-11.0),20.0,F.color(F.pick(0.05,0.8,l_cur),F.pick(0.03,0.8,l_cur),F.pick(0.0,0.9,l_cur),1.0),1);}
}}
l_xe=(l_x0+(l_dx*6.0));this.Krug(l_xe,l_y,18.0,F.color(1.0,0.12,0.45,1.0));this.Tn("B",l_xe,(l_y-13.0),20.0,F.color(1.0,1.0,1.0,1.0),1);}
pickc(p_a,p_b,p_k){if(p_k){return p_a;}
return p_b;}
Stats(){let l_gt="",l_gw=0,l_m="",l_b=0,l_y=0,l_wt=0;this.Traka();l_gt=this.Gm.GoalT;l_gw=F.min(this.Tw(l_gt,30.0),520.0);this.Prelaz(0.0,26.0,(l_gw+210.0),F.pick(92.0,62.0,this.Gm.GoalOk),F.color(0.016,0.010,0.045,0.85));this.Kutija(28.0,40.0,6.0,F.pick(64.0,34.0,this.Gm.GoalOk),3.0,F.color(1.0,0.72,0.2,1.0));this.Tx(l_gt,50.0,36.0,this.Uk(l_gt,30.0,520.0),F.color(1.0,1.0,1.0,1.0),0);if(this.Gm.GoalOk){this.Tx(this.Gm.GoalN+"   "+F.str(F.round(this.Gm.GoalM))+" m",50.0,76.0,23.0,F.color(1.0,0.75,0.25,1.0),0);}
l_m=F.str(this.Gm.Money)+" RSD";this.Sjaj((this.W-330.0),(-50.0),420.0,190.0,F.color(0.0,0.0,0.02,0.6));this.Tx(l_m,(this.W-104.0),30.0,34.0,F.color(0.6,1.0,0.6,1.0),2);l_b=this.Gm.Batt;this.Kutija((this.W-86.0),37.0,46.0,24.0,6.0,F.color(1.0,1.0,1.0,0.9));this.Kutija((this.W-84.0),39.0,42.0,20.0,5.0,F.color(0.03,0.02,0.06,1.0));this.Bx((this.W-81.0),42.0,((36.0*l_b)/100.0),14.0,F.color(F.pick(1.0,0.3,(l_b<20.0)),F.pick(0.15,0.95,(l_b<20.0)),0.25,1.0));this.Bx((this.W-39.0),44.0,4.0,10.0,F.color(1.0,1.0,1.0,0.9));if(((this.Gm.Unread>0)&&(l_b>0.0))){this.Krug((this.W-116.0),92.0,13.0,F.color(1.0,0.12,0.45,1.0));this.Tx(F.str(this.Gm.Unread),(this.W-116.0),82.0,18.0,F.color(1.0,1.0,1.0,1.0),1);this.Tx("TAB",(this.W-40.0),81.0,20.0,F.color(1.0,1.0,1.0,0.8),2);}
if(this.Gm.PhOn){return;}
l_y=126.0;{const _6=this.Gm.ToS;for(let b_i2=0;b_i2<_6.length;b_i2++){const b_t=_6[b_i2];l_wt=(this.Tw(b_t,24.0)+36.0);this.Kutija(((this.W-28.0)-l_wt),l_y,l_wt,40.0,20.0,F.color(0.016,0.010,0.045,0.8));this.Tx(b_t,(this.W-46.0),(l_y+7.0),24.0,F.color(1.0,1.0,1.0,1.0),2);l_y+=47.0;}}
}
Vreme(){}
Dugme(p_t,p_c,p_y,p_w_){let l_pu=0,l_k=0;l_pu=(0.5+(0.5*F.sin((this.Gm.Real*4.0))));this.Kutija(((p_c-(p_w_*0.5))-5.0),(p_y-5.0),(p_w_+10.0),84.0,42.0,F.color(1.0,0.72,0.2,(0.16+(0.16*l_pu))));this.Kutija((p_c-(p_w_*0.5)),p_y,p_w_,74.0,37.0,F.color(1.0,0.72,0.2,1.0));let [b_tw,b_th]=this.GetTextSize(p_t,"/Game/UI/BlejaNeon_Font.BlejaNeon_Font",1.0);l_k=((40.0*this.U_)/F.max(b_th,1.0));this.DrawText(p_t,F.color(0.06,0.02,0.08,1.0),((p_c*this.U_)-((b_tw*l_k)*0.5)),(((p_y+16.0))*this.U_),"/Game/UI/BlejaNeon_Font.BlejaNeon_Font",l_k);}
Nije(){let l_c=0;l_c=(this.W*0.5);this.Bx(0.0,0.0,this.W,1080.0,F.color(0.03,0.0,0.015,0.72));this.Tn("NISI USPEO",(l_c+3.0),292.0,84.0,F.color(1.0,0.16,0.24,1.0),1);this.Tx(this.Gm.Rod(this.Gm.MgRes),l_c,430.0,38.0,F.color(1.0,1.0,1.0,1.0),1);this.Tx(F.picks("Bez pečata nema dalje. ","",this.Gm.JeCilj(this.Gm.DlgNpc))+"Pokušaj "+F.str((this.Gm.MgTry+1))+"!",l_c,488.0,27.0,F.color(1.0,0.75,0.35,1.0),1);this.Dugme("E   PONOVO",l_c,568.0,420.0);this.Tx("Q   odustani za sada",l_c,672.0,26.0,F.color(1.0,1.0,1.0,0.65),1);}
Trot(){let l_c=0,l_t=0,l_d=0,l_ok=false,l_pu=0,l_e=0,l_al=0,l_q=V0,l_x=0,l_y=0,l_z=0,l_rc=C0,l_gx=0,l_gy=0;l_c=(this.W*0.5);l_t=this.Gm.TroT;l_d=this.Gm.TroD;l_ok=this.Gm.TroOk;l_pu=(0.5+(0.5*F.sin((l_t*13.0))));this.Bx(0.0,0.0,this.W,1080.0,F.color(1.0,0.0,0.0,(0.07+(0.05*l_pu))));for(let b_i=0,_7=5;b_i<_7;b_i++){l_e=(26.0*F.f((5-b_i)));l_al=(0.035+(0.025*l_pu));this.Bx(0.0,0.0,l_e,1080.0,F.color(1.0,0.0,0.0,l_al));this.Bx((this.W-l_e),0.0,l_e,1080.0,F.color(1.0,0.0,0.0,l_al));this.Bx(0.0,0.0,this.W,l_e,F.color(1.0,0.0,0.0,l_al));this.Bx(0.0,(1080.0-l_e),this.W,l_e,F.color(1.0,0.0,0.0,l_al));}
let b_it=this.Gm.Tro;if(F.valid(b_it)){l_q=this.Project(F.vadd(b_it.K2_GetActorLocation(),F.vec(0.0,0.0,105.0)),false);if((l_q.z>0.0)){l_x=(l_q.x/this.U_);l_y=(l_q.y/this.U_);l_z=F.clamp(((1150.0/F.max(l_d,1.5))/F.max((1.0-(0.8*this.Gm.P.Zum)),0.2)),60.0,330.0);l_rc=F.color(1.0,0.12,0.08,1.0);for(let b_sx=0,_8=2;b_sx<_8;b_sx++){for(let b_sy=0,_9=2;b_sy<_9;b_sy++){l_gx=((F.f(b_sx)*2.0)-1.0);l_gy=((F.f(b_sy)*2.0)-1.0);this.DrawLine((((l_x+(l_gx*l_z)))*this.U_),(((l_y+(l_gy*l_z)))*this.U_),(((l_x+((l_gx*l_z)*0.6)))*this.U_),(((l_y+(l_gy*l_z)))*this.U_),l_rc,(6.0*this.U_));this.DrawLine((((l_x+(l_gx*l_z)))*this.U_),(((l_y+(l_gy*l_z)))*this.U_),(((l_x+(l_gx*l_z)))*this.U_),(((l_y+((l_gy*l_z)*0.6)))*this.U_),l_rc,(6.0*this.U_));}
}
this.Tx(F.str(F.round(F.max(l_d,0.0)))+" m",l_x,((l_y-l_z)-46.0),36.0,F.color(1.0,0.85,0.2,1.0),1);}
}
this.Tn("OPREZNO!",l_c,90.0,(104.0+(10.0*l_pu)),F.color(1.0,0.18,0.1,1.0),1);this.Tx("TROTINET IDE PRAVO NA TEBE",l_c,238.0,42.0,F.color(1.0,1.0,1.0,1.0),1);if(l_ok){this.Bx((l_c-260.0),770.0,520.0,190.0,F.color(0.05,0.65,0.2,0.9));this.Tx("SKOČI SAD!",l_c,872.0,70.0,F.color(1.0,1.0,1.0,1.0),1);this.Tasteri("SPACE",l_c,786.0,78.0);}else {this.Bx((l_c-260.0),770.0,520.0,190.0,F.color(0.012,0.008,0.035,0.8));this.Tx("Čekaj... pa skoči",l_c,884.0,44.0,F.color(1.0,0.85,0.4,1.0),1);this.Tasteri("SPACE",l_c,790.0,72.0);this.Bx((l_c-250.0),944.0,(500.0*F.clamp((1.0-(((l_d-5.6))/27.0)),0.0,1.0)),10.0,F.color(1.0,0.4,0.1,1.0));}
}
Konfete(p_t){let l_u=0,l_x=0,l_v=0,l_y=0,l_z=0;for(let b_i=0,_10=120;b_i<_10;b_i++){l_u=(F.f(b_i)*0.7548);l_x=((((l_u-F.floor(l_u)))*this.W)+(40.0*F.sin(((p_t*2.0)+F.f(b_i)))));l_v=((p_t*((0.16+(0.012*F.f((b_i%9))))))+(F.f(b_i)*0.618));l_y=((((l_v-F.floor(l_v)))*1160.0)-40.0);l_z=(7.0+(F.f((b_i%5))*2.4));this.Bx(l_x,l_y,l_z,(l_z*((0.35+(0.65*F.abs(F.sin(((p_t*5.0)+F.f(b_i)))))))),F.hsv(F.f((((b_i*47))%360)),0.85,1.0,0.95));}
}
Zavrsnica(){let l_t=0,l_c=0,l_ks=false,l_a=0,l_n1="",l_z=0;l_t=this.Gm.ZurT;l_c=(this.W*0.5);l_ks=this.Gm.Kasno;if(l_ks){this.Bx(0.0,0.0,this.W,1080.0,F.color(0.0,0.01,0.06,0.34));}else {this.Konfete(l_t);}
this.Trake((F.clamp((l_t*2.0),0.0,1.0)*0.85));l_a=F.clamp(F.min((((l_t-0.5))*2.5),(8.5-l_t)),0.0,1.0);if((l_a>0.0)){l_n1=F.picks("STIGAO SI... ALI KASNO","USPEO SI!",l_ks);l_z=F.pick(104.0,170.0,l_ks);l_n1=this.Gm.Rod(l_n1);this.Tn(l_n1,l_c,196.0,(l_z*0.78),F.color(1.0,0.95,0.85,l_a),1);this.Tx(this.Gm.Rod(F.picks("Rok je bio "+this.Gm.Vr(this.Gm.Rok)+", a ti si stigao za "+this.Gm.Vr(this.Gm.Sec)+". Ekipa je otišla kući.","Stigao si na vreme: "+this.Gm.Vr(this.Gm.Sec)+". Cela Bleja te čeka!",l_ks)),l_c,F.pick(330.0,392.0,l_ks),42.0,F.color(1.0,0.75,0.3,l_a),1);}
if((F.slen(this.Gm.ZurS)>0)){this.Tx(this.Up(this.Gm.ZurN),l_c,828.0,30.0,F.color(1.0,0.35,0.6,1.0),1);this.Lines(this.Gm.ZurS,l_c,868.0,36.0,F.color(1.0,1.0,1.0,1.0),1);}
if((l_ks&&(l_t>14.5))){this.Tx("Sledeći put preskači priču i ne gubi vreme na greškama.",l_c,800.0,38.0,F.color(1.0,1.0,1.0,1.0),1);}
if((l_t>1.0)){this.Tx("Drži E da preskočiš",(this.W-60.0),1020.0,24.0,F.color(1.0,1.0,1.0,0.55),2);if((this.Gm.SkipT>0.02)){this.Bx((this.W-300.0),1052.0,(240.0*F.clamp(this.Gm.SkipT,0.0,1.0)),6.0,F.color(1.0,0.7,0.2,1.0));}
}
}
Meta(){let l_q=V0,l_x=0,l_y=0,l_zl=C0,l_a=0,l_pl=V0,l_dy=0,l_rr=0,l_ex=0;if((((((!this.Gm.GoalOk||(this.Gm.Dlg>=0))||(this.Gm.GoalM<4.0))||(this.Gm.CardOn>0))||(this.Gm.StampT>0.0))||(this.Gm.TroT>=0.0))){return;}
if((((F.slen(this.Gm.Mg)>0)&&!F.starts(this.Gm.Mg,"potera"))&&!F.seq(this.Gm.Mg,"krij"))){return;}
if(!this.Gm.MgRdy){return;}
l_q=this.Project(F.vadd(this.Gm.GoalV,F.vec(0.0,0.0,250.0)),false);l_x=(l_q.x/this.U_);l_y=F.clamp((l_q.y/this.U_),190.0,820.0);l_zl=F.color(1.0,0.72,0.12,1.0);if((((l_q.z>0.0)&&(l_x>70.0))&&(l_x<(this.W-70.0)))){this.Tx(F.str(F.round(this.Gm.GoalM))+" m",l_x,(l_y-64.0),28.0,l_zl,1);l_a=(5.0*F.sin((this.Gm.Real*4.0)));this.DrawLine((((l_x-17.0))*this.U_),((((l_y-28.0)+l_a))*this.U_),(l_x*this.U_),((((l_y-8.0)+l_a))*this.U_),l_zl,(7.0*this.U_));this.DrawLine((((l_x+17.0))*this.U_),((((l_y-28.0)+l_a))*this.U_),(l_x*this.U_),((((l_y-8.0)+l_a))*this.U_),l_zl,(7.0*this.U_));return;}
let b_pc=this.Gm.Pc;l_pl=this.Gm.P.K2_GetActorLocation();l_dy=F.normaxis((F.yawto(l_pl,this.Gm.GoalV).yaw-b_pc.GetControlRotation().yaw));l_rr=F.pick(1.0,(-1.0),(l_dy>0.0));l_ex=(F.pick((this.W-70.0),70.0,(l_dy>0.0))+((l_rr*7.0)*F.sin((this.Gm.Real*6.0))));this.Bx((l_ex-44.0),470.0,88.0,112.0,F.color(0.012,0.008,0.035,0.7));this.DrawLine((((l_ex-(l_rr*16.0)))*this.U_),(488.0*this.U_),(((l_ex+(l_rr*16.0)))*this.U_),(516.0*this.U_),l_zl,(9.0*this.U_));this.DrawLine((((l_ex-(l_rr*16.0)))*this.U_),(544.0*this.U_),(((l_ex+(l_rr*16.0)))*this.U_),(516.0*this.U_),l_zl,(9.0*this.U_));this.Tx(F.str(F.round(this.Gm.GoalM))+" m",l_ex,550.0,24.0,l_zl,1);}
Taster(p_k,p_x,p_y,p_s,p_on){let l_w1=0,l_z=0;l_w1=F.max((this.Tw(p_k,(p_s*0.62))+(p_s*0.6)),p_s);this.Kutija(p_x,(p_y+(p_s*0.08)),l_w1,p_s,(p_s*0.22),F.color(0.0,0.0,0.0,0.6));this.Kutija(p_x,p_y,l_w1,p_s,(p_s*0.22),F.color(F.pick(1.0,0.94,p_on),F.pick(0.74,0.94,p_on),F.pick(0.22,0.98,p_on),1.0));let [b_tw,b_th]=this.GetTextSize(p_k,"/Game/UI/F_Tekst.F_Tekst",1.0);l_z=(((p_s*0.66)*this.U_)/F.max(b_th,1.0));this.DrawText(p_k,F.color(0.05,0.03,0.09,1.0),((((p_x+(l_w1*0.5)))*this.U_)-((b_tw*l_z)*0.5)),(((p_y+(p_s*0.16)))*this.U_),"/Game/UI/F_Tekst.F_Tekst",l_z);return l_w1;}
Tasteri(p_l,p_c,p_y,p_s){let l_ks_=[],l_tot=0,l_x=0;l_ks_=F.split(p_l,",",true);l_tot=0.0;{const _11=l_ks_;for(let _11i=0;_11i<_11.length;_11i++){const b_k=_11[_11i];l_tot+=(F.max((this.Tw(b_k,(p_s*0.62))+(p_s*0.6)),p_s)+14.0);}}
l_x=((p_c-(l_tot*0.5))+7.0);{const _12=l_ks_;for(let b_i=0;b_i<_12.length;b_i++){const b_k2=_12[b_i];l_x+=(this.Taster(b_k2,l_x,p_y,p_s,(((F.trunc((this.Gm.Real*2.5))%F.count(l_ks_)))===b_i))+14.0);}}
}
Uputstvo(){let l_c=0,l_cd=0,l_k=0,l_nt="";l_c=(this.W*0.5);l_cd=this.Gm.MgCd;if((l_cd>0.0)){l_k=(l_cd-F.floor(l_cd));this.Sjaj((l_c-380.0),190.0,760.0,560.0,F.color(0.0,0.0,0.03,0.8));this.Tn(F.str((F.trunc(l_cd)+1)),l_c,(380.0-(40.0*l_k)),(180.0+(80.0*l_k)),F.color(1.0,0.78,0.25,1.0),1);return;}
this.Bx(0.0,0.0,this.W,1080.0,F.color(0.01,0.005,0.03,0.5));this.Panel((l_c-560.0),220.0,1120.0,610.0,0.93);l_nt=this.Up(this.Gm.Rod(this.Gm.MgTit));this.Tn(l_nt,l_c,262.0,F.min(58.0,(1500.0/F.f(F.maxi(F.slen(l_nt),1)))),F.color(1.0,0.78,0.25,1.0),1);this.Lines(this.Gm.MgHlp,l_c,372.0,35.0,F.color(1.0,1.0,1.0,1.0),1);this.Tasteri(this.Gm.MgKey,l_c,560.0,84.0);this.Dugme(this.Gm.Rod("E   SPREMAN SAM"),l_c,706.0,520.0);}
Karta(){let l_c=0,l_intro=false,l_y0=0,l_x=0,l_y=0,l_on=false,l_nov=false,l_r=0;l_c=(this.W*0.5);l_intro=(this.Gm.CardOn===1);l_y0=F.pick(170.0,300.0,l_intro);if(l_intro){this.Bx(0.0,0.0,this.W,1080.0,F.color(0.01,0.005,0.03,0.6));}
this.Panel((l_c-590.0),l_y0,1180.0,F.pick(730.0,370.0,l_intro),0.94);this.Tn("VIP KARTA",l_c,(l_y0+30.0),52.0,F.color(1.0,0.78,0.25,1.0),1);for(let b_i=0,_13=6;b_i<_13;b_i++){l_x=((l_c-470.0)+(F.f(b_i)*188.0));l_y=(l_y0+182.0);l_on=this.Gm.HasF("z"+F.str(b_i));l_nov=(!l_intro&&(b_i===this.Gm.StampK));l_r=58.0;if(l_nov){l_r=(58.0+(F.max((this.Gm.StampT-3.9),0.0)*420.0));}
this.Krug(l_x,l_y,60.0,F.color(0.09,0.06,0.17,1.0));this.Prsten(l_x,l_y,66.0,F.color(1.0,1.0,1.0,0.35));this.Tn(F.str((b_i+1)),l_x,(l_y-31.0),46.0,F.color(1.0,1.0,1.0,0.35),1);if(l_on){this.Krug(l_x,l_y,l_r,this.ZC(b_i));this.Kvaka(l_x,l_y,58.0,F.color(1.0,1.0,1.0,1.0));}
this.Tx(this.Gm.ZIme(b_i),l_x,(l_y+78.0),23.0,F.color(1.0,F.pick(0.78,1.0,l_nov),F.pick(0.25,1.0,l_nov),1.0),1);}
if(l_intro){this.Lines("Dragan u klub pušta samo onoga ko ima svih ŠEST pečata.^Na svakom delu keja jedna osoba deli pečat. Pomozi joj.^Prati zlatne strelice.^Ekipa te čeka 15 minuta. Posle idu kući!",l_c,(l_y0+350.0),34.0,F.color(1.0,1.0,1.0,1.0),1);this.Dugme("E   KREĆEM!",l_c,(l_y0+606.0),460.0);}else {this.Tx(F.picks("PEČAT! Kapija je otvorena, idi dalje uz reku.","Svih šest! Pravac Dragan i klub Bleja!",(this.Gm.Pecata()<6)),l_c,(l_y0+310.0),32.0,F.color(1.0,0.8,0.3,1.0),1);}
}
Trake(p_k){let l_h=0;l_h=(118.0*p_k);this.Bx(0.0,0.0,this.W,l_h,F.color(0.0,0.0,0.0,1.0));this.Bx(0.0,(1080.0-l_h),this.W,(l_h+2.0),F.color(0.0,0.0,0.0,1.0));}
Paznja(){let l_t=0,l_a=0,l_nm="";l_t=this.Gm.AttT;if((l_t<=0.0)){return;}
let b_n=this.Gm.AttN;if(!F.valid(b_n)){return;}
l_a=F.clamp(F.min((((3.1-l_t))*4.0),(l_t*3.0)),0.0,1.0);this.Trake((l_a*0.62));l_nm=this.Up(b_n.Nm);this.Tn(l_nm,(100.0-(30.0*((1.0-l_a)))),764.0,62.0,F.color(1.0,1.0,1.0,l_a),0);this.Tx(b_n.Kljuc,102.0,846.0,32.0,F.color(1.0,0.75,0.3,l_a),0);if((b_n.Marker===this.Gm.Zone)){this.Kutija(100.0,712.0,236.0,38.0,19.0,F.color(1.0,0.72,0.2,l_a));this.DrawText("DAJE PEČAT",F.color(0.06,0.02,0.08,l_a),(134.0*this.U_),(718.0*this.U_),"/Game/UI/F_Tekst.F_Tekst",((25.0*this.U_)/F.max(this.Hb,1.0)));}
}
Filmski(){let l_t=0,l_c=0,l_k=0,l_a=0;l_t=this.Gm.FilmT;this.Trake(F.clamp(F.min((l_t*2.0),(((47.0-l_t))*2.0)),0.0,1.0));l_c=(this.W*0.5);if((l_t<5.0)){l_k=(l_t-F.floor(l_t));this.Tn(F.str((5-F.trunc(l_t))),l_c,(330.0-(60.0*((1.0-l_k)))),(260.0+(120.0*((1.0-l_k)))),F.color(1.0,0.9,0.5,(1.0-(l_k*0.6))),1);this.Tx("ODBROJAVANJE DO PONOĆI",l_c,980.0,40.0,F.color(1.0,1.0,1.0,0.9),1);}else if((l_t<12.5)){l_a=F.clamp(F.min((((l_t-5.0))*3.0),((12.5-l_t))),0.0,1.0);this.Tn("SREĆNA NOVA GODINA!",l_c,410.0,104.0,F.color(1.0,0.95,0.8,l_a),1);this.Tx("Beograd, Savski kej, 00:00",l_c,570.0,44.0,F.color(1.0,0.75,0.3,l_a),1);}

if((l_t>1.0)){this.Tx("Drži E da preskočiš",(this.W-60.0),1000.0,24.0,F.color(1.0,1.0,1.0,0.55),2);if((this.Gm.SkipT>0.02)){this.Bx((this.W-300.0),1034.0,(240.0*F.clamp(this.Gm.SkipT,0.0,1.0)),6.0,F.color(1.0,0.7,0.2,1.0));}
}
}
Pocetak(){let l_c=0,l_i=0;if(((((((((this.Gm.Dlg>=0)||(this.Gm.Zone!==0))||this.Gm.HasF("h_ok"))||(this.Gm.Call>=0))||(this.Gm.CardOn>0))||(this.Gm.AttT>0.0))||(F.slen(this.Gm.Mg)>0))||F.valid(this.Gm.Near))){return;}
l_c=(this.W*0.5);l_i=this.Gm.HintI;if((l_i>4)){return;}
this.Sjaj((l_c-460.0),770.0,920.0,290.0,F.color(0.0,0.0,0.03,0.85));this.Tx(F.picks("Hodaj i gledaj mišem",F.picks("Trči",F.picks("Skoči",F.picks(F.picks("Čučni (drži)","Čučni (ponovo C: ustani)",this.Gm.P.DuckH),"Prati zlatne strelice do babe Radmile",(l_i===3)),(l_i===2)),(l_i===1)),(l_i===0)),l_c,F.pick(830.0,872.0,(l_i<4)),32.0,F.color(1.0,1.0,1.0,1.0),1);if((l_i<4)){this.Tasteri(F.picks("W,A,S,D",F.picks("SHIFT,W",F.picks("SPACE","C",(l_i===2)),(l_i===1)),(l_i===0)),l_c,884.0,62.0);}
}
Dialog(){let l_n=0,l_h=0,l_hh=0,l_y=0,l_x=0,l_yy=0,l_s=false,l_ok=false;l_n=F.count(this.Gm.OL);l_h=158.0;l_hh=((l_h+(F.f(l_n)*50.0))+18.0);l_y=((1080.0-l_hh)-44.0);l_x=((this.W*0.5)-680.0);this.Panel(l_x,l_y,1360.0,l_hh,0.9);this.Tn(this.Up(this.Gm.DName),(l_x+40.0),(l_y+22.0),30.0,F.color(1.0,0.72,0.2,1.0),0);this.Lines(F.sub(this.Gm.DTxt,0,(F.trunc((this.Gm.DT0*48.0))+1)),(l_x+40.0),(l_y+66.0),31.0,F.color(1.0,1.0,1.0,1.0),0);{const _14=this.Gm.OL;for(let b_i=0;b_i<_14.length;b_i++){const b_o=_14[b_i];l_yy=((l_y+l_h)+(F.f(b_i)*50.0));l_s=(this.Gm.Sel===b_i);l_ok=F.g(this.Gm.OOk,b_i,false);if(l_s){this.Kutija((l_x+24.0),l_yy,1312.0,46.0,14.0,F.color(1.0,0.72,0.2,F.pick(1.0,0.3,l_ok)));}
if(l_s){this.DrawText(F.str((b_i+1))+"   "+b_o,F.color(0.06,0.02,0.08,1.0),(((l_x+44.0))*this.U_),(((l_yy+8.0))*this.U_),"/Game/UI/F_Tekst.F_Tekst",((28.0*this.U_)/F.max(this.Hb,1.0)));}else {this.Tx(F.str((b_i+1))+"   "+b_o,(l_x+44.0),(l_yy+8.0),26.4,F.color(1.0,F.pick(1.0,0.5,l_ok),F.pick(1.0,0.5,l_ok),F.pick(0.85,0.5,l_ok)),0);}
}}
}
Arrow(p_k,p_x,p_y,p_s,p_c){this.Bx((p_x-(p_s*0.5)),(p_y-(p_s*0.5)),p_s,p_s,p_c);this.Tx(F.picks("A",F.picks("S",F.picks("W","D",(p_k===2)),(p_k===1)),(p_k===0)),p_x,(p_y-(p_s*0.42)),(p_s*0.76),F.color(0.0,0.0,0.0,1.0),1);}
Game_(){let l_m="",l_c=0,l_v=0,l_t=0,l_zd=false,l_za_=false,l_wa=0,l_wd=0,l_dy=0,l_kk=0,l_sd=false,l_dl=0,l_op=0,l_nz=false;if(this.Gm.MgFl){this.Nije();return;}
if((this.Gm.UvT>=0.0)){return;}
if(!this.Gm.MgRdy){this.Uputstvo();return;}
l_m=this.Gm.Mg;l_c=(this.W*0.5);this.Sjaj((l_c-560.0),92.0,1120.0,150.0,F.color(0.0,0.0,0.03,0.8));this.Tn(this.Up(this.Gm.Rod(this.Gm.MgTit)),l_c,144.0,30.0,F.color(1.0,0.78,0.25,1.0),1);l_v=this.Gm.MgV;l_t=this.Gm.MgT;if(F.seq(l_m,"balans")){this.Bx((l_c-400.0),900.0,800.0,34.0,F.color(0.02,0.01,0.05,0.85));this.Bx((l_c-400.0),900.0,120.0,34.0,F.color(1.0,0.1,0.15,0.8));this.Bx((l_c+280.0),900.0,120.0,34.0,F.color(1.0,0.1,0.15,0.8));this.Bx((l_c-90.0),900.0,180.0,34.0,F.color(0.1,0.8,0.3,0.6));this.Bx(((l_c-9.0)+(l_v*390.0)),884.0,18.0,66.0,F.color(1.0,0.95,0.4,1.0));l_zd=(l_v<(-0.16));l_za_=(l_v>0.16);l_wa=this.Taster("A",(l_c-500.0),F.pick(866.0,880.0,l_za_),F.pick(96.0,66.0,l_za_),l_za_);l_wd=this.Taster("D",(l_c+F.pick(410.0,430.0,l_zd)),F.pick(866.0,880.0,l_zd),F.pick(96.0,66.0,l_zd),l_zd);this.Tx(F.picks("DRŽI A!",F.picks("DRŽI D!","Super, tako drži!",l_zd),l_za_),l_c,956.0,44.0,F.color(1.0,F.pick(1.0,0.75,(!l_za_&&!l_zd)),0.3,1.0),1);this.Tx(F.str(F.maxi(F.round((this.Gm.MgPar-l_t)),0))+" s",l_c,836.0,44.0,F.color(1.0,1.0,1.0,1.0),1);}
if(F.seq(l_m,"ritam")){this.Bx((l_c-260.0),220.0,520.0,700.0,F.color(0.02,0.01,0.05,0.72));this.Bx((l_c-260.0),806.0,520.0,6.0,F.color(1.0,1.0,1.0,0.9));for(let b_i=0,_15=4;b_i<_15;b_i++){this.Arrow(b_i,((l_c-195.0)+(F.f(b_i)*130.0)),809.0,86.0,F.color(1.0,1.0,1.0,0.22));}
{const _16=this.Gm.NoT;for(let b_j=0;b_j<_16.length;b_j++){const b_nt=_16[b_j];l_dy=(((b_nt-l_t))*235.0);if(((F.g(this.Gm.NoS,b_j,0)===0)&&(l_dy<560.0))){l_kk=F.g(this.Gm.NoK,b_j,0);this.Arrow(l_kk,((l_c-195.0)+(F.f(l_kk)*130.0)),(809.0-l_dy),82.0,F.hsv(((F.f(l_kk)*85.0)+10.0),0.85,1.0,1.0));}
}}
this.Tx(this.Gm.MgTx,l_c,866.0,40.0,F.color(1.0,0.85,0.2,1.0),1);this.Tx("Pritisni slovo kad stigne na belu liniju",l_c,936.0,28.0,F.color(1.0,1.0,1.0,1.0),1);this.Tx("PROLAZ: "+F.str(((((this.Gm.MgN+1))/2)|0)),(l_c+340.0),626.0,26.0,F.color(0.5,1.0,0.6,1.0),0);this.Tx(F.str(this.Gm.MgHit)+" / "+F.str(this.Gm.MgN),(l_c+340.0),560.0,52.0,F.color(1.0,1.0,1.0,1.0),0);}
if(F.seq(l_m,"refleks")){l_sd=(this.Gm.MgSt===1);this.Bx((l_c-360.0),400.0,720.0,230.0,F.color(F.pick(0.05,0.5,l_sd),F.pick(0.75,0.04,l_sd),F.pick(0.15,0.06,l_sd),0.85));this.Tx(this.Gm.MgTx,l_c,450.0,110.0,F.color(1.0,1.0,1.0,1.0),1);this.Tx(F.picks("PRITISNI E!","ne diraj ništa...",l_sd),l_c,580.0,32.0,F.color(1.0,1.0,1.0,1.0),1);this.Tx("Pogođeno "+F.str(this.Gm.MgHit)+"   Preostalo "+F.str(F.maxi(this.Gm.MgN,0)),l_c,650.0,34.0,F.color(1.0,1.0,1.0,1.0),1);}
if(F.seq(l_m,"stop")){this.Bx((l_c-450.0),800.0,900.0,60.0,F.color(0.02,0.01,0.05,0.85));this.Bx(((l_c-450.0)+(900.0*0.68)),800.0,(900.0*0.25),60.0,F.color(0.1,0.85,0.3,0.8));this.Bx(((l_c-450.0)+(900.0*0.985)),780.0,16.0,100.0,F.color(0.8,0.8,0.8,1.0));this.Bx((((l_c-450.0)+(900.0*F.min(l_v,1.0)))-70.0),808.0,70.0,44.0,F.color(0.85,0.1,0.1,1.0));this.Tx(this.Gm.MgTx,l_c,690.0,78.0,F.color(1.0,0.9,0.3,1.0),1);this.Tx("Pritisni E kad je auto u ZELENOM",l_c,880.0,36.0,F.color(1.0,1.0,1.0,1.0),1);}
if(F.seq(l_m,"mash")){this.Bx((l_c-300.0),820.0,600.0,54.0,F.color(0.02,0.01,0.05,0.85));this.Bx((l_c-294.0),826.0,(588.0*F.clamp(l_v,0.0,1.0)),42.0,F.color(1.0,0.45,0.1,1.0));this.Tx("E  E  E  E  E!",l_c,740.0,(62.0+(6.0*F.sin((l_t*20.0)))),F.color(1.0,0.9,0.3,1.0),1);this.Tx(F.str(F.maxi(F.round((this.Gm.MgA-l_t)),0))+" s",l_c,886.0,38.0,F.color(1.0,1.0,1.0,1.0),1);}
if(F.seq(l_m,"cekaj")){this.Bx((l_c-460.0),440.0,920.0,150.0,F.color(0.02,0.01,0.05,0.8));this.Tx(this.Gm.MgTx,l_c,480.0,44.0,F.color(1.0,0.95,0.85,1.0),1);this.Bx((l_c-450.0),574.0,(900.0*F.clamp((l_t/this.Gm.MgPar),0.0,1.0)),10.0,F.color(1.0,0.12,0.45,1.0));}
if(F.seq(l_m,"slikaj")){if((this.Gm.MgB>0.5)){this.Bx((l_c-426.0),244.0,852.0,8.0,F.color(0.1,1.0,0.3,1.0));this.Bx((l_c-426.0),828.0,852.0,8.0,F.color(0.1,1.0,0.3,1.0));this.Bx((l_c-426.0),244.0,8.0,592.0,F.color(0.1,1.0,0.3,1.0));this.Bx((l_c+418.0),244.0,8.0,592.0,F.color(0.1,1.0,0.3,1.0));this.Tx("SAD! KLIKNI!",l_c,770.0,44.0,F.color(0.3,1.0,0.4,1.0),1);}
this.Bx((l_c-420.0),250.0,90.0,5.0,F.color(1.0,1.0,1.0,0.9));this.Bx((l_c-420.0),250.0,5.0,90.0,F.color(1.0,1.0,1.0,0.9));this.Bx((l_c+330.0),250.0,90.0,5.0,F.color(1.0,1.0,1.0,0.9));this.Bx((l_c+415.0),250.0,5.0,90.0,F.color(1.0,1.0,1.0,0.9));this.Bx((l_c-420.0),825.0,90.0,5.0,F.color(1.0,1.0,1.0,0.9));this.Bx((l_c-420.0),740.0,5.0,90.0,F.color(1.0,1.0,1.0,0.9));this.Bx((l_c+330.0),825.0,90.0,5.0,F.color(1.0,1.0,1.0,0.9));this.Bx((l_c+415.0),740.0,5.0,90.0,F.color(1.0,1.0,1.0,0.9));this.Bx((l_c-3.0),537.0,6.0,6.0,F.color(1.0,1.0,1.0,0.8));this.Panel((l_c-560.0),868.0,1120.0,62.0,0.85);this.Tx(this.Gm.MgTx,l_c,878.0,38.0,F.color(1.0,0.85,0.4,1.0),1);this.Tx("Levi klik: slikaj     Još "+F.str(this.Gm.MgN)+"     Živci: "+F.str((5-F.trunc(this.Gm.MgVel))),l_c,942.0,27.0,F.color(1.0,1.0,1.0,1.0),1);}
if(F.seq(l_m,"bezi")){this.Tx(F.str(F.maxi(F.round((this.Gm.MgPar-l_t)),0)),l_c,225.0,110.0,F.color(1.0,0.3,0.2,1.0),1);this.Tx("SHIFT + W: TRČI!",l_c,350.0,40.0,F.color(1.0,1.0,1.0,1.0),1);}
if(F.starts(l_m,"potera")){l_dl=this.Gm.MgA;l_op=F.clamp((1.0-(((l_dl-2.0))/9.0)),0.0,1.0);this.Bx((l_c-400.0),204.0,800.0,20.0,F.color(0.02,0.01,0.05,0.85));this.Bx((l_c-398.0),206.0,(796.0*l_v),16.0,F.color(0.2,0.9,0.5,1.0));this.Tx("Do spasa: "+F.str(F.maxi(F.round((this.Gm.PotEnd-this.Gm.S)),0))+" m",l_c,232.0,30.0,F.color(1.0,1.0,1.0,1.0),1);this.Tx("Iza tebe: "+F.str(F.round(l_dl))+" m",l_c,960.0,38.0,F.color(1.0,(1.0-(l_op*0.8)),(1.0-(l_op*0.8)),1.0),1);this.Bx(0.0,1050.0,this.W,30.0,F.color(1.0,0.05,0.05,(l_op*0.55)));this.Bx(0.0,0.0,24.0,1080.0,F.color(1.0,0.05,0.05,(l_op*0.45)));this.Bx((this.W-24.0),0.0,24.0,1080.0,F.color(1.0,0.05,0.05,(l_op*0.45)));this.Tx(F.picks("Šanse: 2","Šansa: 1",(this.Gm.Lives===2)),(l_c-400.0),232.0,26.0,F.color(1.0,0.8,0.3,1.0),0);if((this.Gm.MgB>0.0)){this.Tx(this.Gm.Rod(this.Gm.MgTx),l_c,330.0,60.0,F.color(1.0,0.85,0.2,F.min((this.Gm.MgB*2.0),1.0)),1);}
if((this.Gm.ObD<9.0)){l_nz=(this.Gm.ObK===80);this.Tasteri(F.picks("SPACE","C",l_nz),l_c,650.0,96.0);this.Tx(F.picks("SKOČI!",F.picks("SAGNI SE! (drži)","SAGNI SE!",this.Gm.P.DuckH),l_nz),l_c,764.0,56.0,F.color(1.0,0.95,0.3,1.0),1);}
}
if(F.seq(l_m,"krij")){this.Krij(l_c,l_v);}
if(F.seq(l_m,"kadar")){this.Kadar(l_c,l_v);}
if(F.seq(l_m,"guzva")){this.Bx((l_c-300.0),224.0,600.0,22.0,F.color(0.02,0.01,0.05,0.85));this.Bx((l_c-298.0),226.0,(596.0*l_v),18.0,F.color(0.2,0.9,0.5,1.0));this.Tx("Dodiri: "+F.str(this.Gm.MgHit)+"  (dozvoljeno "+F.str(F.trunc(this.Gm.MgA))+")   Idi pravo uz reku!",l_c,256.0,30.0,F.color(1.0,1.0,1.0,1.0),1);}
}
Kadar(p_c,p_v){let l_t=0,l_on=false,l_zc=C0,l_gx=0,l_gy=0,l_ax=0,l_ay=0,l_h=V0,l_q=V0,l_x=0,l_dy=0,l_r=0,l_ex=0,l_ko=[],l_kb=0;l_t=this.Gm.MgT;l_on=(this.Gm.MgB>0.5);l_zc=this.pickc(F.color(0.15,1.0,0.35,1.0),F.color(1.0,0.2,0.15,1.0),l_on);this.Bx(0.0,0.0,290.0,1080.0,F.color(0.0,0.0,0.0,0.45));this.Bx((this.W-290.0),0.0,290.0,1080.0,F.color(0.0,0.0,0.0,0.45));for(let b_sx=0,_17=2;b_sx<_17;b_sx++){for(let b_sy=0,_18=2;b_sy<_18;b_sy++){l_gx=((F.f(b_sx)*2.0)-1.0);l_gy=((F.f(b_sy)*2.0)-1.0);l_ax=(p_c+(l_gx*330.0));l_ay=(530.0+(l_gy*250.0));this.DrawLine((l_ax*this.U_),(l_ay*this.U_),(((l_ax-(l_gx*90.0)))*this.U_),(l_ay*this.U_),l_zc,(6.0*this.U_));this.DrawLine((l_ax*this.U_),(l_ay*this.U_),(l_ax*this.U_),(((l_ay-(l_gy*90.0)))*this.U_),l_zc,(6.0*this.U_));}
}
if((F.sin((l_t*6.0))>0.0)){this.Krug(330.0,212.0,13.0,F.color(1.0,0.05,0.05,1.0));}
this.Tx("UŽIVO",354.0,194.0,32.0,F.color(1.0,1.0,1.0,1.0),0);this.Tx(F.str(F.round(this.Gm.MgA))+" gleda",354.0,234.0,26.0,F.color(1.0,0.85,0.4,1.0),0);this.Tx("U kadru "+F.str(F.round((p_v*100.0)))+"%",(this.W-330.0),194.0,32.0,F.color(1.0,1.0,1.0,1.0),2);this.Kutija((this.W-570.0),240.0,240.0,14.0,7.0,F.color(1.0,1.0,1.0,0.25));this.Kutija((this.W-570.0),240.0,F.max((240.0*F.clamp(p_v,0.0,1.0)),14.0),14.0,7.0,this.pickc(F.color(0.15,1.0,0.35,1.0),F.color(1.0,0.5,0.1,1.0),(p_v>=0.55)));this.Bx(((this.W-570.0)+132.0),232.0,4.0,30.0,F.color(1.0,1.0,1.0,1.0));let b_n=this.Gm.KdM;if(F.valid(b_n)){l_h=F.vadd(b_n.K2_GetActorLocation(),F.vec(0.0,0.0,150.0));l_q=this.Project(l_h,false);l_x=(l_q.x/this.U_);if((((l_q.z>0.0)&&(l_x>40.0))&&(l_x<(this.W-40.0)))){this.Prsten(l_x,(l_q.y/this.U_),(58.0+(4.0*F.sin((l_t*7.0)))),l_zc);}
let b_pc=this.Gm.Pc;l_dy=F.normaxis((F.yawto(this.Gm.P.K2_GetActorLocation(),l_h).yaw-b_pc.GetControlRotation().yaw));if(!l_on){l_r=F.pick(1.0,(-1.0),(l_dy>0.0));l_ex=((p_c+(l_r*430.0))+((l_r*10.0)*F.sin((l_t*9.0))));this.DrawLine((((l_ex-(l_r*24.0)))*this.U_),(490.0*this.U_),(((l_ex+(l_r*24.0)))*this.U_),(530.0*this.U_),F.color(1.0,0.72,0.12,1.0),(13.0*this.U_));this.DrawLine((((l_ex-(l_r*24.0)))*this.U_),(570.0*this.U_),(((l_ex+(l_r*24.0)))*this.U_),(530.0*this.U_),F.color(1.0,0.72,0.12,1.0),(13.0*this.U_));}
}
l_ko=F.split(F.picks("Miki, brate, ajdeee|plačem|SRCEEE|ovo je bolje od serije|Miki za predsednika|kum sam|mama gleda sa mnom|frižider tim","šta snimaš, bre|ne vidim ništa|jel to patika?|vrati kadar!|kamerman spava|halo, Bako|gde je Miki|vrtiglavica",l_on),"|",true);l_kb=F.trunc((l_t*0.9));for(let b_j=0,_19=4;b_j<_19;b_j++){this.Tx(F.g(l_ko,(((l_kb+(b_j*3)))%F.count(l_ko)),""),26.0,(700.0-(F.f(b_j)*40.0)),22.0,F.color(1.0,1.0,1.0,(0.95-(F.f(b_j)*0.2))),0);}
this.Panel((p_c-600.0),860.0,1200.0,124.0,0.88);this.Tn("PRIČA: "+this.Up(this.Gm.KdN),p_c,874.0,28.0,F.color(1.0,0.72,0.2,1.0),1);this.Lines(this.Gm.MgTx,p_c,918.0,30.0,F.color(1.0,1.0,1.0,1.0),1);}
Phone_(){let l_x=0,l_y=0,l_a=0,l_q=[],l_yy=0,l_gl=0,l_zy=0,l_py=0,l_q2=[],l_y2=0,l_b=0;l_x=(this.W-520.0);l_y=200.0;this.Bx((l_x-8.0),(l_y-8.0),476.0,776.0,F.color(0.05,0.05,0.07,1.0));this.Bx(l_x,l_y,460.0,760.0,F.color(0.03,0.02,0.08,0.97));this.Bx(l_x,l_y,460.0,62.0,F.color(1.0,0.12,0.45,1.0));l_a=this.Gm.PhApp;this.Tx(F.picks("PORUKE",F.picks("MAPA",F.picks("FEED","BATERIJA",(l_a===2)),(l_a===1)),(l_a===0)),(l_x+230.0),(l_y+10.0),38.0,F.color(1.0,1.0,1.0,1.0),1);if((l_a===0)){{const _20=this.Gm.Inbox;for(let b_i=0;b_i<_20.length;b_i++){const b_t=_20[b_i];if((b_i<8)){l_q=F.split(b_t,"~",false);l_yy=((l_y+76.0)+(F.f(b_i)*76.0));this.Bx((l_x+14.0),l_yy,432.0,68.0,F.color(0.12,0.1,0.22,1.0));this.Tx(F.g(l_q,0,""),(l_x+26.0),(l_yy+6.0),22.0,F.color(1.0,0.6,0.2,1.0),0);this.Tx(F.g(l_q,1,""),(l_x+26.0),(l_yy+35.0),F.pick(22.0,17.0,(F.slen(F.g(l_q,1,""))<36)),F.color(1.0,1.0,1.0,1.0),0);}
}}
}
if((l_a===1)){if((this.Gm.Batt<15.0)){this.Lines("Slaba baterija.^Mapa je isključena.^Pitaj narod.",(l_x+230.0),(l_y+260.0),32.0,F.color(1.0,0.4,0.4,1.0),1);}else {l_gl=F.pick((F.sin((this.Gm.Real*3.0))*160.0),0.0,(this.Gm.Gps>0.0));this.Bx((l_x+110.0),(l_y+90.0),8.0,600.0,F.color(0.25,0.45,1.0,1.0));{const _21=this.Gm.ZS;for(let b_i3=0;b_i3<_21.length;b_i3++){const b_z=_21[b_i3];l_zy=((l_y+690.0)-((b_z/1076.0)*600.0));this.Bx((l_x+100.0),(l_zy-5.0),28.0,10.0,F.color(1.0,0.6,0.1,1.0));this.Tx(F.g(this.Gm.ZName,b_i3,""),(l_x+146.0),(l_zy-15.0),27.0,F.color(1.0,1.0,1.0,1.0),0);}}
l_py=(((l_y+690.0)-((F.clamp(this.Gm.S,0.0,1076.0)/1076.0)*600.0))+l_gl);this.Bx((l_x+98.0),(F.clamp(l_py,(l_y+80.0),(l_y+700.0))-10.0),32.0,20.0,F.color(1.0,0.12,0.45,1.0));this.Tx("TI",(l_x+72.0),(F.clamp(l_py,(l_y+80.0),(l_y+700.0))-14.0),26.0,F.color(1.0,0.4,0.7,1.0),1);this.Tx(F.picks("GPS: Nalaziš se u Mađarskoj.","Do kluba: "+F.str(F.round(F.max((1069.0-this.Gm.S),0.0)))+" m",(this.Gm.Gps>0.0)),(l_x+230.0),(l_y+716.0),25.0,F.color(1.0,0.85,0.4,1.0),1);}
}
if((l_a===2)){{const _22=this.Gm.FeedS;for(let b_i2=0;b_i2<_22.length;b_i2++){const b_t2=_22[b_i2];if((b_i2<6)){l_q2=F.split(b_t2,"~",false);l_y2=((l_y+76.0)+(F.f(b_i2)*104.0));this.Bx((l_x+14.0),l_y2,432.0,96.0,F.color(0.12,0.1,0.22,1.0));this.Tx("@"+F.g(l_q2,0,""),(l_x+26.0),(l_y2+6.0),22.0,F.color(1.0,0.35,0.7,1.0),0);this.Tx(F.g(l_q2,1,""),(l_x+26.0),(l_y2+36.0),F.pick(21.0,15.5,(F.slen(F.g(l_q2,1,""))<38)),F.color(1.0,1.0,1.0,1.0),0);this.Tx("Lajkova: "+F.g(l_q2,2,""),(l_x+26.0),(l_y2+66.0),19.0,F.color(1.0,0.8,0.4,1.0),0);}
}}
}
if((l_a===3)){l_b=this.Gm.Batt;this.Bx((l_x+90.0),(l_y+260.0),280.0,130.0,F.color(1.0,1.0,1.0,1.0));this.Bx((l_x+370.0),(l_y+300.0),16.0,50.0,F.color(1.0,1.0,1.0,1.0));this.Bx((l_x+98.0),(l_y+268.0),264.0,114.0,F.color(0.03,0.02,0.08,1.0));this.Bx((l_x+104.0),(l_y+274.0),((252.0*l_b)/100.0),102.0,F.color(F.pick(1.0,0.2,(l_b<20.0)),F.pick(0.2,0.9,(l_b<20.0)),0.3,1.0));this.Tx(F.str(F.round(l_b))+"%",(l_x+230.0),(l_y+170.0),72.0,F.color(1.0,1.0,1.0,1.0),1);this.Lines("Punjenje: majstor Rade (Kula)^ili kafa kod babe.^Štednja baterije: ne postoji.",(l_x+230.0),(l_y+440.0),27.0,F.color(1.0,0.85,0.5,1.0),1);}
this.Tx("Ugled "+F.str(this.Gm.Rep)+"     Slava "+F.str(this.Gm.Pop),(l_x+230.0),(l_y+796.0),20.0,F.color(1.0,0.8,0.4,1.0),1);this.Tx("1 Poruke  2 Mapa  3 Feed  4 Baterija",(l_x+230.0),(l_y+770.0),20.0,F.color(1.0,1.0,1.0,0.85),1);}
Uvod(){let l_c=0,l_t=0,l_a=0,l_dr=0,l_z=0;l_c=(this.W*0.5);l_t=this.Gm.UvT;this.Trake((F.clamp(F.min((l_t*4.0),(((3.7-l_t))*3.0)),0.0,1.0)*0.9));if(((l_t<0.9)||(l_t>3.0))){return;}
l_a=F.clamp((((l_t-0.9))*8.0),0.0,1.0);l_dr=((10.0*F.max((1.5-((l_t-0.9))),0.0))*F.sin((l_t*55.0)));l_z=(120.0+(80.0*((1.0-l_a))));this.Bx(0.0,0.0,this.W,1080.0,F.color(1.0,0.0,0.0,(0.10+(0.06*F.sin((l_t*16.0))))));this.Tn(this.Gm.UvTx,(l_c+l_dr),742.0,l_z,F.color(1.0,0.85,0.2,l_a),1);if((l_t>1.4)){this.Tx(this.Gm.UvPod,l_c,908.0,36.0,F.color(1.0,1.0,1.0,1.0),1);}
}
KrijUvod(){let l_c=0,l_k=0,l_pu=0,l_w1=0,l_w2=0;l_c=(this.W*0.5);l_k=this.Gm.KrF;if((l_k<2)){this.Trake(0.9);this.Tx(F.picks("SAKRIJ SE!","ČUČNI!",(l_k===0)),l_c,24.0,64.0,F.color(1.0,0.85,0.25,1.0),1);return;}
l_pu=(0.5+(0.5*F.sin((this.Gm.Real*5.0))));this.Panel((l_c-430.0),590.0,860.0,270.0,0.9);this.Tx(F.picks("DRŽI","PRITISNI",this.Gm.P.DuckH),(l_c-110.0),642.0,F.pick(58.0,42.0,this.Gm.P.DuckH),F.color(1.0,1.0,1.0,1.0),1);l_w1=this.Taster("C",(l_c+30.0),(622.0-(6.0*l_pu)),100.0,true);this.Tx(F.picks("Dok držiš, čučiš iza sanduka i niko te ne vidi.","Dok čučiš iza sanduka, niko te ne vidi.",this.Gm.P.DuckH),l_c,764.0,30.0,F.color(1.0,0.9,0.6,1.0),1);this.Tx(F.picks("Pusti tek kad stigneš do kraja!","Ostani u čučnju do kraja! Ponovo C: ustaješ.",this.Gm.P.DuckH),l_c,806.0,26.0,F.color(1.0,1.0,1.0,0.75),1);}
Ustani(){let l_cw=0;l_cw=this.Taster("C",44.0,986.0,44.0,false);this.Tx("ustani",((44.0+l_cw)+14.0),993.0,28.0,F.color(1.0,1.0,1.0,0.8),0);}
Krij(p_c,p_v){let l_vd=false,l_iz=false,l_st=0,l_d=0,l_q=V0,l_z=0,l_tz="",l_zz=0,l_ww=0,l_kc=C0;l_vd=(this.Gm.MgSt===1);l_iz=(this.Gm.MgSt===2);this.Bx((p_c-300.0),204.0,600.0,16.0,F.color(0.02,0.01,0.05,0.85));this.Bx((p_c-298.0),206.0,(596.0*this.Gm.MgB),12.0,F.color(0.2,0.9,0.5,1.0));this.Tx("Do kraja: "+F.str(F.maxi(F.round((this.Gm.PotEnd-this.Gm.S)),0))+" m",p_c,226.0,28.0,F.color(1.0,1.0,1.0,1.0),1);this.Tx(this.Gm.Rod(this.Gm.MgTx),p_c,268.0,46.0,F.color(1.0,F.pick(0.25,1.0,l_vd),F.pick(0.2,0.8,l_vd),1.0),1);{const _23=this.Gm.Ch;for(let b_i=0;b_i<_23.length;b_i++){const b_m=_23[b_i];if((F.valid(b_m)&&(b_i<F.count(this.Gm.GSt)))){l_st=F.g(this.Gm.GSt,b_i,0);l_d=F.len2(F.vsub(b_m.K2_GetActorLocation(),this.Gm.P.K2_GetActorLocation()));l_q=this.Project(F.vadd(b_m.K2_GetActorLocation(),F.vec(0.0,0.0,215.0)),false);if(((l_q.z>0.0)&&(l_d<2200.0))){l_z=F.clamp((52000.0/F.max(l_d,300.0)),30.0,84.0);l_tz=F.picks("VIDI TE!",F.picks("NE GLEDA",F.picks("OKREĆE SE!","GLEDA",(l_st===3)),(l_st===1)),(l_st===2));l_zz=F.max((l_z*0.42),F.pick(34.0,27.0,(l_st===2)));l_ww=(this.Tw(l_tz,l_zz)+(l_zz*1.1));this.Kutija(((l_q.x/this.U_)-(l_ww*0.5)),((l_q.y/this.U_)-(l_zz*1.6)),l_ww,(l_zz*1.55),(l_zz*0.75),this.pickc(F.color(1.0,0.05,0.35,1.0),this.pickc(F.color(0.06,0.55,0.18,0.95),this.pickc(F.color(1.0,0.32,0.03,0.95),F.color(0.80,0.05,0.07,0.95),(l_st===3)),(l_st===1)),(l_st===2)));this.Tx(l_tz,(l_q.x/this.U_),((l_q.y/this.U_)-(l_zz*1.42)),l_zz,F.color(1.0,1.0,1.0,1.0),1);}
}
}}
l_kc=F.color(F.pick(0.95,F.pick(0.1,1.0,l_iz),l_vd),F.pick(0.1,F.pick(0.75,0.75,l_iz),l_vd),F.pick(0.1,F.pick(0.3,0.15,l_iz),l_vd),0.95);this.Bx((p_c-190.0),846.0,380.0,46.0,l_kc);this.Tx(F.picks("VIDE TE",F.picks(this.Gm.Rod("SAKRIVEN SI"),"NISI U ZAKLONU",l_iz),l_vd),p_c,852.0,32.0,F.color(0.02,0.02,0.03,1.0),1);this.Bx((p_c-250.0),900.0,500.0,30.0,F.color(0.02,0.01,0.05,0.85));this.Bx((p_c-246.0),904.0,(492.0*F.clamp(p_v,0.0,1.0)),22.0,F.color(1.0,(0.75*((1.0-p_v))),0.1,1.0));if(!this.Gm.P.Duck){this.Tasteri("C",(p_c-60.0),944.0,56.0);this.Tx("Čučni!",(p_c+110.0),952.0,34.0,F.color(1.0,0.9,0.4,1.0),0);}
}
Ikona(p_i,p_x,p_y,p_s,p_on,p_hov){let l_k=0;if(p_on){this.Kutija((p_x-5.0),(p_y-5.0),(p_s+10.0),(p_s+10.0),18.0,F.color(1.0,0.72,0.2,1.0));}else if(p_hov){this.Kutija((p_x-4.0),(p_y-4.0),(p_s+8.0),(p_s+8.0),17.0,F.color(1.0,1.0,1.0,0.5));}

l_k=F.pick(1.0,0.62,(p_on||p_hov));this.DrawTexture("/Game/UI/T_UI_LikIkone.T_UI_LikIkone",(p_x*this.U_),(p_y*this.U_),(p_s*this.U_),(p_s*this.U_),(F.f((p_i%6))*0.166016),(F.f(((p_i/6)|0))*0.166016),0.166016,0.166016,F.color(l_k,l_k,l_k,1.0),"BLEND_Translucent",1.0,false,0.0,UE.MakeVector2D(0.0,0.0));}
U3(p_x,p_y,p_w_,p_h){return ((((this.Mx>=p_x)&&(this.Mx<(p_x+p_w_)))&&(this.My>=p_y))&&(this.My<(p_y+p_h)));}
Kreator(){let l_x=0,l_mov=false,l_tx_=0,l_tb=[],l_tw_=0,l_ht=false,l_on=false,l_a=[],l_y=0,l_n0=0,l_i2=0,l_ic=0,l_n=0,l_cur=0,l_op="",l_foc=false,l_zab=false,l_y1=0,l_sz=0,l_xi=0,l_yi=0,l_h1=false,l_xp=0,l_wp=0,l_h3=false,l_xk=0,l_h2=false,l_q=V0,l_xb=0,l_hb_=false,l_sb=false;l_x=72.0;l_mov=((F.abs((this.Mx-this.Ox))+F.abs((this.My-this.Oy)))>1.0);this.Prelaz(0.0,0.0,1180.0,1080.0,F.color(0.012,0.006,0.035,0.97));this.Bx(0.0,0.0,this.W,1.0,F.color(0.0,0.0,0.0,0.0));this.Tn("MOJ LIK",l_x,44.0,62.0,F.color(1.0,1.0,1.0,1.0),0);l_tx_=l_x;l_tb=F.split("TELO,KOSA,ODEĆA,DODACI",",",true);{const _24=l_tb;for(let b_i=0;b_i<_24.length;b_i++){const b_t=_24[b_i];l_tw_=150.0;l_ht=this.U3(l_tx_,140.0,l_tw_,54.0);l_on=(this.Gm.LikT===b_i);this.Kutija(l_tx_,140.0,l_tw_,54.0,27.0,this.pickc(F.color(1.0,0.12,0.45,1.0),F.color(1.0,1.0,1.0,F.pick(0.2,0.08,l_ht)),l_on));this.Tn(b_t,(l_tx_+(l_tw_*0.5)),151.0,23.0,F.color(1.0,1.0,1.0,1.0),1);if((l_ht&&this.Click)){this.Click=false;this.Gm.LikIdi(b_i);}
l_tx_+=(l_tw_+12.0);}}
l_a=F.split(this.Gm.LikTab(this.Gm.LikT),";",true);l_y=226.0;l_n0=F.count(l_a);{const _25=l_a;for(let b_ri=0;b_ri<_25.length;b_ri++){const b_sr=_25[b_ri];l_i2=F.toint(b_sr);l_ic=this.Gm.LikIko(l_i2);l_n=this.Gm.LikMx(l_i2);l_cur=F.g(this.Gm.Lik,l_i2,0);l_op=this.Gm.LikOpis(l_i2);l_foc=(this.Gm.Btn===b_ri);l_zab=((l_i2===5)&&(F.g(this.Gm.Lik,0,0)===1));l_y1=l_y;if(!l_zab){this.Tx(this.Gm.LikIme(l_i2),l_x,l_y,24.0,F.color(1.0,F.pick(0.75,1.0,l_foc),F.pick(0.25,1.0,l_foc),F.pick(1.0,0.6,l_foc)),0);this.Tx(l_op,((l_x+this.Tw(this.Gm.LikIme(l_i2),24.0))+16.0),l_y,24.0,F.color(1.0,1.0,1.0,1.0),0);l_y+=38.0;if((l_ic>=0)){l_sz=98.0;for(let b_j=0,_26=l_n;b_j<_26;b_j++){l_xi=(l_x+(F.f((b_j%6))*((l_sz+12.0))));l_yi=(l_y+(F.f(((b_j/6)|0))*((l_sz+12.0))));l_h1=this.U3(l_xi,l_yi,l_sz,l_sz);if((l_h1&&this.Click)){this.Gm.Btn=b_ri;this.Gm.LikMenjaj(l_i2,(b_j-l_cur));}
this.Ikona((l_ic+b_j),l_xi,l_yi,l_sz,(b_j===l_cur),l_h1);}
l_y+=((F.f(((((l_n+5))/6)|0))*((l_sz+12.0)))+12.0);}else if((l_i2===8)){l_xp=l_x;{const _27=F.split("Bez,Pruge,Pola-pola,Maskirna,Kockice",",",true);for(let b_j3=0;b_j3<_27.length;b_j3++){const b_pn=_27[b_j3];l_wp=(this.Tw(b_pn,22.0)+34.0);l_h3=this.U3(l_xp,l_y,l_wp,42.0);this.Kutija(l_xp,l_y,l_wp,42.0,21.0,this.pickc(F.color(1.0,0.72,0.2,1.0),F.color(1.0,1.0,1.0,F.pick(0.25,0.1,l_h3)),(b_j3===l_cur)));if((b_j3===l_cur)){this.DrawText(b_pn,F.color(0.06,0.02,0.08,1.0),(((l_xp+17.0))*this.U_),(((l_y+9.0))*this.U_),"/Game/UI/F_Tekst.F_Tekst",((23.3*this.U_)/F.max(this.Hb,1.0)));}else {this.Tx(b_pn,(l_xp+17.0),(l_y+9.0),22.0,F.color(1.0,1.0,1.0,1.0),0);}
if((l_h3&&this.Click)){this.Gm.Btn=b_ri;this.Gm.LikMenjaj(l_i2,(b_j3-l_cur));}
l_xp+=(l_wp+10.0);}}
l_y+=58.0;}else {for(let b_j2=0,_28=l_n;b_j2<_28;b_j2++){l_xk=((l_x+24.0)+(F.f(b_j2)*62.0));l_h2=this.U3((l_xk-29.0),(l_y-2.0),58.0,54.0);l_q=this.Gm.Boja(l_i2,b_j2);if((b_j2===l_cur)){this.Prsten(l_xk,(l_y+24.0),31.0,F.color(1.0,0.72,0.2,1.0));}else if(l_h2){this.Prsten(l_xk,(l_y+24.0),29.0,F.color(1.0,1.0,1.0,0.6));}

this.Krug(l_xk,(l_y+24.0),22.0,F.color(l_q.x,l_q.y,l_q.z,1.0));if((l_h2&&this.Click)){this.Gm.Btn=b_ri;this.Gm.LikMenjaj(l_i2,(b_j2-l_cur));}
}
l_y+=66.0;}

if((l_mov&&this.U3((l_x-10.0),l_y1,680.0,(l_y-l_y1)))){this.Gm.Btn=b_ri;}
}
}}
for(let b_b=0,_29=2;b_b<_29;b_b++){l_xb=(l_x+(F.f(b_b)*330.0));l_hb_=this.U3(l_xb,944.0,314.0,72.0);if((l_hb_&&l_mov)){this.Gm.Btn=(l_n0+b_b);}
l_sb=(this.Gm.Btn===(l_n0+b_b));if(l_sb){this.Kutija((l_xb-5.0),939.0,324.0,82.0,41.0,F.color(1.0,1.0,1.0,0.9));}
this.Kutija(l_xb,944.0,314.0,72.0,36.0,this.pickc(F.color(0.16,0.12,0.30,1.0),F.color(1.0,0.12,0.45,1.0),(b_b===0)));this.Tn(F.picks("NASUMIČNO",F.picks("KREĆEMO!","GOTOVO",this.Gm.LikNov),(b_b===0)),(l_xb+157.0),962.0,29.0,F.color(1.0,1.0,1.0,1.0),1);if((l_hb_&&this.Click)){this.Click=false;this.Gm.LikDugme(b_b);}
}
this.Tx("Okreći lika mišem",(this.W-60.0),1020.0,22.0,F.color(1.0,1.0,1.0,0.6),2);if((this.Click&&(this.Mx>760.0))){this.Dr=true;}
if(this.Dr){if(this.Gm.Pc.IsInputKeyDown("LeftMouseButton")){this.Gm.LikR=(this.Gm.LikR-(((this.Mx-this.Ox))*0.45));}else {this.Dr=false;}
}
this.Ox=this.Mx;this.Oy=this.My;}
Sneg(p_n,p_a){let l_t=0,l_g_=0,l_u=0,l_v=0,l_r=0;l_t=this.Gm.Real;for(let b_i=0,_30=p_n;b_i<_30;b_i++){l_g_=F.f(b_i);l_u=(((l_g_*0.7548)+(0.02*F.sin(((l_t*0.7)+(l_g_*1.3)))))+((l_t*0.006)*F.f((b_i%3))));l_v=((l_t*((0.035+(0.012*F.f((b_i%5))))))+(l_g_*0.618));l_r=(5.0+(F.f((b_i%7))*2.2));this.Ob((((((l_u-F.floor(l_u)))*this.W)*this.U_)-(l_r*this.U_)),(((((((l_v-F.floor(l_v)))*1140.0)-30.0)-l_r))*this.U_),((l_r*2.0)*this.U_),((l_r*2.0)*this.U_),0.5,0.25,0.25,0.25,F.color(1.0,1.0,1.0,(p_a*((0.35+(0.09*F.f((b_i%7))))))));}
}
Logo(p_x,p_y,p_w_){let l_t=0,l_h=0,l_fl=0,l_q=0,l_v=0;l_t=this.Gm.Real;l_h=(p_w_*0.375);l_fl=(0.92+(0.08*F.sin((l_t*2.3))));l_q=((l_t*0.21)-F.floor((l_t*0.21)));if(((((l_q>0.46)&&(l_q<0.475)))||(((l_q>0.49)&&(l_q<0.50))))){l_fl=0.35;}
l_v=(0.45+(0.55*l_fl));this.DrawTexture("/Game/UI/T_UI_LogoSjaj.T_UI_LogoSjaj",(p_x*this.U_),(p_y*this.U_),(p_w_*this.U_),(l_h*this.U_),0.0,0.0,1.0,1.0,F.color(l_fl,l_fl,l_fl,1.0),"BLEND_Additive",1.0,false,0.0,UE.MakeVector2D(0.0,0.0));this.DrawTexture("/Game/UI/T_UI_Logo.T_UI_Logo",(p_x*this.U_),(p_y*this.U_),(p_w_*this.U_),(l_h*this.U_),0.0,0.0,1.0,1.0,F.color(l_v,l_v,l_v,1.0),"BLEND_Translucent",1.0,false,0.0,UE.MakeVector2D(0.0,0.0));}
Stavka(p_l,p_v,p_x,p_y){this.Tx(p_l,p_x,p_y,28.0,F.color(1.0,1.0,1.0,0.65),0);this.Tx(p_v,(p_x+620.0),p_y,28.0,F.color(1.0,1.0,1.0,1.0),2);this.DrawRect(F.color(1.0,1.0,1.0,0.1),(p_x*this.U_),(((p_y+40.0))*this.U_),(620.0*this.U_),F.max(this.U_,1.0));}
Menu(){let l_m=0,l_x=0,l_y=0,l_h=0,l_gm_=null,l_yk=0,l_kv=[],l_kx=0,l_ti="",l_bo=0,l_cil=0,l_by=0,l_hov=false,l_s=false,l_sz=0,l_va=0;l_m=this.Gm.Mode;if((l_m===6)){this.Kreator();this.Sneg(34,0.8);return;}
l_x=96.0;l_y=440.0;l_h=78.0;l_gm_=this.Gm;if(!this.Gm.Lob){this.Bx(0.0,0.0,this.W,1080.0,F.color(0.01,0.005,0.03,0.5));}
this.Sneg(70,1.0);this.Prelaz(0.0,0.0,F.pick(1300.0,1080.0,(l_m===5)),1080.0,F.color(0.012,0.006,0.035,0.96));if((l_m===0)){this.Logo(58.0,64.0,720.0);this.Tn("SRPSKA NOVA GODINA NA KEJU",(l_x+2.0),336.0,27.0,F.color(1.0,0.78,0.3,1.0),0);l_y=442.0;if((this.Gm.Sv.BestT>1.0)){this.Tx("Najbolje vreme  "+this.Gm.Vr(this.Gm.Sv.BestT)+"      Titule  "+F.str(F.count(this.Gm.Sv.Titles))+" / 10",l_x,1000.0,23.0,F.color(1.0,1.0,1.0,0.6),0);}
}
if((l_m===2)){this.Tn("PAUZA",l_x,250.0,96.0,F.color(1.0,1.0,1.0,1.0),0);}
if((l_m===3)){this.Tn("PODEŠAVANJA",l_x,220.0,74.0,F.color(1.0,1.0,1.0,1.0),0);l_y=370.0;l_h=84.0;}
if((l_m===4)){this.Tn("KONTROLE",l_x,84.0,74.0,F.color(1.0,1.0,1.0,1.0),0);l_yk=220.0;{const _31=F.split("W A S D=hodanje|SHIFT=trčanje|SPACE=skok|C=čučni"+F.picks(" (drži)",", pa opet C da ustaneš",this.Gm.P.DuckH)+"|MIŠ=gledanje|E=pričaj, uzmi, potvrdi|F=ukradi, pa beži|KLIK=pije, slika|TAB=telefon|ESC=pauza","|",true);for(let _31i=0;_31i<_31.length;_31i++){const b_red=_31[_31i];l_kv=F.split(b_red,"=",true);l_kx=this.Taster(F.g(l_kv,0,""),l_x,l_yk,48.0,false);this.Tx(F.g(l_kv,1,""),(l_x+230.0),(l_yk+9.0),29.0,F.color(1.0,1.0,1.0,1.0),0);l_yk+=66.0;}}
l_y=916.0;}
if((l_m===5)){this.Tx("TVOJA TITULA",l_x,70.0,26.0,F.color(1.0,0.75,0.3,1.0),0);l_ti=this.Gm.Title;this.Tn(l_ti,l_x,108.0,F.min(66.0,(1280.0/F.f(F.maxi(F.slen(l_ti),1)))),F.color(1.0,1.0,1.0,1.0),0);l_y=846.0;this.Tn(this.Gm.Vr(this.Gm.Sec),l_x,206.0,84.0,this.pickc(F.color(1.0,0.3,0.35,1.0),F.color(1.0,0.78,0.25,1.0),this.Gm.Kasno),0);this.Tx(this.Gm.Med+F.picks("   NOVI REKORD!","",this.Gm.NovR),(l_x+330.0),236.0,34.0,F.color(1.0,1.0,1.0,1.0),0);this.Tx("Zlato do 9:00    Srebro do 12:00    Bronza do 15:00",l_x,316.0,22.0,F.color(1.0,1.0,1.0,0.6),0);this.Stavka(this.Gm.Rod("Upoznao si ljudi"),F.str(this.Gm.Met),l_x,372.0);this.Stavka(this.Gm.Rod("Potrošio si"),F.str(this.Gm.Spent)+" RSD",l_x,422.0);this.Stavka("Ostalo ti je",F.str(this.Gm.Money)+" RSD",l_x,472.0);this.Stavka(this.Gm.Rod("Pao si"),F.str(this.Gm.Falls)+" puta",l_x,522.0);this.Stavka(this.Gm.Rod("Popio si piva"),F.str(this.Gm.P.Beers),l_x,572.0);this.Stavka("U tuđem snimku",F.str(this.Gm.Clips)+" puta",l_x,622.0);this.Stavka("Telefon se ugasio",F.str(this.Gm.Dead)+" puta",l_x,672.0);this.Stavka("Na pogrešnu stranu",F.str(F.round(this.Gm.Wrong))+" m",l_x,722.0);this.Stavka("Ugled i slava",F.str(this.Gm.Rep)+" / "+F.str(this.Gm.Pop),l_x,772.0);}
l_bo=this.Gm.Btn;l_cil=(l_y+(F.f(l_bo)*l_h));if((F.abs((this.Ty-l_cil))>700.0)){this.Ty=l_cil;}
this.Ty=F.lerp(this.Ty,l_cil,0.28);this.Kutija((l_x-34.0),(this.Ty+7.0),8.0,(l_h-28.0),4.0,F.color(1.0,0.12,0.45,1.0));this.Prelaz((l_x-26.0),this.Ty,620.0,(l_h-14.0),F.color(1.0,0.12,0.45,0.55));{const _32=this.Gm.BtnL;for(let b_i=0;b_i<_32.length;b_i++){const b_b=_32[b_i];l_by=(l_y+(F.f(b_i)*l_h));l_hov=this.U3((l_x-30.0),(l_by-4.0),660.0,(l_h-2.0));if((l_hov&&((this.Click||((F.abs((this.Mx-this.Ox))+F.abs((this.My-this.Oy)))>1.0))))){this.Gm.Btn=b_i;}
l_s=(l_bo===b_i);l_sz=F.pick(F.pick(34.0,44.0,(l_m===3)),33.0,((l_m!==3)||(b_i<6)));this.Tn(b_b,(l_x+F.pick(10.0,0.0,l_s)),((l_by+(((l_h-14.0))*0.5))-(l_sz*0.62)),l_sz,F.color(1.0,1.0,1.0,F.pick(1.0,0.72,l_s)),0);if(((l_m===3)&&(b_i<4))){l_va=F.pick(this.Gm.VolM,F.pick(this.Gm.VolV,F.pick(this.Gm.VolS,(this.Gm.Sens*0.5),(b_i===2)),(b_i===1)),(b_i===0));this.Kutija((l_x+430.0),(l_by+26.0),250.0,12.0,6.0,F.color(1.0,1.0,1.0,0.2));this.Kutija((l_x+430.0),(l_by+26.0),F.max((250.0*F.clamp(l_va,0.0,1.0)),12.0),12.0,6.0,F.color(1.0,0.72,0.2,1.0));this.Krug(((l_x+430.0)+(250.0*F.clamp(l_va,0.0,1.0))),(l_by+32.0),14.0,F.color(1.0,1.0,1.0,1.0));if((this.Click&&this.U3((l_x+410.0),l_by,300.0,(l_h-10.0)))){this.Click=false;this.Gm.Postavi(b_i,F.clamp(((((this.Mx-l_x)-430.0))/250.0),0.0,1.0));this.Ox=this.Mx;this.Oy=this.My;continue;}
}
if(((l_m===3)&&(b_i===4))){this.Tx(F.picks("NISKA",F.picks("SREDNJA","VISOKA",(this.Gm.Kval===1)),(this.Gm.Kval===0)),(l_x+430.0),(l_by+16.0),30.0,F.color(1.0,0.72,0.2,1.0),0);}
if(((l_m===3)&&(b_i===5))){this.Tx(F.picks("DRŽI TASTER","PRITISNI JEDNOM",this.Gm.P.DuckH),(l_x+430.0),(l_by+16.0),30.0,F.color(1.0,0.72,0.2,1.0),0);}
if((l_hov&&this.Click)){this.Click=false;this.Ox=this.Mx;this.Oy=this.My;this.Gm.Press(b_i);}
}}
this.Ox=this.Mx;this.Oy=this.My;}
ReceiveDrawHUD(p_SizeX,p_SizeY){this.U_=(F.f(p_SizeY)/1080.0);let [b_q1,b_q2]=this.GetTextSize("E","/Game/UI/F_Tekst.F_Tekst",1.0);this.Hb=b_q2;this.W=(F.f(p_SizeX)/this.U_);let [b_pl,b_ok]=UE.cast("P",this.GetOwningPawn());if(!b_ok){return;}
this.Gm=b_pl.G;if(!F.valid(this.Gm)){return;}
let [b_mx,b_my,b_mo]=this.Gm.Pc.GetMousePosition();this.Mx=(b_mx/this.U_);this.My=(b_my/this.U_);this.Click=this.Gm.Pc.WasInputKeyJustPressed("LeftMouseButton");if((this.Gm.RainT>0.0)){for(let b_i=0,_33=90;b_i<_33;b_i++){this.var_rain(b_i);}
}
if((this.Gm.DarkT>0.0)){this.Bx(0.0,0.0,this.W,1080.0,F.color(0.0,0.0,0.01,F.pick(0.9,0.55,((this.Gm.DarkT<6.8)||(this.Gm.DarkT>6.9)))));}
if((this.Gm.FameT>0.0)){this.Fame();}
if(((this.Gm.Mode===1)&&(this.Gm.Fin===0))){if((this.Gm.FilmT>=0.0)){this.Filmski();if((this.Gm.Flash>0.0)){this.Bx(0.0,0.0,this.W,1080.0,F.color(1.0,1.0,1.0,(F.min(this.Gm.Flash,1.0)*0.8)));}
return;}
if(((this.Gm.SanT>=0.0)&&(this.Gm.SanT<90.0))){this.Trake((F.clamp((this.Gm.SanT*3.0),0.0,1.0)*0.85));if((F.slen(this.Gm.SanS)>0)){this.Tx(this.Gm.SanN,(this.W*0.5),846.0,28.0,F.color(1.0,0.35,0.6,1.0),1);this.Tx(this.Gm.SanS,(this.W*0.5),884.0,40.0,F.color(1.0,1.0,1.0,1.0),1);}
this.Tx("E  preskoči",(this.W-60.0),1020.0,24.0,F.color(1.0,1.0,1.0,0.55),2);return;}
if((this.Gm.TroT>=0.0)){this.Trot();return;}
if((this.Gm.UvT>=0.0)){this.Uvod();return;}
if((this.Gm.KrF<3)){this.KrijUvod();return;}
this.World();if((this.Gm.AttT<=0.0)){this.Stats();this.Meta();this.Pocetak();}
this.Paznja();if((F.slen(this.Gm.Mg)>0)){this.Game_();}
if(((b_pl.DuckOn&&b_pl.Duck)&&(this.Gm.Dlg<0))){this.Ustani();}
if((this.Gm.Dlg>=0)){this.Dialog();}else {this.Hints(b_pl);}
if((this.Gm.PhOn&&(this.Gm.Dlg<0))){this.Phone_();}
if(((this.Gm.Call>=0)&&(this.Gm.CallT>0.0))){this.Call_();}
if((((((((this.Gm.BanT>0.0)&&(this.Gm.AttT<=0.0))&&(F.slen(this.Gm.Mg)===0))&&this.Gm.MgRdy)&&(this.Gm.Dlg<0))&&(this.Gm.StampT<=0.0))&&(this.Gm.CardOn===0))){this.Banner();}
if(((this.Gm.CardOn>0)||(((this.Gm.StampT>0.0)&&(this.Gm.Dlg<0))))){this.Karta();}
}else if((this.Gm.Mode!==1)){this.Menu();}else if((this.Gm.Fin===2)){this.Zavrsnica();}else if((this.Gm.Fin===3)){this.Bx(0.0,0.0,this.W,1080.0,F.color(0.0,0.0,0.0,1.0));}



if((this.Gm.Flash>0.0)){this.Bx(0.0,0.0,this.W,1080.0,F.color(1.0,1.0,1.0,F.min(this.Gm.Flash,1.0)));}
if(((this.Gm.Fade>0.0)&&(this.Gm.Mode!==5))){this.Bx(0.0,0.0,this.W,1080.0,F.color(0.0,0.0,0.0,F.min(this.Gm.Fade,1.0)));this.Tx(this.Gm.FadeTxt,(this.W*0.5),500.0,48.0,F.color(1.0,1.0,1.0,1.0),1);}
}
var_rain(p_i){let l_t=0,l_x=0,l_y=0;l_t=((this.Gm.Real*1.9)+(F.f(p_i)*0.618));l_x=((((F.f(p_i)*0.7548)-F.floor((F.f(p_i)*0.7548))))*this.W);l_y=((((l_t-F.floor(l_t)))*1180.0)-60.0);this.DrawLine((l_x*this.U_),(l_y*this.U_),(((l_x-9.0))*this.U_),(((l_y+62.0))*this.U_),F.color(0.7,0.8,1.0,0.32),(1.6*this.U_));}
Fame(){let l_t=0,l_p=0,l_x=0,l_fx_=0,l_fy=0;l_t=this.Gm.Real;for(let b_i=0,_34=9;b_i<_34;b_i++){l_p=((l_t*1.7)+(F.f(b_i)*0.37));if(((l_p-F.floor(l_p))<0.08)){l_x=(((F.f(b_i)*0.61)+(F.floor(l_p)*0.37)));l_fx_=(((l_x-F.floor(l_x)))*this.W);l_fy=(330.0+(F.f(b_i)*38.0));this.Bx((l_fx_-70.0),(l_fy-1.5),140.0,3.0,F.color(1.0,1.0,1.0,0.7));this.Bx((l_fx_-1.5),(l_fy-70.0),3.0,140.0,F.color(1.0,1.0,1.0,0.7));this.Bx((l_fx_-9.0),(l_fy-9.0),18.0,18.0,F.color(1.0,1.0,1.0,0.95));}
}
this.Tx("UŽIVO   "+F.str(F.round((1200.0+(l_t*37.0))))+" gledalaca",(this.W*0.5),1036.0,28.0,F.color(1.0,0.2,0.3,1.0),1);}
Hints(p_pl){let l_c=0;l_c=(this.W*0.5);if((F.slen(this.Gm.Mg)>0)){return;}
if((p_pl.MsgT>0.0)){this.Tx(p_pl.Msg,l_c,760.0,36.0,F.color(1.0,0.95,0.85,1.0),1);}
if((p_pl.NearSeller&&(p_pl.Sips<=0))){this.Prompt("E","Uzmi pivo (150 RSD)");if(this.Gm.CanSteal()){this.Tx("F  -  ukradi pivo i beži",l_c,918.0,28.0,F.color(1.0,0.4,0.35,1.0),1);}
}else if((p_pl.Sips>0)){this.Prompt("KLIK","Gutljaj piva");}else if((F.valid(this.Gm.Near)&&(this.Gm.Call<0))){this.Prompt("E","Pričaj: "+this.Gm.Near.Nm);}


}
Prompt(p_k,p_t){let l_c=0,l_w1=0,l_kw=0,l_tot=0,l_q=0;l_c=(this.W*0.5);l_w1=this.Tw(p_t,30.0);l_kw=F.max((this.Tw(p_k,32.0)+32.0),52.0);l_tot=((l_kw+l_w1)+46.0);this.Kutija((l_c-(l_tot*0.5)),846.0,l_tot,64.0,32.0,F.color(0.016,0.010,0.045,0.82));l_q=this.Taster(p_k,((l_c-(l_tot*0.5))+8.0),851.0,50.0,true);this.Tx(p_t,(((l_c-(l_tot*0.5))+22.0)+l_q),861.0,30.0,F.color(1.0,1.0,1.0,1.0),0);}
Call_(){let l_c=0;l_c=((this.W*0.5)+(F.sin((this.Gm.Real*40.0))*3.0));this.Panel((l_c-290.0),690.0,580.0,124.0,0.92);this.Krug((l_c-226.0),752.0,40.0,F.color(0.12,0.72,0.28,1.0));this.Tn(F.sub(F.g(this.Gm.NS,this.Gm.Call,""),0,1),(l_c-226.0),729.0,36.0,F.color(1.0,1.0,1.0,1.0),1);this.Tx(F.g(this.Gm.NS,this.Gm.Call,"")+" zove",(l_c-168.0),712.0,36.0,F.color(1.0,1.0,1.0,1.0),0);this.Tx("E   javi se",(l_c-168.0),762.0,26.0,F.color(0.5,1.0,0.6,1.0),0);}
Banner(){let l_b=0,l_a=0,l_c=0,l_t="";l_b=this.Gm.BanT;l_a=F.clamp(F.min(l_b,((((5.0-l_b))*2.0)+0.3)),0.0,1.0);l_c=(this.W*0.5);l_t=this.Up(this.Gm.Ban);let [b_cr,b_cg,b_cb,b_ca]=UE.BreakColor(this.ZC(this.Gm.Zone));this.Sjaj((l_c-640.0),140.0,1280.0,290.0,F.color(0.0,0.0,0.03,(0.75*l_a)));this.Tn(l_t,l_c,206.0,F.min(92.0,(1500.0/F.f(F.maxi(F.slen(l_t),1)))),F.color(b_cr,b_cg,b_cb,l_a),1);this.Tx(this.Gm.BanSub,l_c,322.0,29.0,F.color(1.0,1.0,1.0,l_a),1);}
}
