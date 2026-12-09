import { Star } from "lucide-react";
import { connectToDatabase } from "@/lib/mongodb";
import { Review } from "@/models/Review";
import { AdminDeleteReviewButton } from "@/components/admin/AdminDeleteReviewButton";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  await connectToDatabase();
  const reviews = await Review.find()
    .populate("user", "name email")
    .populate("product", "name")
    .sort({ createdAt: -1 })
    .lean();

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-normal text-[#222222]">
        Customer Reviews
      </h1>

      <div className="overflow-x-auto rounded-lg border border-[#E5E0D5] bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E0D5] bg-[#F8F6F2] text-xs font-semibold uppercase text-[#6B6860]">
              <th className="px-4 py-3">Garment</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Rating</th>
              <th className="px-4 py-3">Comment</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F4F1EB]">
            {reviews.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-[#6B6860]"
                >
                  No reviews yet.
                </td>
              </tr>
            ) : (
              reviews.map((r) => {
                const prod = r.product as unknown as { name?: string } | null;
                const usr = r.user as unknown as {
                  name?: string;
                  email?: string;
                } | null;
                return (
                  <tr key={r._id.toString()} className="hover:bg-[#F8F6F2]">
                    <td className="px-4 py-3 font-medium text-[#222222]">
                      {prod?.name ?? "Deleted Garment"}
                    </td>
                    <td className="px-4 py-3 text-[#6B6860]">
                      {usr?.name ?? "User"} ({usr?.email ?? ""})
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#222222]">
                        <Star strokeWidth={1.5} className="h-3.5 w-3.5 fill-[#777B5A] text-[#777B5A]" />
                        {r.rating}
                      </span>
                    </td>
                    <td className="px-4 py-3 max-w-xs truncate text-[#6B6860]">
                      {r.comment}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#8C867B]">
                      {formatDate(r.createdAt)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <AdminDeleteReviewButton reviewId={r._id.toString()} />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
