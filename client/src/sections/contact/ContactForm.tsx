import { RequestLabel } from "../../components/RequestLabel";
import { CheckCircle2, ArrowRight, LoaderCircle } from "lucide-react";
import { useRef, useState, type FormEvent } from 'react';
import type { Lang } from '../../context/language';
import { contactTypes, fields, labels, submitContact, type ContactType } from './api';
import { requestError } from '../admin/model/adminUi';
export default function ContactForm({lang,initialType='GENERAL'}:{lang:Lang;initialType?:ContactType}) {
 const [type,setType]=useState<ContactType>(initialType);
 const [busy,setBusy]=useState(false); const [error,setError]=useState(''); const [done,setDone]=useState(false); const lock=useRef(false);
 const t=(en:string,mn:string)=>lang==='mn'?mn:en;
 const label=(key:string)=>key==='statement'?t('Message','Зурвас'):key==='interest'?t('What interests you?','Та юуг сонирхож байна вэ?'):key==='description'?t('Your privacy request','Таны нууцлалын хүсэлт'):labels[key][lang==='mn'?1:0];
 const categories = {
  GENERAL: {title:t('General inquiries','Ерөнхий асуулт'),description:t('Ask about our events or programs, share feedback, or describe an item you’d like to donate or lend.','Арга хэмжээ, хөтөлбөрийн талаар асууж, санал хүсэлтээ хуваалцах эсвэл хандивлах, түр хэрэглүүлэх эд зүйлээ танилцуулаарай.')},
  SPONSORSHIP: {title:t('Sponsorship','Ивээн тэтгэх'),description:t('Introduce your organization and tell us which event or program you’d like to support and how.','Байгууллагаа танилцуулж, ямар арга хэмжээ, хөтөлбөрийг хэрхэн дэмжихийг хүсэж байгаагаа бичээрэй.')},
  PARTNERSHIP: {title:t('Partnership','Хамтран ажиллах'),description:t('Tell us about your organization, your idea for working together, and what you hope to achieve.','Байгууллагаа танилцуулж, хамтран ажиллах санаа болон хүрэхийг хүсэж буй үр дүнгээ бичээрэй.')},
  PRIVACY: {title:t('Privacy requests','Нууцлалын хүсэлт'),description:t('Request account deletion, correction or deletion of personal data, or removal of a photo. Include relevant links, never passwords.','Бүртгэлээ устгуулах, хувийн мэдээллээ засуулах, устгуулах эсвэл зургаа хасуулах хүсэлтээ илгээнэ үү. Холбоос оруулж болно. Нууц үгээ бүү бичээрэй.')},
 };

 async function submit(e:FormEvent<HTMLFormElement>) {
  e.preventDefault(); if(lock.current)return; const form=e.currentTarget; const data=new FormData(form); const value=(key:string)=>String(data.get(key)??'').trim();
  if(['fName','lName','email','phone',...fields[type]].some(k=>!value(k))) {setError(t('Complete every field.','Бүх талбарыг бөглөнө үү.'));return;}
  lock.current=true;setBusy(true);setError('');setDone(false);
  try {await submitContact({type,fName:value('fName'),lName:value('lName'),email:value('email'),phone:value('phone'),payload:Object.fromEntries(fields[type].map(k=>[k,value(k)]))});setDone(true);form.reset();}
  catch(err){setError(requestError(err,lang));}finally{lock.current=false;setBusy(false);}
 }
 const messageField = fields[type][fields[type].length - 1];
 const input='mt-2 block w-full border border-[#27301d]/25 bg-white/80 px-3.5 py-3 text-[15px] text-[#27301d] transition-colors hover:border-[#27301d]/45 focus:border-[#927322] focus:outline-2 focus:outline-offset-2 focus:outline-[#927322] disabled:opacity-60';
 return <form onSubmit={submit} aria-busy={busy} data-sent={done} onInput={() => { if (done) setDone(false); }} className="contact-form">
 <div className="@container mb-5 border-b border-[#303824]/15 pb-5">
 <fieldset disabled={busy}><legend className="mb-5 text-2xl font-normal leading-tight tracking-tight md:text-3xl">{t('How can we help?','Бид танд хэрхэн туслах вэ?')}</legend>
 <div className="grid grid-cols-2 gap-2 @[36rem]:grid-cols-4">{contactTypes.map(k=><label key={k} className="relative min-w-0 cursor-pointer">
 <input type="radio" name="contactCategory" value={k} checked={type===k} onChange={()=>{setType(k);setDone(false);setError('');}} className="peer sr-only"/>
 <span className="flex h-full min-h-11 items-center justify-center border border-[#27301d]/25 break-words transition-colors duration-150 px-1 py-2 text-center text-sm font-medium leading-5 text-[#59604d] peer-[:not(:checked)]:hover:border-[#27301d]/60 peer-[:not(:checked)]:hover:bg-[#27301d]/5 peer-checked:border-[#27301d] peer-checked:bg-[#27301d] peer-checked:text-[#fffaf0] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#927322] peer-disabled:opacity-60">{categories[k].title}</span>
 </label>)}</div></fieldset>
 {/* Stack descriptions in one cell so the longest translation sets the height. */}
 <div className="mt-3 grid text-sm leading-6 text-[#505a44]" aria-live="polite">
  {contactTypes.map(k => (
   <p key={k} aria-hidden={type !== k} className={`col-start-1 row-start-1 ${type === k ? '' : 'invisible'}`}>
    {categories[k].description}
   </p>
  ))}
 </div>
 </div>
 <div className="space-y-6">
 {error&&<p role="alert" className="border-l-2 border-[#a54d3b] bg-[#f7e8e0] px-4 py-3 text-sm leading-6 text-[#803e31]">{error}</p>}
 {done&&<div role="status" className="flex items-start gap-3 border-l-2 border-[#526543] bg-[#e9eddf] px-4 py-4"><CheckCircle2 size={22} aria-hidden="true" className="mt-0.5 shrink-0"/><div><h2 className="text-lg">{t('Thank you for reaching out.','Холбогдсонд баярлалаа.')}</h2><p className="mt-1 text-sm leading-6 text-[#526047]">{t('Your message has been received and is ready for our team to review.','Таны зурвасыг хүлээн авлаа. Манай баг танилцах болно.')}</p></div></div>}
 <fieldset disabled={busy} className="space-y-5">
 <fieldset><legend className="mb-4 text-lg">{t('Your contact details','Таны холбоо барих мэдээлэл')}</legend><div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">{['fName','lName','email','phone'].map(k=><label className="block text-sm font-medium" key={k}>{label(k)}<input name={k} required maxLength={k==='email'?254:k==='phone'?30:100} type={k==='email'?'email':k==='phone'?'tel':'text'} autoComplete={{fName:'given-name',lName:'family-name',email:'email',phone:'tel'}[k]} className={input}/></label>)}</div></fieldset>
 <div className="@container border-t border-[#27301d]/15 pt-5">
  {/* Let the message fill the space left by shorter sets of fields. */}
  <div key={type} className="flex min-h-[21rem] flex-col gap-4 @[26rem]:min-h-[15rem]">
   {type !== 'PRIVACY' && (
    <div className={`grid gap-4 ${type === 'GENERAL' ? '' : '@[26rem]:grid-cols-2'}`}>
     {fields[type].slice(0, -1).map(k => (
      <label key={k} className="text-sm font-medium">
       {label(k)}
       <input required name={k} className={input} />
      </label>
     ))}
    </div>
   )}
   <label className="flex flex-1 flex-col text-sm font-medium">
    {label(messageField)}
    <textarea required name={messageField} rows={4} className={input + ' grow resize-y'} />
   </label>
  </div>
 </div>
 <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-[#657054]">{t('All fields are required.','Бүх талбарыг бөглөнө үү.')}</p><button className="inline-flex min-h-12 w-full items-center justify-center gap-4 bg-[#303824] px-6 py-3 text-sm font-semibold text-[#fffaf0] transition-colors hover:bg-[#435035] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927322] disabled:cursor-wait disabled:opacity-60 sm:w-auto" disabled={busy}>{busy?<LoaderCircle size={16} className="motion-safe:animate-spin" aria-hidden="true"/>:<ArrowRight size={16} aria-hidden="true"/>}<RequestLabel busy={busy} pending={t('Sending…','Илгээж байна…')} idle={t('Send message','Зурвас илгээх')} success={done?t('Message sent','Илгээгдлээ'):undefined} /></button></div>
 </fieldset></div>
 </form>;
}
