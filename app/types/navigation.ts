export interface NavItem {
  key: string;
  icon: string;
  to?: string;
  badge?: number;
}

export interface NavGroup {
  key?: string;
  items: NavItem[];
}
