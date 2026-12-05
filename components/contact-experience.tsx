'use client';
import {useState, useEffect, type FormEvent} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import {ArrowUpRight, Mail, Phone, MessageCircle} from 'lucide-react';
import {services} from '@/lib/data';

const email='info@focuswebmedia.in';
const phone='+91 97054 55526';
const whatsapp='https://wa.me/919705455526';
export function ContactExperience(){
 const reduce=useReducedMotion(); const [status,setStatus]=useState('');
 useEffect(()=>{if(!status)return;const timer=window.setTimeout(()=>setStatus(''),5000);return()=>window.clearTimeout(timer);},[status]);
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();setStatus('Thanks for submitting! Our team will follow up with you soon.');}
 return <div className="fwm-contact-page">
 <section className="fwm-contact-hero"><div className="wrap fwm-contact-hero-grid"><motion.div initial={reduce?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:reduce?0:.85}}><span className="fwm-contact-kicker">GET IN TOUCH</span><h1>Good things start<br/>with <em>a conversation.</em></h1><p>Bring your brief, your ambition or your biggest challenge.</p></motion.div><div className="fwm-contact-visual"><span aria-hidden="true">Ideas.<br/>Together.</span></div></div></section>
 <section className="fwm-contact-body" id="enquiry"><div className="wrap fwm-contact-grid"><div className="fwm-contact-info"><span className="fwm-contact-kicker">LET’S CONNECT</span><h2>Tell us what’s <em>on your mind.</em></h2><p>Whether you’re building a brand or planning your next campaign, we’d like to hear from you.</p><div className="fwm-contact-links">{[{label:'Write to us',value:email,href:'mailto:'+email,Icon:Mail},{label:'Call us',value:phone,href:'tel:+919705455526',Icon:Phone},{label:'Chat with us',value:'WhatsApp',href:whatsapp,Icon:MessageCircle}].map(({label,value,href,Icon})=><a key={label} href={href} {...(href===whatsapp?{target:'_blank',rel:'noopener noreferrer'}:{})}><Icon size={24}/><span><small>{label}</small><strong>{value}</strong></span><ArrowUpRight size={19}/></a>)}</div><p className="fwm-contact-parent">Focus Web Media · A unit of Green FMC Advertising Firm</p></div>
  <div className="fwm-contact-form-panel"><span className="fwm-contact-kicker">YOUR PROJECT</span><h2>Let’s make it happen.</h2><p>Share a few details to prepare your enquiry.</p><form onSubmit={submit}><div className="fwm-contact-fields"><label>Your name *<input name="name" autoComplete="name" required maxLength={100} placeholder="Full name"/></label><label>Email address *<input type="email" name="email" autoComplete="email" required maxLength={160} placeholder="you@company.com"/></label><label>Phone number<input type="tel" name="phone" autoComplete="tel" maxLength={40} placeholder="Phone number"/></label><label>Company<input name="company" autoComplete="organization" maxLength={120} placeholder="Company name"/></label></div><label>Interested in *<select name="service" required defaultValue=""><option value="" disabled>Choose a service</option>{services.map(s=><option key={s.slug}>{s.title}</option>)}<option>Something else</option></select></label><label>Tell us about your project *<textarea name="message" required rows={5} maxLength={2000} placeholder="A little about your goals..."/></label><button type="submit" className="button">Send an enquiry <ArrowUpRight size={18}/></button><p role="status" className="fwm-contact-status">{status}</p></form></div></div></section>
 </div>;
}
