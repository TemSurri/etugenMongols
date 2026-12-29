import { COPY, type Lang } from "./content/VolunteerMainContent";
import InvolvementFormPage from "./InvolvementFormPage";
import VolunteerForm from "./VolunteerForm";
import { involvementMedia } from "./media";

export default function Volunteer({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  return <InvolvementFormPage
    photos={involvementMedia.volunteer}
    heading={copy.heading}
    introduction={<><p>{copy.body}</p><p>{copy.profile}</p></>}
    action={copy.applyButton}
    formId="volunteer-opportunities"
  >
    <VolunteerForm lang={lang} />
  </InvolvementFormPage>;
}
