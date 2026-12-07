import { AnimatePresence } from "framer-motion";
import { useState } from "react";

import { ChangeEmailForm } from "./ChangeEmailForm";
import { ChangePasswordForm } from "./ChangePasswordForm";

interface SecurityCopy {
  title: string;

  email: string;

  changeEmail: string;
  changePassword: string;

  newEmail: string;
  confirmEmail: string;

  currentPassword: string;
  newPassword: string;
  confirmPassword: string;

  changingEmail: string;
  changingPassword: string;

  emailSuccess: string;
  passwordSuccess: string;

  emailMismatch: string;
  invalidEmail: string;

  passwordMismatch: string;
  weakPassword: string;
  incorrectPassword: string;

  genericError: string;

  show: string;
  hide: string;

  cancel: string;
}

interface SecuritySectionProps {
  email: string;
  copy: SecurityCopy;
}

export function SecuritySection({ email, copy }: SecuritySectionProps) {
  const [editingEmail, setEditingEmail] = useState(false);

  const [editingPassword, setEditingPassword] = useState(false);

  return (
    <section className="workspace-panel p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-[#27301d]">{copy.title}</h2>

      <div className="mt-4 divide-y divide-[#27301d]/10">
        <div className="py-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[#667056]">{copy.email}</p>

              <p className="mt-1 break-all text-sm font-medium text-[#27301d]">{email}</p>
            </div>

            {!editingEmail && (
              <button
                type="button"
                onClick={() => {
                  setEditingEmail(true);
                  setEditingPassword(false);
                }}
                className="workspace-button-secondary account-action"
              >
                {copy.changeEmail}
              </button>
            )}
          </div>

          <AnimatePresence initial={false}>{editingEmail && (
              <ChangeEmailForm
                copy={copy}
                onCancel={() => setEditingEmail(false)}
              />
          )}</AnimatePresence>
        </div>

        <div className="py-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-medium text-[#667056]">
              {copy.changePassword}
            </p>

            {!editingPassword && (
              <button
                type="button"
                onClick={() => {
                  setEditingPassword(true);
                  setEditingEmail(false);
                }}
                className="workspace-button-secondary account-action"
              >
                {copy.changePassword}
              </button>
            )}
          </div>

          <AnimatePresence initial={false}>{editingPassword && (
              <ChangePasswordForm
                copy={copy}
                onCancel={() => setEditingPassword(false)}
              />
          )}</AnimatePresence>
        </div>
      </div>
    </section>
  );
}
