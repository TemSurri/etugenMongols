import { Navigate } from "react-router-dom";
import { RegistrationsSection } from "./components/RegistrationsSection";
import { registrationsCopy } from "./content/registrationsCopy";
import { useAuth } from "../../auth/hooks/useAuth";
import { WorkspaceShell, SessionState } from "../../../components/workspace/WorkspaceShell";

export default function RegistrationsMain({ lang }: { lang: "en" | "mn" }) {
  const { user, loading, sessionError, refreshAuth } = useAuth();
  const copy = registrationsCopy[lang];
  if (!loading && !sessionError && !user) return <Navigate to="/auth/login" replace />;
  return <WorkspaceShell title={copy.title} description={copy.subtitle}>

    {loading || !user ? <SessionState lang={lang} error={sessionError} retry={refreshAuth} /> : <RegistrationsSection key={user.id} copy={copy.section} />}

  </WorkspaceShell>;
}
