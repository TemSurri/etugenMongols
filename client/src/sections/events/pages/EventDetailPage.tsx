import { eventDetailPageCopy } from "../content/EventDetailPageCopy";

import { useParams } from "react-router-dom";

import { useLanguage } from "../../../context/useLanguage";

import { useEventsContext } from "../hooks/useEventsContext";

import Header from "../../../components/navigation/SiteHeader";

import EventView from "../detail/EventView";

export default function EventDetailPage() {
  const { id } = useParams<{
    id: string;
  }>();

  const { lang, setLang } = useLanguage();

  const { events, loading, error, reload, refreshError } = useEventsContext();

  const event = events.find((event) => event.slug === id);

  if (loading) {
    return (
      <>
        <Header lang={lang} setLang={setLang} />

        <main className="min-h-screen bg-[#f6efdf] pt-28">
          <p className="text-center text-sm text-[#4e593c]">
            {eventDetailPageCopy[lang].loadingEvent}
          </p>
        </main>
      </>
    );
  }

  if (error || !event) {
    return (
      <>
        <Header lang={lang} setLang={setLang} />

        <main className="min-h-screen bg-[#f6efdf] pt-28">
          <p className="text-center text-xl text-[#27301d]">
            {error ? (lang === "mn" ? "Мэдээллийг ачаалж чадсангүй." : "We could not load the event.") : eventDetailPageCopy[lang].eventNotFound}
          </p>
          {error && <button className="mx-auto mt-5 block rounded-lg bg-[#303824] px-5 py-3 text-sm text-white" onClick={() => void reload()}>{lang === "mn" ? "Дахин оролдох" : "Try again"}</button>}
        </main>
      </>
    );
  }

  return (
    <>
      <Header lang={lang} setLang={setLang} />

      <EventView event={event} lang={lang} />
      {refreshError && <p role="status" className="bg-[#f6efdf] px-6 py-3 text-center text-sm text-[#667056]">{lang === "mn" ? "Мэдээллийг шинэчилж чадсангүй. Өмнөх мэдээллийг харуулж байна." : "Couldn’t refresh. Showing the last loaded event details."}</p>}
    </>
  );
}
