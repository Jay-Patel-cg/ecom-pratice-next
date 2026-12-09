import { connectToDatabase } from "@/lib/mongodb";
import { User } from "@/models/User";
import { Order } from "@/models/Order";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  await connectToDatabase();
  const [users, orderCounts] = await Promise.all([
    User.find().sort({ createdAt: -1 }).lean(),
    Order.aggregate<{ _id: string; count: number }>([
      { $group: { _id: { $toString: "$user" }, count: { $sum: 1 } } },
    ]),
  ]);

  const countMap = new Map(orderCounts.map((o) => [o._id, o.count]));

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-normal text-[#222222]">Users</h1>
      <div className="overflow-x-auto rounded-lg border border-[#E5E0D5] bg-white">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E0D5] bg-[#F8F6F2] text-xs font-semibold uppercase text-[#6B6860]">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Joined</th>
              <th className="px-4 py-3">Orders</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F4F1EB]">
            {users.map((u) => (
              <tr key={u._id.toString()} className="hover:bg-[#F8F6F2]">
                <td className="px-4 py-3 font-medium text-[#222222]">
                  {u.name}
                </td>
                <td className="px-4 py-3 text-[#6B6860]">{u.email}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-sm px-2 py-0.5 text-[11px] font-medium ${
                      u.role === "ADMIN"
                        ? "bg-[#777B5A]/15 text-[#4E5238]"
                        : "bg-[#F4F1EB] text-[#6B6860]"
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-[#8C867B]">
                  {formatDate(u.createdAt)}
                </td>
                <td className="px-4 py-3 font-semibold text-[#222222]">
                  {countMap.get(u._id.toString()) ?? 0}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
