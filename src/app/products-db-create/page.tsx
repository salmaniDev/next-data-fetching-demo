import { Submit } from "@/components/submit";
import { addProduct } from "@/prisma-db";
import { redirect } from "next/navigation";

export default function AddProductPage() {
  const createProducts = async (formData: FormData) => {
    "use server";

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const price = formData.get("price") as string;

    addProduct(title, parseInt(price), description);

    redirect("/products-db");
  };

  return (
    <>
      <form action={createProducts} className="m-10 flex flex-col gap-5">
        <div>
          <p>title</p>
          <input className="border border-white" name="title" type="text" />
        </div>

        <div>
          <p>price</p>
          <input className="border border-white" name="price" type="text" />
        </div>

        <div>
          <p>description</p>
          <input
            className="border border-white"
            name="description"
            type="text"
          />
        </div>
        <Submit />
      </form>
    </>
  );
}
