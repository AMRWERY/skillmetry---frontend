<template>
  <div
    class="flex h-full flex-col overflow-hidden border-e border-border bg-sidebar"
  >
    <div
      class="relative shrink-0 transition-[height] duration-(--motion-slow) ease-(--ease-standard)"
      :class="collapsed ? 'h-28' : 'h-[68px]'"
    >
      <div class="flex items-center gap-3 px-5 pt-4">
        <img
          src="/svg/skillmetry-mark-animated.svg"
          alt=""
          class="size-9 shrink-0"
        />
        <div class="whitespace-nowrap" :class="fadeClass">
          <p class="font-bold leading-tight">{{ t("app.name") }}</p>
          <p class="text-[11px] font-semibold text-content-secondary">
            {{ t("app.tagline") }}
          </p>
        </div>
      </div>
      <button
        type="button"
        class="absolute hidden cursor-pointer rounded-md p-1 text-content-secondary transition-all duration-(--motion-slow) ease-(--ease-standard) hover:bg-surface-hover lg:flex"
        :class="collapsed ? 'start-6 top-[68px]' : 'start-[208px] top-5'"
        :aria-label="t(collapsed ? 'shell.expand' : 'shell.collapse')"
        :aria-expanded="!collapsed"
        @click="$emit('toggle')"
      >
        <Icon
          name="material-symbols:left-panel-close-outline"
          class="size-5 transition-transform duration-(--motion-slow) rtl:-scale-x-100"
          :class="{ 'rotate-180': collapsed }"
        />
      </button>
    </div>

    <nav
      class="flex-1 overflow-y-auto overflow-x-hidden px-3 pb-4"
      :aria-label="t('shell.mainNav')"
    >
      <div v-for="(group, index) in groups" :key="index">
        <div v-if="group.key" class="relative pb-1 pt-4">
          <p
            class="whitespace-nowrap px-3 text-[11px] font-bold uppercase tracking-wider text-content-secondary"
            :class="fadeClass"
          >
            {{ t(`nav.groups.${group.key}`) }}
          </p>
          <hr
            class="absolute inset-x-0 top-1/2 border-border transition-opacity duration-(--motion-slow)"
            :class="collapsed ? 'opacity-100' : 'opacity-0'"
            aria-hidden="true"
          />
        </div>
        <ul class="space-y-1">
          <li v-for="item in group.items" :key="item.key">
            <component
              :is="item.to ? NuxtLinkLocale : 'button'"
              v-bind="
                item.to
                  ? { to: item.to }
                  : { type: 'button', onClick: notBuilt }
              "
              class="motion-color flex min-h-9 w-full cursor-pointer items-center gap-3 rounded-lg px-4 text-[13px] font-semibold"
              :class="
                isActive(item)
                  ? 'bg-primary-soft text-on-primary-soft'
                  : 'text-content-secondary hover:bg-surface-hover'
              "
              :title="collapsed ? t(`nav.${item.key}`) : undefined"
            >
              <Icon
                :name="`material-symbols:${item.icon}`"
                class="size-5 shrink-0"
              />
              <span
                class="flex-1 whitespace-nowrap text-start"
                :class="fadeClass"
                >{{ t(`nav.${item.key}`) }}</span
              >
              <span
                v-if="item.badge"
                class="sm-num rounded-full bg-primary-soft px-2 text-[11px] text-on-primary-soft"
                :class="fadeClass"
              >
                {{ item.badge }}
              </span>
            </component>
          </li>
        </ul>
      </div>
    </nav>

    <p
      class="flex items-center gap-2 whitespace-nowrap border-t border-border p-4 ps-8 text-xs text-content-secondary"
    >
      <span
        class="size-2 shrink-0 rounded-full bg-success"
        aria-hidden="true"
      />
      <span :class="fadeClass">{{ settings.organization || t("app.tagline") }}</span>
    </p>
  </div>
</template>

<script lang="ts" setup>
import { NuxtLinkLocale } from "#components";
import type { NavGroup, NavItem } from "~/types/system/navigation";

const { t } = useI18n();

const props = defineProps<{ collapsed: boolean }>();

defineEmits<{ toggle: [] }>();

const route = useRoute();
const { notBuilt } = useToastStore();

const reviews = useReviewStore();
const passwords = usePasswordRequestStore();
onMounted(passwords.load);
onMounted(reviews.load);
const settings = useSettingsStore();
onMounted(settings.load);

const groups = computed<NavGroup[]>(() => [
  {
    items: [
      { key: "overview", icon: "dashboard-outline", to: "/staff" },
      { key: "trainees", icon: "group-outline", to: "/staff/trainees" },
    ],
  },
  {
    key: "assessments",
    items: [
      { key: "questionBank", icon: "quiz-outline", to: "/staff/questions" },
      {
        key: "assessmentBuilder",
        icon: "edit-document-outline",
        to: "/staff/assessments",
      },
      {
        key: "reviewQueue",
        icon: "fact-check-outline",
        to: "/staff/reviews",
        badge: reviews.waiting,
      },
    ],
  },
  {
    key: "growth",
    items: [
      { key: "courses", icon: "menu-book-outline", to: "/staff/courses" },
      { key: "skills", icon: "hub-outline", to: "/staff/skills" },
      { key: "roadmaps", icon: "route-outline", to: "/staff/roadmaps" },
      { key: "reports", icon: "bar-chart", to: "/staff/reports" },
    ],
  },
  {
    key: "administration",
    items: [
      {
        key: "passwordRequests",
        icon: "lock-reset",
        to: "/staff/password-requests",
        badge: passwords.requests.length,
      },
      { key: "auditLog", icon: "history", to: "/staff/audit" },
    ],
  },
]);

// Cohort pages sit under Overview, so it stays highlighted on them.
const isActive = (item: NavItem) => {
  if (!item.to) return false;
  const path = route.path.replace(/^\/(en|ar)/, "");
  if (item.to === "/staff")
    return path === "/staff" || path.startsWith("/staff/cohorts");
  return path.startsWith(item.to);
};

const fadeClass = computed(() => [
  "transition-opacity duration-(--motion-base) ease-(--ease-standard)",
  props.collapsed ? "opacity-0" : "opacity-100",
]);
</script>