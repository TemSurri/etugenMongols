import Footer from "../../../components/navigation/SiteFooter";
import Header from "../../../components/navigation/SiteHeader";
import { useLanguage } from "../../../context/useLanguage";
import Contact from "../Contact";

export default function ContactPage() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="contact-page-shell">
      <Header lang={lang} setLang={setLang} />
      <Contact lang={lang} />
      <Footer />
    </div>
  );
}
