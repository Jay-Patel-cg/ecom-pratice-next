import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/services/product.service";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id, true);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/products"
          className="text-xs font-semibold text-[#777B5A] hover:underline"
        >
          &larr; Back to Garments
        </Link>
        <h1 className="font-display mt-1 text-3xl font-normal text-[#222222]">
          Edit Garment: {product.name}
        </h1>
      </div>
      <ProductForm initialData={product} />
    </div>
  );
}
