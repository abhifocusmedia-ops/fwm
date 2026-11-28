'use client';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Target, Monitor, Megaphone, Video, Layers } from 'lucide-react';
import { services } from '@/lib/data';
import { HomeArtSection } from './home-refined';

const groups = [
  { title:'Strategy & Brand', label:'BRAND DIRECTION', description:'Build a clear direction and a distinctive identity before bringing your brand to market.', image:'branding-identity.jpg', icon:Target, slugs:['strategy','branding'] },
  { title:'Web & Technology', label:'DIGITAL SYSTEMS', description:'Create intuitive digital experiences and practical platforms built around your business.', image:'website-development.jpg', icon:Monitor, slugs:['web-development','ecommerce','technology'] },
  { title:'Digital Marketing', label:'BUSINESS GROWTH', description:'Connect your message with the right audience across search, social and paid channels.', image:'digital-marketing.jpg', icon:Megaphone, slugs:['digital-marketing','seo','social-media','performance-marketing'] },
  { title:'Media & Production', label:'CREATIVE STORIES', description:'Bring ideas to life through films, video, reels and creator content.', image:'film-video.jpg', icon:Video, slugs:['media-production'] },
  { title:'Offline Media', label:'BEYOND DIGITAL', description:'Extend your brand presence into physical spaces through outdoor advertising, print and packaging.', image:'outdoor-hoardings.jpg', icon:Layers, slugs:['offline-media'] },
];
const ease = [0.22,1,0.36,1] as const;
export function ServicesCreative(){
 const reduced = useReducedMotion();
 return <div className="fwm-services-page">
 <HomeArtSection variant="services"><section className="fwm-services-intro"><div className="wrap">
 <div className="fwm-services-hero-grid"><motion.div initial={false} animate={{opacity:1}} className="fwm-services-hero-copy"><span className="eyebrow"><i/> OUR CAPABILITIES</span><h1>Built to create.<br/><em>Connected to grow.</em></h1><p>From the first idea to the final execution, five connected capabilities support your brand.</p><a className="button" href="#capability-1">Explore our services <ArrowUpRight size={18}/></a></motion.div>
 <div className="fwm-services-hero-visual"><motion.img src="/images/services/fwm-services-hero.webp" alt="Focus Web Media creative workspace" fetchPriority="high" decoding="async" initial={reduced?false:{opacity:.4}} animate={{opacity:1}} transition={{duration:reduced?0:1.15,delay:reduced?0:.1,ease}}/><div className="fwm-services-hero-caption"><span>STRATEGY · CREATIVITY · TECHNOLOGY</span><strong>One connected team.</strong></div></div></div>
 <nav aria-label="Service categories" className="fwm-service-jumps">{groups.map((g,i)=><a key={g.title} href={`#capability-${i+1}`}>{g.title}<ArrowUpRight size={15}/></a>)}</nav></div></section></HomeArtSection>
 {groups.map((g,i)=>{const Icon=g.icon;return <section id={`capability-${i+1}`} key={g.title} className={`fwm-service-feature ${i%2?'is-reversed':''}`}><div className="wrap fwm-service-feature-grid"><motion.div className="fwm-service-photo" initial={reduced?false:{x:i%2?110:-110,opacity:0}} whileInView={{x:0,opacity:1}} viewport={{once:true,amount:.28}} transition={{duration:reduced?0:1.35,delay:reduced?0:.12,ease}}><img src={`/images/services/${g.image}`} alt={`${g.title} visual`} loading="lazy" decoding="async"/><span className="fwm-service-photo-index" aria-hidden="true">0{i+1}</span></motion.div><motion.div className="fwm-service-feature-copy" initial={reduced?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:reduced?0:.8,ease}}><span className="fwm-service-feature-icon"><Icon size={30} strokeWidth={1.5}/></span><span className="eyebrow"><i/> {g.label}</span><h2>{g.title}</h2><p>{g.description}</p><div className="fwm-service-links">{g.slugs.map(slug=>{const s=services.find(x=>x.slug===slug);return s?<Link key={slug} href={`/services/${slug}`}><span><strong>{s.title}</strong><small>{s.description}</small></span><ArrowUpRight size={19}/></Link>:null})}</div></motion.div></div></section>})}
 </div>;
}
