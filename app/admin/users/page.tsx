import { disableUserAction } from "@/lib/actions/admin";
import { Button } from "@/components/ui/button";
import { getState } from "@/lib/db/store";

export const metadata = { title: "Users" };

export default function AdminUsers() {
  const users = getState().users;
  return (
    <div>
      <h1 className="font-display text-4xl text-navy">Users</h1>
      <div className="mt-8 divide-y divide-silver border border-silver bg-white">
        {users.map((user) => (
          <div key={user.id} className="flex items-center justify-between p-4">
            <div>
              <p className="text-navy">{user.fullName}</p>
              <p className="text-[13px] text-slate">
                {user.email} · {user.roles.join(", ")} · {user.status}
              </p>
            </div>
            {!user.roles.includes("admin") ? (
              <form action={disableUserAction}>
                <input type="hidden" name="userId" value={user.id} />
                <Button type="submit" variant="danger">
                  {user.status === "disabled" ? "Enable" : "Disable"}
                </Button>
              </form>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
