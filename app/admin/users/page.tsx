import { disableUserAction } from "@/lib/actions/admin";
import { SubmitButton } from "@/components/ui/submit-button";
import { getState } from "@/lib/db/store";

export const metadata = { title: "Users" };

export default function AdminUsers() {
  const users = getState().users;
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Users</h1>
      <div className="mt-8 space-y-3">
        {users.map((user) => (
          <div key={user.id} className="flex flex-col gap-3 border border-silver bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-navy">{user.fullName}</p>
              <p className="break-all text-[13px] text-slate">
                {user.email} · {user.roles.join(", ")} · {user.status}
              </p>
            </div>
            {!user.roles.includes("admin") ? (
              <form action={disableUserAction}>
                <input type="hidden" name="userId" value={user.id} />
                <SubmitButton variant="danger">{user.status === "disabled" ? "Enable" : "Disable"}</SubmitButton>
              </form>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
