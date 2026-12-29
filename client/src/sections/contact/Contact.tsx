import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import type { Lang } from "../../context/language";
import { siteMedia } from "../../media/siteMedia";
import InvolvementFormPage from "../involvement/InvolvementFormPage";
import { COPY } from "./content/ContactContent";
import { contactTypes } from "./api";
import ContactForm from "./ContactForm";

const photos = { topLeft: siteMedia.homeSlideshow[0], bottomRight: siteMedia.communityCulture[1] };

export default function Contact({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const [params] = useSearchParams();
  const category = contactTypes.find(type => type === params.get("type"));

  // Category links from Donate, Events and Programs go straight to the form.
  useEffect(() => {
    if (!category) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById("contact-form")?.scrollIntoView({ behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [category]);

  return <InvolvementFormPage
    heading={copy.title}
    introduction={<><p>{copy.description}</p><p>{copy.categories}</p></>}
    photos={photos}
    action={copy.action}
    formId="contact-form"
  >
    <ContactForm key={category} initialType={category} lang={lang} />
  </InvolvementFormPage>;
}
