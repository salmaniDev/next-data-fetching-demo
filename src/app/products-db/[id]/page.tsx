import { getProduct } from "@/prisma-db";
import { EditProduct } from "./edit-product";
import { notFound } from "next/navigation";

export default async function UpdateProduct({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(parseInt(id));

  if (!product) notFound();

  return (
    <>
      <EditProduct product={product} />
    </>
  );
}
