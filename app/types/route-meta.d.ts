declare module "#app" {
  interface PageMeta {
    /** i18n keys of the breadcrumb trail; route params are passed to each. */
    crumbs?: string[];
    /** Last crumb when it is data (a name), not a translation key. */
    crumbTitle?: string;
  }
}

export {};
