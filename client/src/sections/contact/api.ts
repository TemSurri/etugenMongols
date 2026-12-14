import { api } from '../../api/client';
export const contactTypes = ['GENERAL','SPONSORSHIP','PARTNERSHIP','PRIVACY'] as const;
export type ContactType = typeof contactTypes[number];
export const fields = { GENERAL: ['topic','statement'], SPONSORSHIP: ['organizationName','interest','proposal'], PARTNERSHIP: ['organizationName','interest','proposal'], PRIVACY: ['description'] } as const;
export const labels: Record<string, [string,string]> = { GENERAL:['General','Ерөнхий'], SPONSORSHIP:['Sponsorship','Ивээн тэтгэх'], PARTNERSHIP:['Partnership','Хамтран ажиллах'], PRIVACY:['Privacy','Нууцлал'], fName:['First name','Нэр'], lName:['Last name','Овог'], email:['Email','И-мэйл'], phone:['Phone number','Утас'], topic:['Topic','Сэдэв'], statement:['Statement','Мэдэгдэл'], organizationName:['Organization name','Байгууллагын нэр'], interest:['Interest','Сонирхол'], proposal:['Proposal','Санал'], description:['Description','Тайлбар'] };
export interface Listing { id:string; title:string; createdAt:string; isRead:boolean }
export interface ContactPage { list:Listing[]; cursorId:string|null; cursorCreatedAt:string|null }
export interface Submission { id:string; type:ContactType; firstName:string; lastName:string; email:string; phoneNumber:string; createdAt:string; read:boolean; payload:unknown }
export const submitContact = (body:{type:ContactType;fName:string;lName:string;email:string;phone:string;payload:Record<string,string>}) => api.post('/contact',body);
export const listContacts = async(type:ContactType,cursor?:ContactPage) => (await api.get<ContactPage>('/contact',{params:{type,...(cursor?.cursorId && cursor.cursorCreatedAt ? {cursorId:cursor.cursorId,cursorCreatedAt:cursor.cursorCreatedAt}: {})}})).data;
export const getContact = async(id:string) => (await api.get<Submission>(`/contact/${encodeURIComponent(id)}`)).data;
export const deleteContact = (id:string) => api.delete(`/contact/${encodeURIComponent(id)}`);

export function parseContactPayload(value: unknown): Record<string, unknown> | null {
  try {
    const parsed: unknown = typeof value === 'string' ? JSON.parse(value) : value;
    return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed as Record<string, unknown> : null;
  } catch { return null; }
}
