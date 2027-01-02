import type { NotificationSettings } from "@skillmetry/core/types/admin";

export const useSettingsStore = defineStore("settings", () => {
  const organization = ref("Acme Engineering");
  const notifications = ref<NotificationSettings>({
    assignment: true,
    review: true,
    feedback: true,
    dueDate: false,
  });

  const save = (input: { organization: string; notifications: NotificationSettings }) => {
    const name = input.organization.trim();
    if (!name) return false;
    useAuditStore().record(
      "updated",
      "settings",
      "Organization",
      { organization: organization.value, ...notifications.value },
      { organization: name, ...input.notifications },
    );
    organization.value = name;
    notifications.value = { ...input.notifications };
    return true;
  };

  return { organization, notifications, save };
});
