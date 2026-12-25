import { RequestLabel } from "../../components/RequestLabel";
import { CheckCircle2, ArrowRight, LoaderCircle } from "lucide-react";
import { useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Lang } from '../../context/language';
import { contactTypes, fields, labels, submitContact, type ContactType } from './api';
import { requestError } from '../admin/model/adminUi';
export default function ContactForm({lang}:{lang:Lang}) {
 const [params] = useSearchParams();
 const [type,setType]=useState<ContactType>(() => contactTypes.find(category => category === params.get('type')) ?? 'GENERAL');
 const [busy,setBusy]=useState(false); const [error,setError]=useState(''); const [done,setDone]=useState(false); const lock=useRef(false);
 const t=(en:string,mn:string)=>lang==='mn'?mn:en;
 const label=(key:string)=>key==='statement'?t('Message','Зурвас'):key==='interest'?t('What interests you?','Та юуг сонирхож байна вэ?'):key==='description'?t('Your privacy request','Таны нууцлалын хүсэлт'):labels[key][lang==='mn'?1:0];
 const categories = {
  GENERAL: {title:t('General inquiries','Ерөнхий асуулт'),description:t('If you have questions about Etugen Mongols, our programs, events, or community activities, we would be happy to hear from you. You can also use this form to share feedback, suggestions, or other inquiries. Please include any relevant information that will help our team understand and respond to your message.','Этүгэн Монголчууд, манай хөтөлбөр, арга хэмжээ болон хамт олны үйл ажиллагааны талаар асуух зүйл байвал бид тантай холбогдохдоо баяртай байна. Энэ маягтаар санал бодол, зөвлөмж болон бусад асуултаа илгээж болно. Манай баг зурвасыг тань ойлгож, хариулахад хэрэгтэй мэдээллийг оруулна уу.')},
  SPONSORSHIP: {title:t('Sponsorship','Ивээн тэтгэх'),description:t('We welcome sponsorship inquiries from businesses, organizations, and individuals interested in supporting our community initiatives, cultural programs, and events. Please provide information about your organization, the activities you are interested in supporting, and your proposed contribution. Our team will review your inquiry and discuss potential sponsorship opportunities with you.','Манай хамт олны санаачилга, соёлын хөтөлбөр, арга хэмжээг дэмжих сонирхолтой бизнес, байгууллага, хувь хүмүүсийн саналыг хүлээн авна. Байгууллагынхаа талаар, дэмжихийг хүсэж буй үйл ажиллагаа болон санал болгож буй дэмжлэгээ тайлбарлана уу. Манай баг хүсэлтийг хянаж, ивээн тэтгэх боломжуудыг тантай ярилцана.')},
  PARTNERSHIP: {title:t('Partnership','Хамтран ажиллах'),description:t('We are interested in building meaningful relationships with organizations, businesses, and community groups that share our values and objectives. Please introduce your organization, describe the type of collaboration you are proposing, and include any relevant information about your goals or planned initiatives. Our team will review your proposal and explore potential opportunities for collaboration.','Бид ижил үнэт зүйл, зорилготой байгууллага, бизнес, хамт олонтой үр өгөөжтэй харилцаа тогтоохыг хүсдэг. Байгууллагаа танилцуулж, санал болгож буй хамтын ажиллагаа, зорилго, төлөвлөсөн санаачилгынхаа талаар мэдээлнэ үү. Манай баг саналыг хянаж, хамтран ажиллах боломжуудыг судална.')},
  PRIVACY: {title:t('Privacy requests','Нууцлалын хүсэлт'),description:t('You may use this form to request the deletion of your account or personal information, request corrections to your personal data, request the removal of photographs featuring you from our website, or raise other privacy-related concerns. Please provide the relevant details, including applicable page links, photograph descriptions, or account information, so our team can identify and review your request. Do not include passwords or unnecessary sensitive information.','Энэ маягтаар бүртгэл эсвэл хувийн мэдээллээ устгуулах, мэдээллээ засуулах, өөрийн дүрс бүхий зургийг вэбсайтаас хасуулах болон нууцлалтай холбоотой бусад хүсэлтээ илгээж болно. Хүсэлтийг тань тодорхойлж, хянахад хэрэгтэй хуудасны холбоос, зургийн тайлбар эсвэл бүртгэлийн мэдээллийг оруулна уу. Нууц үг болон шаардлагагүй эмзэг мэдээлэл бүү оруулаарай.')},
 };

 async function submit(e:FormEvent<HTMLFormElement>) {
  e.preventDefault(); if(lock.current)return; const form=e.currentTarget; const data=new FormData(form); const value=(key:string)=>String(data.get(key)??'').trim();
  if(['fName','lName','email','phone',...fields[type]].some(k=>!value(k))) {setError(t('Complete every field.','Бүх талбарыг бөглөнө үү.'));return;}
  lock.current=true;setBusy(true);setError('');setDone(false);
  try {await submitContact({type,fName:value('fName'),lName:value('lName'),email:value('email'),phone:value('phone'),payload:Object.fromEntries(fields[type].map(k=>[k,value(k)]))});setDone(true);form.reset();}
  catch(err){setError(requestError(err,lang));}finally{lock.current=false;setBusy(false);}
 }
 const input='mt-2 block w-full border border-[#27301d]/25 bg-white/80 px-3.5 py-3 text-[15px] text-[#27301d] transition-colors hover:border-[#27301d]/45 focus:border-[#927322] focus:outline-2 focus:outline-offset-2 focus:outline-[#927322] disabled:opacity-60';
 return <form onSubmit={submit} aria-busy={busy} data-sent={done} onInput={() => { if (done) setDone(false); }} className="contact-form">
 <div className="contact-form-intro @container">
 <fieldset disabled={busy}><legend className="mb-2 text-sm font-medium">{t('How can we help?','Бид танд хэрхэн туслах вэ?')}</legend>
 <div className="grid gap-1 @[17rem]:grid-cols-2 @[34rem]:grid-cols-4">{contactTypes.map(k=><label key={k} className="relative min-w-0 cursor-pointer">
 <input type="radio" name="contactCategory" value={k} checked={type===k} onChange={()=>{setType(k);setDone(false);setError('');}} className="peer sr-only"/>
 <span className="flex h-full min-h-11 items-center justify-center border border-[#27301d]/25 whitespace-nowrap px-1 py-2 text-center text-sm font-medium leading-5 text-[#59604d] hover:border-[#27301d]/60 hover:bg-[#27301d]/5 peer-checked:border-[#27301d] peer-checked:bg-[#27301d] peer-checked:text-[#fffaf0] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#927322] peer-disabled:opacity-60">{categories[k].title}</span>
 </label>)}</div></fieldset>
 <p className="contact-type-description mt-4 text-[15px] leading-7 text-[#505a44]" aria-live="polite">{categories[type].description}</p>
 </div>
 <div className="contact-fields space-y-6">
 {error&&<p role="alert" className="border-l-2 border-[#a54d3b] bg-[#f7e8e0] px-4 py-3 text-sm leading-6 text-[#803e31]">{error}</p>}
 {done&&<div role="status" className="flex items-start gap-3 border-l-2 border-[#526543] bg-[#e9eddf] px-4 py-4"><CheckCircle2 size={22} aria-hidden="true" className="mt-0.5 shrink-0"/><div><h2 className="text-lg">{t('Thank you for reaching out.','Холбогдсонд баярлалаа.')}</h2><p className="mt-1 text-sm leading-6 text-[#526047]">{t('Your message has been received and is ready for our team to review.','Таны зурвасыг хүлээн авлаа. Манай баг танилцах болно.')}</p></div></div>}
 <fieldset disabled={busy} className="space-y-5">
 <fieldset><legend className="mb-4 text-lg">{t('Your contact details','Таны холбоо барих мэдээлэл')}</legend><div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">{['fName','lName','email','phone'].map(k=><label className="block text-sm font-medium" key={k}>{label(k)}<input name={k} required maxLength={k==='email'?254:k==='phone'?30:100} type={k==='email'?'email':k==='phone'?'tel':'text'} autoComplete={{fName:'given-name',lName:'family-name',email:'email',phone:'tel'}[k]} className={input}/></label>)}</div></fieldset>
 <div className="border-t border-[#27301d]/15 pt-5"><div key={type} className="space-y-4">{fields[type].map(k=><label className="block text-sm font-medium" key={k}>{label(k)}{['statement','proposal','description'].includes(k)?<textarea required name={k} rows={5} className={input+' resize-y'}/>:<input required name={k} className={input}/>}</label>)}</div></div>
 <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-[#657054]">{t('All fields are required.','Бүх талбарыг бөглөнө үү.')}</p><button className="inline-flex min-h-12 w-full items-center justify-center gap-4 bg-[#27301d] px-7 py-3 text-sm font-semibold text-[#fffaf0] transition-colors hover:bg-[#3b482d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927322] disabled:cursor-wait disabled:opacity-60 sm:w-auto" disabled={busy}>{busy?<LoaderCircle size={16} className="motion-safe:animate-spin" aria-hidden="true"/>:<ArrowRight size={16} aria-hidden="true"/>}<RequestLabel busy={busy} pending={t('Sending…','Илгээж байна…')} idle={t('Send message','Зурвас илгээх')} success={done?t('Message sent','Илгээгдлээ'):undefined} /></button></div>
 </fieldset></div>
 </form>;
}
