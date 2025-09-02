"use server"

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import { addProduct, deleteProduct, updateProduct } from "@/prisma-db";

type Errors = {
    title?: string;
    description?: string;
    price?: string;
};

export type FormState = {
    errors: Errors;
};

export const createProducts = async (prevState: FormState, formData: FormData) => {
    "use server";

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const price = formData.get("price") as string;

    const errors: Errors = {};

    if (!title) errors.title = "Title is Required";

    if (!description) errors.description = "Description is Required";

    if (!price) errors.price = "Price is Required";

    if (Object.keys(errors).length > 0) return { errors };

    addProduct(title, parseInt(price), description);

    redirect("/products-db");
};

export const editProducts = async (id: number, prevState: FormState, formData: FormData) => {
    "use server";

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const price = formData.get("price") as string;


    const errors: Errors = {};

    if (!title) errors.title = "Title is Required";

    if (!description) errors.description = "Description is Required";

    if (!price) errors.price = "Price is Required";

    if (Object.keys(errors).length > 0) return { errors };

    updateProduct(id, title, parseInt(price), description);

    redirect("/products-db");
};


export const removeProduct = async (id: number) => {
    await deleteProduct(id)

    revalidatePath("/products-db")
}