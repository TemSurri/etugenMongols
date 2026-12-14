import { RequestLabel } from "../../../components/RequestLabel";
import { WorkspaceDialog } from "../../../components/workspace/WorkspaceDialog";
import { useLanguage } from "../../../context/useLanguage";
import { useId, useState, type FormEvent } from "react";

import { useChangeName } from "../hooks/useChangeName";

interface ProfileCopy {
  firstName: string;
  lastName: string;

  save: string;
  cancel: string;

  changingName: string;
  nameSuccess: string;

  invalidName: string;
  genericError: string;
}

interface ChangeNameFormProps {
  firstName: string;
  lastName: string;

  copy: ProfileCopy;

  onCancel: () => void;
  onSuccess?: () => void;
}

export function ChangeNameForm({
  firstName,
  lastName,
  copy,
  onCancel,
  onSuccess,
}: ChangeNameFormProps) {
  const formId = useId();
  const { lang } = useLanguage();
  const [newFirstName, setNewFirstName] = useState(firstName);

  const [newLastName, setNewLastName] = useState(lastName);

  const { submit, loading, error, success, feedback: { formRef, errorRef, clear, validate } } = useChangeName({
    invalidNameMessage: copy.invalidName,

    genericErrorMessage: copy.genericError,
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clear();
    if (!validate()) return;

    const changed = await submit({
      firstName: newFirstName,
      lastName: newLastName,
    });

    if (changed) {
      onSuccess?.();
    }
  };

  return (
    <WorkspaceDialog title={lang === "mn" ? "Нэр өөрчлөх" : "Edit name"} lang={lang} busy={loading} onClose={onCancel} error={error} errorRef={errorRef} actions={
      <div className="flex flex-wrap justify-end gap-2">
        <button
          type="button"
          disabled={loading}
          onClick={onCancel}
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
          <RequestLabel busy={loading} pending={copy.changingName} idle={copy.save} />
        </button>
      </div>
    }>
    <form ref={formRef} id={formId} noValidate onInput={clear} onSubmit={handleSubmit} className="space-y-4">
      <NameInput
        name="firstName"
        disabled={loading}
        label={copy.firstName}
        value={newFirstName}
        onChange={setNewFirstName}
        autoComplete="given-name"
      />

      <NameInput
        name="lastName"
        disabled={loading}
        label={copy.lastName}
        value={newLastName}
        onChange={setNewLastName}
        autoComplete="family-name"
      />

      {success && <p className="text-sm text-green-700">{copy.nameSuccess}</p>}


    </form>
    </WorkspaceDialog>
  );
}

interface NameInputProps {
  disabled: boolean;
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
}

function NameInput({ disabled, name, label, value, onChange, autoComplete }: NameInputProps) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-[#27301d]">
        {label}
      </span>

      <input
        name={name}
        disabled={disabled}
        required
        pattern=".*\S.*"
        type="text"
        value={value}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-[#27301d]/20 px-3 py-2 outline-none transition focus:border-[#27301d]/50 focus:ring-2 focus:ring-[#27301d]/10"
      />
    </label>
  );
}
