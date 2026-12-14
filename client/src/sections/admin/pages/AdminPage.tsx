import { Navigate } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";
import { useLanguage } from "../../../context/useLanguage";
import Header from "../../../components/navigation/SiteHeader";
import { SessionState, WorkspaceShell } from "../../../components/workspace/WorkspaceShell";
import AdminDashboard from "../AdminDashboard";

export default function AdminPage() {
  const { user, loading, sessionError, refreshAuth } = useAuth();
  const { lang, setLang } = useLanguage();
  if (!loading && !sessionError && (!user || user.role !== "ADMIN")) return <Navigate to="/" replace />;
  return <>
    <Header lang={lang} setLang={setLang} />
    {loading || (sessionError && !user) ? <WorkspaceShell title={lang === "mn" ? "Удирдлага" : "Administration"} headerContext={lang === "mn" ? "Этүгэний админы хувьд та олон нийтэд вэбсайтаар харагдах хөтөлбөр, арга хэмжээг үүсгэж, удирдах боломжтой. Мэдээллийг шинэчилж, бүртгэлийг хянаж, бүх зүйл бэлэн болсон үед нийтлээрэй." : "As an Etugen admin, you can create and manage the programs and events our community sees on the website. Update the details, keep track of registrations, and publish when everything is ready to share."} wide>
      <SessionState lang={lang} error={sessionError} retry={refreshAuth} />
    </WorkspaceShell> : user?.role === "ADMIN" ? <AdminDashboard /> : <Navigate to="/" replace />}
  </>;
}
