import './contact.css';
import { memo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaArrowRight, FaFacebook, FaLinkedin } from 'react-icons/fa';
import type { Lang } from '../../context/language';
import { siteMedia } from '../../media/siteMedia';
import { COPY } from './content/ContactContent';
import ContactForm from './ContactForm';

const entrance = { duration: 0.5, ease: [0.22, 1, 0.36, 1] } as const;

function Contact({lang='mn'}:{lang?:Lang}) {
 const copy=COPY[lang];
 const reducedMotion = useReducedMotion();
 return <main className="contact-page overflow-x-clip">
  <header className="contact-heading">
   <img src={siteMedia.homeSlideshow[0]} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-35"/>
   <div className="contact-container"><h1>{lang==='en'?'Contact':'Холбоо барих'}</h1></div>
  </header>
  <div className="contact-container contact-composition">
   <motion.div
    className="min-w-0"
    initial={reducedMotion ? false : { y: 28 }}
    animate={{ y: 0 }}
    transition={entrance}
   >
    <ContactForm lang={lang}/>
   </motion.div>
   <motion.aside
    className="contact-community"
    aria-labelledby="contact-social-title"
    initial={reducedMotion ? false : { x: 36 }}
    whileInView={{ x: 0 }}
    viewport={{ once: true }}
    transition={entrance}
   >
    <img src={siteMedia.communityCulture[1]} alt={lang==='en'?'Community members celebrating Mongolian culture':'Монгол соёлоо тэмдэглэж буй хамт олон'} width={1600} height={1067} loading="lazy" className="contact-community-photo"/>
    <div className="contact-social-copy">
     <h2 id="contact-social-title" className="text-2xl font-normal">{lang==='en'?'Stay connected':'Бидэнтэй холбоотой байгаарай'}</h2>
     <p className="mt-3 text-[15px] leading-7 text-[#59604d]">{lang==='en'?'Many of our announcements, upcoming events, and community updates are shared on social media first. Follow Etugen Mongols on Facebook and LinkedIn to stay connected and discover what is happening in our community.':'Бид шинэ мэдээ, удахгүй болох арга хэмжээ болон хамт олны мэдээллээ сошиал хуудсаараа түрүүлж хуваалцдаг. Facebook, LinkedIn дээр Этүгэн Монголчуудыг дагаж, хамт олонтойгоо холбоотой байгаарай.'}</p>
     <div className="mt-5 flex flex-wrap gap-3">{[{name:'Facebook',href:copy.facebookUrl,Icon:FaFacebook},{name:'LinkedIn',href:copy.linkedinUrl,Icon:FaLinkedin}].map(({name,href,Icon})=><a key={name} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 border border-[#27301d]/30 px-4 py-2 text-sm transition-colors hover:bg-[#27301d] hover:text-[#fffaf0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927322]"><Icon size={17} aria-hidden="true"/>{name}<FaArrowRight size={10} aria-hidden="true"/></a>)}</div>
    </div>
   </motion.aside>
  </div>
 </main>;
}
export default memo(Contact);
