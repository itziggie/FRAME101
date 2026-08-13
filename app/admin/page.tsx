import { analyticsSnapshot } from "@/lib/db/queries";

export const metadata = { title: "Admin" };

export default function AdminHome() {
  const stats = analyticsSnapshot();
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Marketplace</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(stats).map(([key, value]) => (
          <div key={key} className="border border-silver bg-white p-5">
            <p className="font-display text-3xl text-navy">{value}</p>
            <p className="mt-1 text-[13px] capitalize text-slate">{key.replace(/([A-Z])/g, " $1")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
