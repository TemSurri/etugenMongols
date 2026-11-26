import { useState } from "react";
import { useLanguage } from "../../../context/useLanguage";

import { ChangeNameForm } from "./ChangeNameForm";

import type { AccountUser } from "../types/accountTypes";

interface ProfileCopy {
  title: string;

  firstName: string;
  lastName: string;
  email: string;
  memberSince: string;
  emailStatus: string;

  verified: string;
  notVerified: string;

  editName: string;

  save: string;
  cancel: string;

  changingName: string;
  nameSuccess: string;

  invalidName: string;
  genericError: string;
}

interface ProfileSectionProps {
  user: AccountUser;
  copy: ProfileCopy;

  onUserChanged?: () => void;
}

export function ProfileSection({
  user,
  copy,
  onUserChanged,
}: ProfileSectionProps) {
  const [editingName, setEditingName] = useState(false);
  const [saved, setSaved] = useState(false);
  const { lang } = useLanguage();

  const createdDate = new Date(user.createdAt).toLocaleDateString(lang === "mn" ? "mn-MN" : "en-CA", { year: "numeric", month: "short", day: "numeric" });

  return (
    <section className="workspace-panel p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-[#27301d]">{copy.title}</h2>

        {!editingName && (
          <button
            type="button"
            onClick={() => { setEditingName(true); setSaved(false); }}
            className="rounded-lg border border-[#27301d]/20 px-4 py-2 text-sm font-medium text-[#27301d] transition hover:bg-[#27301d] hover:text-white"
          >
            {copy.editName}
          </button>
        )}
      </div>

      {saved && <p role="status" className="mt-4 rounded-lg bg-[#e7eddc] px-3 py-2 text-sm text-[#3b5128]">{copy.nameSuccess}</p>}
      {editingName ? (
        <ChangeNameForm
          firstName={user.firstName}
          lastName={user.lastName}
          copy={copy}
          onCancel={() => setEditingName(false)}
          onSuccess={() => {
            onUserChanged?.();
            setEditingName(false);
            setSaved(true);
          }}
        />
      ) : (
        <div className="mt-4 divide-y divide-[#27301d]/10">
          <ProfileRow label={copy.firstName} value={user.firstName} />

          <ProfileRow label={copy.lastName} value={user.lastName} />

          <ProfileRow label={copy.email} value={user.email} />

          <ProfileRow label={copy.memberSince} value={createdDate} />

          <ProfileRow
            label={copy.emailStatus}
            value={user.verified ? copy.verified : copy.notVerified}
          />
        </div>
      )}
    </section>
  );
}

interface ProfileRowProps {
  label: string;
  value: string;
}

function ProfileRow({ label, value }: ProfileRowProps) {
  return (
    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm font-medium text-[#667056]">{label}</span>

      <span className="break-words text-sm font-medium text-[#27301d]">{value}</span>
    </div>
  );
}
