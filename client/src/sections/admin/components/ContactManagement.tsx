import { RequestLabel } from "../../../components/RequestLabel";
import { useEffect, useRef, useState } from 'react';
import { RefreshCw, ChevronRight } from 'lucide-react';
import { AdminDialog, Badge, Notice } from './AdminUi';
import { parseContactPayload, contactTypes, fields, labels, listContacts, getContact, deleteContact, type ContactType, type ContactPage, type Submission, type Listing } from '../../contact/api';
import type { Lang } from '../../../context/language';
import { secondaryClass, requestError } from '../model/adminUi';
export default function ContactManagement({lang,active}:{lang:Lang;active:boolean}) {
 const [type,setType]=useState<ContactType>('GENERAL');
 const [visited,setVisited]=useState<ContactType[]>(['GENERAL']);
 const select=(next:ContactType)=>{setVisited(old=>old.includes(next)?old:[...old,next]);setType(next);};
 return <section className="workspace-panel min-h-[32rem] overflow-hidden">{visited.map(category=><div key={category} hidden={type!==category}><ContactList type={category} lang={lang} active={active&&type===category} onTypeChange={select}/></div>)}</section>;
}
function ContactList({type,lang,active,onTypeChange}:{type:ContactType;lang:Lang;active:boolean;onTypeChange:(type:ContactType)=>void}) {
 const [items,setItems]=useState<Listing[]>([]);const [page,setPage]=useState<ContactPage>();const [busy,setBusy]=useState(true);const [error,setError]=useState('');const [detail,setDetail]=useState<Submission>();const [confirm,setConfirm]=useState(false);const lock=useRef(false);const alive=useRef(true);
 const [operation,setOperation]=useState<string>('refresh');
 const [deleted,setDeleted]=useState(false);
 const pending=useRef<ReturnType<typeof listContacts>|null>(null);
 const fetchedAt=useRef(0);const paginated=useRef(false);
 const t=(en:string,mn:string)=>lang==='mn'?mn:en;
 const label=(k:string)=>labels[k][lang==='mn'?1:0];
 const date=(v:string)=>new Date(v).toLocaleString(lang==='mn'?'mn-MN':'en-CA',{dateStyle:'medium',timeStyle:'short'});
 async function run(operation:string, action:()=>Promise<void>){if(lock.current)return;lock.current=true;setOperation(operation);setDeleted(false);setBusy(true);setError('');try{await action();}catch(e){if(alive.current)setError(requestError(e,lang));}finally{lock.current=false;if(alive.current)setBusy(false);}}
 async function load(more=false){await run(more?'more':'refresh',async()=>{const result=await listContacts(type,more?page:undefined);if(!alive.current)return;fetchedAt.current=Date.now();paginated.current=more;setPage(result);setItems(old=>more?[...old,...result.list.filter(i=>!old.some(o=>o.id===i.id))]:result.list);});}
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;};},[]);
 useEffect(()=>{
  if(!active || lock.current || (fetchedAt.current && (Date.now()-fetchedAt.current<60000 || paginated.current)))return;
  let cancelled=false;setOperation('refresh');setBusy(true);
  const promise=pending.current??listContacts(type);pending.current=promise;
  void promise.then(result=>{if(!cancelled){fetchedAt.current=Date.now();setError('');setPage(result);setItems(result.list);}}).catch(e=>{if(!cancelled)setError(requestError(e,lang));}).finally(()=>{if(pending.current===promise)pending.current=null;if(!cancelled)setBusy(false);});
  return()=>{cancelled=true;};
 },[type,lang,active]);
 async function open(id:string){setConfirm(false);setDetail(undefined);await run(id,async()=>{const result=await getContact(id);if(!alive.current)return;setDetail({...result,read:true});setItems(old=>old.map(i=>i.id===id?{...i,isRead:true}:i));});}
 async function remove(){if(!detail)return;await run('delete',async()=>{await deleteContact(detail.id);if(!alive.current)return;setDeleted(true);setItems(old=>old.filter(i=>i.id!==detail.id));setDetail(undefined);setConfirm(false);});}
 const close=()=>{setDetail(undefined);setConfirm(false);setError('');};
 const payload=detail?parseContactPayload(detail.payload):null;
 return <div aria-busy={busy}>
 <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-7"><h2 className="text-xl font-semibold">{t('Contact submissions','Холбоо барих хүсэлтүүд')}</h2><button className={secondaryClass} disabled={busy} onClick={()=>void load()}><RefreshCw size={15} aria-hidden="true"/><RequestLabel busy={busy&&operation==='refresh'} idle={t('Refresh','Шинэчлэх')} pending={t('Refreshing…','Шинэчилж байна…')} /></button></header>
 <nav aria-label={t('Submission types','Хүсэлтийн төрлүүд')} className="flex flex-wrap gap-1 border-y border-[#27301d]/10 bg-[#f7f4eb]/60 px-5 py-2 sm:px-7">{contactTypes.map(k=><button key={k} aria-pressed={type===k} onClick={()=>onTypeChange(k)} className={'px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-[#927322] '+(type===k?'bg-[#27301d] text-white':'text-[#59604d] hover:bg-[#e9e4d8]')}>{label(k)}</button>)}</nav>
 {deleted&&<div className="px-5 pt-3"><Notice>{t("Submission deleted.","Хүсэлтийг устгалаа.")}</Notice></div>}
 {error&&!detail&&<div className="p-5"><Notice error>{error}</Notice></div>}
 {busy&&<span role="status" className="sr-only">{t('Loading…','Ачаалж байна…')}</span>}
 {!page&&busy&&<div aria-hidden="true" className="divide-y divide-[#27301d]/10">{Array.from({length:5},(_,i)=><div key={i} className="flex h-[73px] items-center justify-between px-5 sm:px-7"><div className="space-y-2"><div className="workspace-skeleton h-4 w-40"/><div className="workspace-skeleton h-3 w-28"/></div><div className="workspace-skeleton h-6 w-16"/></div>)}</div>}
 {!busy&&!error&&page&&!items.length&&<p className="px-5 py-8 text-sm text-[#667056]">{t('No submissions in this category.','Энэ төрөлд хүсэлт алга.')}</p>}
 <ul className="divide-y divide-[#27301d]/10">{items.map(i=><li key={i.id} className="data-reveal"><button disabled={busy} onClick={()=>void open(i.id)} className={'flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-[#eee8da]/50 focus-visible:outline-2 focus-visible:outline-[#927322] disabled:opacity-60 sm:px-7 '+(i.isRead?'':'bg-[#f5f3e9]')}><span className="min-w-0 flex-1"><span className={'block break-words text-sm '+(i.isRead?'':'font-semibold')}>{i.title}</span><time dateTime={i.createdAt} className="mt-1 block text-xs text-[#667056]">{date(i.createdAt)}</time></span>{busy&&operation===i.id?<span className="request-shimmer text-xs">{t("Opening…","Нээж байна…")}</span>:<Badge active={!i.isRead}>{i.isRead?t('Read','Уншсан'):t('Unread','Уншаагүй')}</Badge>}<ChevronRight size={16} aria-hidden="true"/></button></li>)}</ul>
 {page?.cursorId&&page.cursorCreatedAt&&<div className="border-t border-[#27301d]/10 px-5 py-3"><button disabled={busy} className={secondaryClass} onClick={()=>void load(true)}><RequestLabel busy={busy&&operation==='more'} idle={t('Load more','Дэлгэрүүлж ачаалах')} pending={t('Loading…','Ачаалж байна…')} /></button></div>}
 {detail&&active&&<AdminDialog title={detail.firstName+' '+detail.lastName} lang={lang} onClose={close} busy={busy} error={error} actions={<>
 {confirm?<><button className={secondaryClass} disabled={busy} onClick={()=>setConfirm(false)}>{t('Cancel deletion','Устгалтыг цуцлах')}</button><button className="workspace-button !bg-[#8b4a42]" disabled={busy} onClick={()=>void remove()}><RequestLabel busy={busy&&operation==='delete'} idle={t('Confirm deletion','Устгахыг батлах')} pending={t('Deleting…','Устгаж байна…')} /></button></>:<button className={secondaryClass} disabled={busy} onClick={()=>setConfirm(true)}>{t('Delete','Устгах')}</button>}
 <button className={secondaryClass} disabled={busy} onClick={close}>{t('Close','Хаах')}</button></>}>
 <div className="flex flex-wrap items-center gap-3 text-sm text-[#667056]"><span>{label(detail.type)}</span><time dateTime={detail.createdAt}>{date(detail.createdAt)}</time><Badge>{t('Read','Уншсан')}</Badge></div>
 <dl className="mt-5 grid gap-4 border-b border-[#27301d]/10 pb-5 sm:grid-cols-2">{[['email',detail.email],['phone',detail.phoneNumber]].map(([k,v])=><div key={k} className="min-w-0"><dt className="text-xs font-semibold text-[#59604d]">{label(k)}</dt><dd className="mt-1 break-words text-sm">{v}</dd></div>)}</dl>
 {payload?<dl className="mt-5 space-y-4">{fields[detail.type].map(k=><div key={k}><dt className="text-xs font-semibold text-[#59604d]">{label(k)}</dt><dd className="mt-1 whitespace-pre-wrap break-words text-sm leading-6">{typeof payload[k]==='string'&&payload[k] ? payload[k] as string : t('Not available','Мэдээлэл байхгүй')}</dd></div>)}</dl>:<div className="mt-5"><Notice error>{t('The submission payload could not be read. Contact information is still available.','Хүсэлтийн агуулгыг уншиж чадсангүй. Холбоо барих мэдээлэл харагдаж байна.')}</Notice></div>}
 {confirm&&<div role="alert" className="mt-5 border border-[#b85b44]/30 bg-[#fff4ee] p-3 text-sm text-[#8b4a42]">{t('Permanently delete this submission? This cannot be undone.','Энэ хүсэлтийг бүрмөсөн устгах уу? Буцаах боломжгүй.')}</div>}
 </AdminDialog>}
 </div>;
}
