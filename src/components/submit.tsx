"use client";

import { useFormStatus } from "react-dom";

export const Submit = () => {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      type="submit"
      className="w-max bg-green-600 p-2 rounded-sm"
    >
      create product
    </button>
  );
};
