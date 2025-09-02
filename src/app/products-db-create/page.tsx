"use client";

import { FormState, createProducts } from "@/actions/products";
import { useActionState } from "react";

export default function AddProductPage() {
  const initialState: FormState = {
    errors: {},
  };

  const [state, formAction, isPending] = useActionState(
    createProducts,
    initialState
  );

  return (
    <>
      <form action={formAction} className="m-10 flex flex-col gap-5">
        <div>
          <p>title</p>
          <input className="border border-white" name="title" type="text" />
          {state.errors.title && (
            <p className="text-red-500">{state.errors.title}</p>
          )}
        </div>

        <div>
          <p>price</p>
          <input className="border border-white" name="price" type="text" />
          {state.errors.price && (
            <p className="text-red-500">{state.errors.price}</p>
          )}
        </div>

        <div>
          <p>description</p>
          <input
            className="border border-white"
            name="description"
            type="text"
          />
          {state.errors.description && (
            <p className="text-red-500">{state.errors.description}</p>
          )}
        </div>
        <button
          disabled={isPending}
          type="submit"
          className="w-max bg-green-600 p-2 rounded-sm"
        >
          create product
        </button>
        {/* <Submit /> */}
      </form>
    </>
  );
}
