import type { StaffUser, UserChange, UserRole, UserStatus } from "@skillmetry/core/types/admin";
import { staffUsers } from "~/mocks/user.mock";

export const useUserStore = defineStore("user", () => {
  const users = ref<StaffUser[]>(structuredClone(staffUsers));

  const invite = (input: { name: string; email: string; role: UserRole }) => {
    if (inviteIssues(input, users.value).length) return false;
    const email = input.email.trim().toLowerCase();
    users.value.push({
      id: `U-${Date.now()}`,
      name: input.name.trim(),
      email,
      role: input.role,
      status: "active",
      invite: "pending",
    });
    useAuditStore().record("invited", "user", email);
    return true;
  };

  const change = (id: string, patch: UserChange) => {
    const user = users.value.find((item) => item.id === id);
    if (!user) return null;
    const refusal = userGuard(users.value, id, patch, useAuthStore().user.id);
    if (refusal) return refusal;
    const action = patch.role ? "roleChanged" : patch.status === "active" ? "reactivated" : "deactivated";
    useAuditStore().record(action, "user", user.name, { role: user.role, status: user.status }, {
      role: user.role,
      status: user.status,
      ...patch,
    });
    Object.assign(user, patch);
    return null;
  };

  const changeRole = (id: string, role: UserRole) => change(id, { role });
  const setStatus = (id: string, status: UserStatus) => change(id, { status });

  const resendInvite = (id: string) => {
    const user = users.value.find((item) => item.id === id);
    if (!user || user.invite === "accepted") return false;
    user.invite = "pending";
    useAuditStore().record("inviteResent", "user", user.email);
    return true;
  };

  return { users, invite, changeRole, setStatus, resendInvite };
});
