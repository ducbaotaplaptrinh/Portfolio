"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
export function PortfolioImage({src,alt="",href,className="project-tile-image",width=960,height=600}:{src:string;alt?:string;href?:string;className?:string;width?:number;height?:number}) {
 const [failed,setFailed]=useState(false);
 if(failed)return null;
 const image=<Image src={src} alt={alt} width={width} height={height} unoptimized onError={()=>setFailed(true)} className="w-full h-full object-cover object-top"/>;
 return href?<Link href={href} tabIndex={-1} aria-hidden="true" className={className}>{image}</Link>:<div className={className}>{image}</div>;
}
