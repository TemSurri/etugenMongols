import { RequestLabel } from "../../../components/RequestLabel";
import { WorkspaceDialog } from "../../../components/workspace/WorkspaceDialog";
import { useLanguage } from "../../../context/useLanguage";
import { useId, useState, type FormEvent } from "react";

import { useChangeEmail } from "../hooks/useChangeEmail";

interface SecurityCopy {
  newEmail: string;
  confirmEmail: string;

  changeEmail: string;
  changingEmail: string;

  emailSuccess: string;

  emailMismatch: string;
  invalidEmail: string;
  genericError: string;

  cancel: string;
}

interface ChangeEmailFormProps {
  copy: SecurityCopy;
  onCancel: () => void;
}

export function ChangeEmailForm({ copy, onCancel }: ChangeEmailFormProps) {
  const formId = useId();
  const { lang } = useLanguage();
  const [newEmail, setNewEmail] = useState("");

  const [confirmEmail, setConfirmEmail] = useState("");

  const { submit, loading, error, success, feedback: { formRef, errorRef, clear, validate } } = useChangeEmail({
    emailMismatchMessage: copy.emailMismatch,

    invalidEmailMessage: copy.invalidEmail,

    genericErrorMessage: copy.genericError,
    emailInUseMessage: lang === "mn" ? "Энэ и-мэйл хаяг бүртгэлтэй байна." : "That email address is already in use.",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clear();
    if (!validate()) return;

    const requested = await submit({
      newEmail,
      confirmEmail,
    });

    if (requested) {
      setNewEmail("");
      setConfirmEmail("");
    }
  }

  return (
    <WorkspaceDialog title={copy.changeEmail} lang={lang} busy={loading} onClose={onCancel} error={error} errorRef={errorRef} actions={
      <div className="flex flex-wrap justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="workspace-button-secondary"
        >
          {copy.cancel}
        </button>

        <button
          type="submit"
          form={formId}
          disabled={loading}
          className="workspace-button"
        >
          <RequestLabel busy={loading} pending={copy.changingEmail} idle={copy.changeEmail} />
        </button>


      </div>
    }>
    <form ref={formRef} id={formId} noValidate onInput={clear} onSubmit={handleSubmit} className="space-y-4">
      <EmailField
        name="newEmail"
        label={copy.newEmail}
        value={newEmail}
        onChange={setNewEmail}
        disabled={loading}
      />

      <EmailField
        name="confirmEmail"
        label={copy.confirmEmail}
        value={confirmEmail}
        onChange={setConfirmEmail}
        disabled={loading}
      />

      {success && (
        <p className="text-sm font-medium text-green-700">
          {copy.emailSuccess}
        </p>
      )}


    </form>
    </WorkspaceDialog>
  );
}

interface EmailFieldProps {
  name: string;
  label: string;
  value: string;

  onChange: (value: string) => void;

  disabled: boolean;
}

function EmailField({
  name, label, value, onChange, disabled }: EmailFieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-[#27301d]">
        {label}
      </span>

      <input
          name={name}
        type="email"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="email"
        disabled={disabled}
        required
        className="
                    w-full
                    rounded-lg
                    border
                    border-[#27301d]/20
                    px-3
                    py-2
                    outline-none
                    transition
                    focus:border-[#27301d]/50
                    focus:ring-2
                    focus:ring-[#27301d]/10
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                "
      />
    </label>
  );
}
