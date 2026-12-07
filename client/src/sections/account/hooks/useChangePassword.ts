import { useFormFeedback } from "../../../components/workspace/useFormFeedback";
import axios from "axios";
import { useRef, useState } from "react";
import { isValidPassword } from "../utils/isValidPassword";

import { changePassword } from "../api/accountApi";

import type { ChangePasswordFormData } from "../types/accountTypes";

interface UseChangePasswordOptions {
  passwordMismatchMessage: string;
  weakPasswordMessage: string;
  incorrectPasswordMessage: string;
  genericErrorMessage: string;
}

export function useChangePassword({
  passwordMismatchMessage,
  weakPasswordMessage,
  incorrectPasswordMessage,
  genericErrorMessage,
}: UseChangePasswordOptions) {
  const [loading, setLoading] = useState(false);

  const feedback = useFormFeedback();
  const lock = useRef(false);

  const [success, setSuccess] = useState(false);

  const submit = async (form: ChangePasswordFormData): Promise<boolean> => {
    if (lock.current) return false;
    feedback.clear();
    setSuccess(false);

    if (form.newPassword !== form.confirmPassword) {
      feedback.fail(passwordMismatchMessage, '[name="confirmPassword"]');

      return false;
    }

    if (!isValidPassword(form.newPassword)) {
      feedback.fail(weakPasswordMessage, '[name="newPassword"]');

      return false;
    }

    lock.current = true;
    setLoading(true);

    try {
      await changePassword({
        currentPassword: form.currentPassword,

        newPassword: form.newPassword,
      });

      setSuccess(true);

      return true;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 400) {
        feedback.fail(incorrectPasswordMessage, '[name="currentPassword"]');
      } else {
        feedback.fail(genericErrorMessage);
      }

      return false;
    } finally {
      lock.current = false;
      setLoading(false);
    }
  };

  return {
    submit,
    loading,
    error: feedback.error,
    feedback,
    success,
  };
}
