import { Navigate } from "react-router-dom";
import { HistorySection } from "./components/HistorySection";
import { ProfileSection } from "./components/ProfileSection";
import { SecuritySection } from "./components/SecuritySection";
import { accountCopy } from "./content/accountCopy";
import { useAuth } from "../auth/hooks/useAuth";
import { WorkspaceShell, SessionState } from "../../components/workspace/WorkspaceShell";

export default function AccountMain({ lang }: { lang: "en" | "mn" }) {
  const { user, loading, sessionError, refreshAuth } = useAuth();
  const copy = accountCopy[lang];
  if (!loading && !sessionError && !user) return <Navigate to="/auth/login" replace />;
  return <WorkspaceShell title={copy.title} description={copy.subtitle}>

    {loading || !user ? <SessionState lang={lang} error={sessionError} retry={refreshAuth} /> : <div className="space-y-5">

      <div className="grid items-stretch gap-5 lg:grid-cols-2">

        <ProfileSection user={user} copy={copy.profile} onUserChanged={() => void refreshAuth()} />

        <SecuritySection email={user.email} copy={copy.security} />

      </div>

      <HistorySection copy={copy.history} />

    </div>}

  </WorkspaceShell>;
}
