import { useFormFeedback } from "../../../components/workspace/useFormFeedback";
import axios from "axios";
import { useRef, useState } from "react";

import { changeName } from "../api/accountApi";

import type { ChangeNameFormData } from "../types/accountTypes";

interface UseChangeNameOptions {
  invalidNameMessage: string;
  genericErrorMessage: string;
}

export function useChangeName({
  invalidNameMessage,
  genericErrorMessage,
}: UseChangeNameOptions) {
  const [loading, setLoading] = useState(false);

  const feedback = useFormFeedback();
  const lock = useRef(false);

  const [success, setSuccess] = useState(false);

  const submit = async (form: ChangeNameFormData): Promise<boolean> => {
    if (lock.current) return false;
    feedback.clear();
    setSuccess(false);

    const firstName = form.firstName.trim();

    const lastName = form.lastName.trim();

    if (firstName.length === 0 || lastName.length === 0) {
      feedback.fail(invalidNameMessage, firstName.length === 0 ? '[name="firstName"]' : '[name="lastName"]');

      return false;
    }

    lock.current = true;
    setLoading(true);

    try {
      await changeName({
        firstName,
        lastName,
      });

      setSuccess(true);

      return true;
    } catch (err) {
      if (axios.isAxiosError(err)) {
        feedback.fail(genericErrorMessage);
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
