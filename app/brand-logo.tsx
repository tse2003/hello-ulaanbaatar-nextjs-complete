'use client';

import {useEffect, useState} from 'react';

type Props = {src:string; fallbackSrc:string};

// Trim transparent or white margins in a black logo at display time.
// The original image file remains untouched.
export function BrandLogo({src,fallbackSrc}:Props){
 const [imageSrc,setImageSrc]=useState(src);
 useEffect(()=>{setImageSrc(src)},[src]);

 function trim(image:HTMLImageElement){
  if(imageSrc!==src || !image.naturalWidth || !image.naturalHeight)return;
  try{
   const canvas=document.createElement('canvas');
   const scale=Math.min(1,1200/Math.max(image.naturalWidth,image.naturalHeight));
   canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
   canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
   const ctx=canvas.getContext('2d',{willReadFrequently:true});
   if(!ctx)return;
   ctx.drawImage(image,0,0,canvas.width,canvas.height);
   const {data}=ctx.getImageData(0,0,canvas.width,canvas.height);
   let left=canvas.width,top=canvas.height,right=-1,bottom=-1;
   for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){
    const i=(y*canvas.width+x)*4;
    if(data[i+3]<40 || (data[i]>245&&data[i+1]>245&&data[i+2]>245))continue;
    left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
   }
   if(right<left || bottom<top)return;
   const pad=Math.max(2,Math.round(Math.max(right-left,bottom-top)*0.04));
   left=Math.max(0,left-pad);top=Math.max(0,top-pad);
   right=Math.min(canvas.width-1,right+pad);bottom=Math.min(canvas.height-1,bottom+pad);
   const width=right-left+1,height=bottom-top+1;
   if(width>=canvas.width*.94&&height>=canvas.height*.94)return;
   const crop=document.createElement('canvas');
   crop.width=width;crop.height=height;
   const cropCtx=crop.getContext('2d');
   if(!cropCtx)return;
   cropCtx.drawImage(canvas,left,top,width,height,0,0,width,height);
   setImageSrc(crop.toDataURL('image/png'));
  }catch{
   // If a browser blocks canvas access, keep the original logo.
  }
 }

 return <span className="brand-logo"><img
  src={imageSrc}
  alt="UBS телевиз"
  width={104}
  height={48}
  onLoad={event=>trim(event.currentTarget)}
  onError={()=>{if(imageSrc!==fallbackSrc)setImageSrc(fallbackSrc)}}
 /></span>;
}
