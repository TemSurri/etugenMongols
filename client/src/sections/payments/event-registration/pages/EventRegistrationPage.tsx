import { Link, useParams } from "react-router-dom";
import { useLanguage } from "../../../../context/useLanguage";

export default function EventRegistrationPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLanguage();
  return <main className="flex min-h-screen items-center justify-center bg-[#fffaf0] px-6 text-[#303824]">

    <section className="max-w-lg text-center">

      <h1 className="text-3xl font-semibold">
        {lang === "mn" ? "Цахим бүртгэл хараахан нээгдээгүй" : "Online registration is not available yet"}
      </h1>

      <p className="mt-4 text-sm leading-7 text-[#59604d]">
        {lang === "mn" ? "Арга хэмжээний мэдээллийг үзэх боломжтой." : "You can still view the event details."}
      </p>

      <Link className="mt-7 inline-block rounded-lg bg-[#303824] px-6 py-3 text-sm text-white" to={slug ? `/events/${slug}` : "/events"}>
        {lang === "mn" ? "Арга хэмжээ рүү буцах" : "Back to the event"}
      </Link>

    </section>

  </main>;
}
