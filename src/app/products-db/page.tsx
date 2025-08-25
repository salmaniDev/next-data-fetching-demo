import { getProducts } from "@/prisma-db";

interface IProduct {
  id: number;
  title: string;
  price: number;
  description: string | null;
}

export default async function ProductsDBPage() {
  const products: IProduct[] = await getProducts();

  return (
    <>
      <ul className="p-4 bg-white shadow-md rounded-lg text-gray-700 flex gap-2.5 flex-col">
        {products.map((product) => {
          return (
            <li key={product.id}>
              <h2>{product.title}</h2>
              <p>{product.description}</p>
              <p className="bg-green-700 p-2 text-white w-max rounded-sm">{product.price}</p>
            </li>
          );
        })}
      </ul>
    </>
  );
}
