'use client';
import { useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useInView } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Target, Monitor, Megaphone, Video, Layers, Eye, Compass } from 'lucide-react';
import { HomeArtSection } from './home-refined';

const capabilities = [
  { title: 'Strategy & Brand', text: 'Establish a clear direction and a recognizable identity.', Icon: Target, href: '/services/strategy' },
  { title: 'Web & Technology', text: 'Create useful, intuitive digital experiences.', Icon: Monitor, href: '/services/web-development' },
  { title: 'Digital Marketing', text: 'Connect the right message with the right audience.', Icon: Megaphone, href: '/services/digital-marketing' },
  { title: 'Media & Production', text: 'Bring ideas to life through visual storytelling.', Icon: Video, href: '/services/media-production' },
  { title: 'Offline Media', text: 'Extend the brand beyond the screen.', Icon: Layers, href: '/services/offline-media' },
];
const ease = [0.22,1,0.36,1] as const;
function Enter({children,delay=0,className=''}:{children:ReactNode;delay?:number;className?:string}) {
  const reduced=useReducedMotion();
  return <motion.div className={className} initial={reduced?false:{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.15}} transition={{duration:.8,delay:reduced?0:delay,ease}}>{children}</motion.div>;
}
function OfficeImage({src,alt,reverse=false}:{src:string;alt:string;reverse?:boolean}) {
  const [source,setSource]=useState(src);
  return <div className={`fwm-about-photo${reverse?' photo-reverse':''}`}>
    <img src={source} onError={()=>{if(source!== '/images/home-hero.png')setSource('/images/home-hero.png')}} alt={alt} loading="eager" decoding="async" />
  </div>;
}
function Vector(){const reduced=useReducedMotion();const ref=useRef<SVGSVGElement>(null);const visible=useInView(ref,{once:true,amount:0.05});return <svg ref={ref} className="fwm-about-vector" viewBox="0 0 900 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{Array.from({length:8},(_,i)=><motion.path key={i} d={`M -90 ${260+i*24} C 180 ${-120+i*22}, 530 ${570-i*23}, 990 ${35+i*25}`} fill="none" stroke="currentColor" strokeWidth="1.5" initial={reduced?false:{pathLength:0}} animate={{pathLength:reduced||visible?1:0}} transition={{duration:reduced?0:2.4,delay:reduced?0:.2+i*.16,ease}}/>)}</svg>}
export function AboutCreative(){return <div className="fwm-about">
  <section className="fwm-about-intro"><Vector/><div className="wrap fwm-about-hero-grid"><Enter className="fwm-about-intro-copy"><span className="fwm-about-kicker">ABOUT FOCUS WEB MEDIA</span><h1>One team.<br/><em>Many perspectives.</em></h1></Enter><OfficeImage src="/images/about-page.png" alt="Focus Web Media office and collaborative workspace" reverse/><Enter delay={.24} className="fwm-about-hero-right"><span className="fwm-about-kicker">ONE CONNECTED TEAM</span><p>A creative and digital partner built around the way modern brands work.</p><Link className="button" href="/services">Explore our capabilities <ArrowUpRight size={19}/></Link></Enter></div></section>
  <HomeArtSection variant="about"><section className="fwm-about-story"><div className="wrap fwm-about-split"><OfficeImage src="/images/about-page1.png" alt="Focus Web Media creative workspace"/><Enter className="fwm-about-story-copy"><span className="fwm-about-kicker">OUR STORY</span><h2>Connected by <em>purpose.</em></h2><p>Focus Web Media is a unit of Green FMC Advertising Firm. Our approach brings brand development, web technology, marketing and production into one coordinated team.</p><p>We believe the strongest creative work starts with understanding the business and connecting every decision to a clear objective.</p><Link className="button" href="/work">See our work <ArrowUpRight size={18}/></Link></Enter></div></section></HomeArtSection>
  <section className="fwm-about-values"><Vector/><div className="wrap"><Enter><span className="fwm-about-kicker">WHAT GUIDES US</span><h2>Direction before <em>execution.</em></h2></Enter><div className="fwm-about-values-grid"><Enter className="fwm-about-value" delay={.12}><div className="fwm-about-flip-icon"><Eye size={34} strokeWidth={1.5}/></div><span className="fwm-about-kicker">OUR VISION</span><h3>Creativity with direction.</h3><p>To bring strategy, design and technology together so brands can communicate with clarity and purpose.</p></Enter><Enter className="fwm-about-value" delay={.24}><div className="fwm-about-flip-icon"><Compass size={34} strokeWidth={1.5}/></div><span className="fwm-about-kicker">OUR MISSION</span><h3>Connected thinking. Purposeful execution.</h3><p>To understand each business, define the right direction and deliver coordinated creative and digital work.</p></Enter></div></div></section>
  <section className="fwm-about-capabilities"><Vector/><div className="wrap"><Enter><span className="fwm-about-kicker">WHY FOCUS WEB MEDIA</span><h2>Five capabilities.<br/><em>One connected team.</em></h2><p>From the initial idea to its execution, our disciplines work towards a shared objective.</p></Enter><div className="fwm-about-cap-grid">{capabilities.map(({title,text,Icon,href},i)=><Enter key={title} delay={i*.09} className="fwm-about-cap-wrap"><Link href={href} className="fwm-about-cap"><div className="fwm-about-cap-top"><span className="fwm-about-flip-icon"><Icon size={30} strokeWidth={1.6}/></span><span className="fwm-about-cap-index">0{i+1}</span></div><h3>{title}</h3><p>{text}</p><ArrowUpRight className="fwm-about-cap-arrow" size={20}/></Link></Enter>)}</div></div></section>
</div>}
