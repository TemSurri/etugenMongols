import { getPublishedEvents } from "../../initiatives/api";
export async function getPublicEvents() { return { data: await getPublishedEvents() }; }
