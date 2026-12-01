import {useEffect, useState, type CSSProperties} from "react";
import {AbsoluteFill, Img, continueRender, delayRender, cancelRender, interpolate, Easing, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import welcome from "./gold-art/welcome.webp";
import cloth from "./gold-art/garnet.webp";
import velvet from "./gold-art/velvet-approved-v5.png";
import ovo from "./gold-art/ovo.woff2";
import imperial from "./gold-art/imperial-script.woff";
import {invitation, stationery} from "../../../src/config/invitation";

const W = 390;
const H = 693.333333;
const clamp = {extrapolateLeft:"clamp", extrapolateRight:"clamp"} as const;
const smooth = Easing.bezier(.42, 0, .24, 1);
const sheet: CSSProperties = {position:"absolute", left:0, top:0, width:W, height:H};
// Coordinates follow the printed rose silhouette in the approved artwork.
const roseShape = "polygon(73% 85.2%,81% 84.8%,84% 85.8%,89% 86.3%,92.6% 88.2%,95% 90%,94.5% 92.2%,91% 94%,86% 95%,81% 95%,76% 93.8%,72.7% 91.7%,72% 88.8%)";

export function FollowTheGold({firstFrameStudy = false, velvetOpening = false}: {firstFrameStudy?: boolean; velvetOpening?: boolean}) {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const t = frame / fps;
  const [ticket] = useState(() => delayRender("Loading Nikah lettering"));
  useEffect(() => {
    Promise.all([
      new FontFace("Gold Ovo", `url("${ovo}")`).load(),
      new FontFace("Gold Imperial", `url("${imperial}")`).load(),
      new FontFace("Gold Amiri", `url("${staticFile("assets/fonts/Amiri-Regular.ttf")}")`).load(),
    ]).then(fonts => { fonts.forEach(font => document.fonts.add(font)); continueRender(ticket); }).catch(cancelRender);
  }, [ticket]);

  const glide = interpolate(t, [.35, 1.9], [0, 1], {...clamp, easing:smooth});
  const rise = interpolate(t, [1.9, 3.62], [0, 1], {...clamp, easing:smooth});
  const targetX = velvetOpening
    ? (195 - 220 * glide) * (1-rise) - 195 * rise
    : ((firstFrameStudy ? 459 : 455) - 120 * glide) * (1-rise) + 195 * rise;
  const targetY = velvetOpening
    ? (H/2 + 265 * glide) * (1-rise) + H/2 * rise
    : ((firstFrameStudy ? 506.5 : 503) + 123 * glide) * (1-rise) + H/2 * rise;
  const zoom = Math.exp(Math.log(velvetOpening ? 1 + .65*glide : 2.55 + .3*glide) * (1-rise));
  const tilt = (velvetOpening ? 30 * glide : 44) * (1-rise);
  const roll = (velvetOpening ? -4 * glide : -7) * (1-rise);
  const reveal = interpolate(t, [3.42, 4.02], [0,1], {...clamp, easing:Easing.out(Easing.cubic)});
  const foil = interpolate(t,[.55,1.9,2.5],[0,1,0],clamp);
  const scene:CSSProperties = {position:"absolute", left:W/2, top:H/2, width:0, height:0,
    transformStyle:"preserve-3d", transform:`perspective(1100px) rotateX(${tilt}deg) rotateZ(${roll}deg) scale(${zoom}) translate3d(${-targetX}px,${-targetY}px,0)`};
  return <AbsoluteFill style={{background:"#4e101e"}}>
    <div style={{position:"absolute",left:0,top:0,width:W,height:H,zoom:width/W}}>
      <div style={scene}>
        <div style={{position:"absolute",left:-1700,top:-1700,width:3800,height:4200,backgroundColor:"#380a12",backgroundImage:velvetOpening ? undefined : `url("${cloth}")`,backgroundSize:"650px 1300px",transform:"translateZ(-3px)"}} />
        {velvetOpening && Array.from({length:36}, (_, index) => <div key={index} style={{
          position:"absolute",left:-780+(index%4)*390,top:-300+Math.floor(index/4)*180,width:390,height:200,
          backgroundImage:`url("${velvet}")`,backgroundSize:"390px 693.333px",
          maskImage:"linear-gradient(transparent,black 12%,black 88%,transparent)",transform:"translateZ(-2px)",
        }} />)}
        {velvetOpening && <Img src={velvet} style={{...sheet,transform:"translateZ(0px)",maskImage:glide > 0 ? "linear-gradient(transparent,black 5%,black 95%,transparent)" : undefined}} />}
        <div style={{position:"absolute",left:velvetOpening ? -W : 0,top:0,transformStyle:"preserve-3d"}}>
        <div style={{...sheet, background:"#d4b58a", transform:"translateZ(-1.5px)",boxShadow:"2px 5px 8px #17020b80"}} />
        <Img src={welcome} style={{...sheet,transform:"translateZ(0px)"}} />
        {/* The same pixels form a shallow raised petal layer over the paper. */}
        <Img src={welcome} style={{...sheet,clipPath:roseShape,transform:`translateZ(${2.3*(1-rise)}px)`,filter:`drop-shadow(0 1px 1px #340c2540)`}} />
        <div style={{position:"absolute",left:370.5,top:348,width:1.2,height:307,background:`linear-gradient(180deg,transparent ${Math.max(0,glide*90-8)}%,#fff2c0 ${glide*90+2}%,transparent ${glide*90+12}%)`,opacity:foil*.8,transform:"translateZ(.5px)"}} />
        {!velvetOpening && <div style={{position:"absolute",left:404,top:448,width:110,height:117,transform:`translateZ(5px) scale(${firstFrameStudy ? .55 : 1})`,transformOrigin:"50% 50%"}}>
          <div style={{position:"absolute",inset:0,overflow:"hidden"}}>
            <Img src={staticFile("assets/images/wax-seal-ah-v2.png")} style={{position:"absolute",width:110*1261/1132,height:117*1247/1205,left:-110*65/1132,top:-117*26/1205,maxWidth:"none"}} />
          </div>
        </div>}
        <div style={{...sheet, transform:"translateZ(.1px)", opacity:reveal,color:"#511426",fontFamily:"Gold Ovo",textAlign:"center"}}>
          <div style={{position:"absolute",top:112,left:24,right:24}}>
            <div lang="ar" dir="rtl" style={{fontFamily:"Gold Amiri",fontSize:32,lineHeight:1.85}}>{stationery.bismillah}</div>
            <p style={{fontSize:11.5,lineHeight:1.5,margin:"0 auto",color:"#573d35"}}>In the name of Allah, the Most Compassionate,<br/>the Most Merciful.</p>
          </div>
          <div style={{position:"absolute",top:226,left:26,right:26,fontSize:16,lineHeight:1.5}}>Together with our families,<br/>we invite you to the Nikah of</div>
          <div style={{position:"absolute",top:289,left:20,right:20}}>
            <div style={{fontFamily:"Gold Imperial",fontSize:58,lineHeight:1.08,whiteSpace:"nowrap"}}>{invitation.couple.first}</div>
            <div style={{fontSize:13,lineHeight:1.5}}>{invitation.qualifications.first}</div>
            <div style={{fontFamily:"Gold Imperial",fontSize:29,lineHeight:1.3,color:"#987140",margin:"5px auto"}}>— &amp; —</div>
            <div style={{fontFamily:"Gold Imperial",fontSize:58,lineHeight:1.08}}>{invitation.couple.second}</div>
            <div style={{fontSize:13,lineHeight:1.5}}>{invitation.qualifications.second}</div>
          </div>
          <div style={{position:"absolute",top:521,left:24,right:24,fontSize:14,color:"#78592e"}}>{invitation.hometown}</div>
          <div style={{position:"absolute",top:600,left:24,right:24,fontSize:12}}>Scroll to our date<div style={{fontSize:20}}>↓</div></div>
        </div>
      </div>
      </div>
      <div style={{position:"absolute",inset:0,pointerEvents:"none",background:"radial-gradient(ellipse at 50% 47%,transparent 40%,#17010b55 130%)",opacity:velvetOpening ? 0 : 1-rise}} />
    </div>
  </AbsoluteFill>;
}
