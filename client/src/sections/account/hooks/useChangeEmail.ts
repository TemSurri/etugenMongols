import { useFormFeedback } from "../../../components/workspace/useFormFeedback";
import axios from "axios";
import { useRef, useState } from "react";

import { changeEmail } from "../api/accountApi";

import type { ChangeEmailFormData } from "../types/accountTypes";

interface UseChangeEmailOptions {
  emailMismatchMessage: string;
  invalidEmailMessage: string;
  genericErrorMessage: string;
  emailInUseMessage: string;
}

export function useChangeEmail({
  emailMismatchMessage,
  invalidEmailMessage,
  genericErrorMessage,
  emailInUseMessage,
}: UseChangeEmailOptions) {
  const [loading, setLoading] = useState(false);

  const feedback = useFormFeedback();
  const lock = useRef(false);

  const [success, setSuccess] = useState(false);

  async function submit(form: ChangeEmailFormData): Promise<boolean> {
    if (lock.current) return false;
    feedback.clear();
    setSuccess(false);

    const newEmail = form.newEmail.trim().toLowerCase();

    const confirmEmail = form.confirmEmail.trim().toLowerCase();

    if (!newEmail || !confirmEmail) {
      feedback.fail(invalidEmailMessage, '[name="newEmail"]');

      return false;
    }

    if (newEmail !== confirmEmail) {
      feedback.fail(emailMismatchMessage, '[name="confirmEmail"]');

      return false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(newEmail)) {
      feedback.fail(invalidEmailMessage, '[name="newEmail"]');

      return false;
    }

    lock.current = true;
    setLoading(true);

    try {
      await changeEmail({
        newEmail,
      });

      setSuccess(true);

      return true;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 409) {
        feedback.fail(emailInUseMessage, '[name="newEmail"]');

        return false;
      }

      feedback.fail(genericErrorMessage);

      return false;
    } finally {
      lock.current = false;
      setLoading(false);
    }
  }

  return {
    submit,
    loading,
    error: feedback.error,
    feedback,
    success,
  };
}
