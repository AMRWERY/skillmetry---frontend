declare module "#app" {
  interface PageMeta {
    /** i18n keys of the breadcrumb trail; route params are passed to each. */
    crumbs?: string[];
  }
}

export {};
