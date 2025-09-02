"use client";

import { useActionState } from "react";
import { IProduct } from "../page";
import { editProducts, FormState } from "@/actions/products";

interface Props {
  product: IProduct;
}

export const EditProduct = ({ product }: Props) => {
  const initialState: FormState = {
    errors: {},
  };

  const editProductWidthId = editProducts.bind(null, product.id);

  const [state, formAction, isPending] = useActionState(
    editProductWidthId,
    initialState
  );

  return (
    <form action={formAction} className="m-10 flex flex-col gap-5">
      <div>
        <p>title</p>
        <input
          defaultValue={product.title}
          className="border border-white"
          name="title"
          type="text"
        />
        {state.errors.title && (
          <p className="text-red-500">{state.errors.title}</p>
        )}
      </div>

      <div>
        <p>price</p>
        <input
          defaultValue={product.price}
          className="border border-white"
          name="price"
          type="text"
        />
        {state.errors.price && (
          <p className="text-red-500">{state.errors.price}</p>
        )}
      </div>

      <div>
        <p>description</p>
        <input
          defaultValue={product.price}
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
    </form>
  );
};
