'use client';
import {useState} from 'react';
import Image from 'next/image';
const slides=[2,1,3,4,5,6,7,8,9,10];
export function HomeSlideshow({label}:{label:string}) {
 const [active,setActive]=useState(0);
 return <section className="home-slideshow" aria-label={label}><div className="slide-image"><Image src={'/assets/images/slider/'+slides[active]+'.jpg'} alt={label} fill sizes="(max-width: 760px) 100vw, 1160px" priority/></div><div className="slide-controls">{slides.map((n,i)=><button key={n} type="button" aria-label={label+' - '+(i+1)} aria-pressed={active===i} onClick={()=>setActive(i)}><span>{i+1}</span></button>)}</div></section>;
}
export function TravelMap({label}:{label:string}) {
 const paths=['Sarajevo - Jahorina','Belgrade - Jahorina','Ljubljana - Zagreb - Jahorina','Podgorica - Jahorina','Istanbul - Sofia - Jahorina'];
 const [selected,setSelected]=useState(0);
 const origins=['Sarajevo','Belgrade','Ljubljana','Podgorica','Istanbul'];
 const route='https://www.google.com/maps/dir/?api=1&origin='+origins[selected]+'&destination=Jahorina'+(selected===2?'&waypoints=Zagreb':selected===4?'&waypoints=Sofia':'');
 return <><label className="map-route"><span className="sr-only">{label}</span><select value={selected} onChange={e=>setSelected(Number(e.target.value))}>{paths.map((p,i)=><option key={p} value={i}>{p}</option>)}</select><a className="text-link" href={route} target="_blank" rel="noopener noreferrer">{paths[selected]} ?</a></label><iframe className="travel-map" title={label} src="https://maps.google.com/maps?q=Jahorina&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></>;
}
