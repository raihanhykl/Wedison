import {
  LayoutDashboard, Newspaper, FileText, Share2, Tags, Images, MapPin, Users, ScrollText, Settings, Gauge,
  ChartColumnBig, CalendarCheck, MessageSquareText, CalendarDays, Briefcase, Building2, Contact, LayoutGrid, BadgeDollarSign, Megaphone, Store, type LucideIcon,
} from "lucide-react";
import type { Module } from "@/lib/admin/permissions";

/** `module`: the item is shown only to roles with access to it (see lib/admin/permissions.ts). */
export type NavItem = { title: string; href: string; icon: LucideIcon; module?: Module; badge?: string };
export type NavGroup = { label: string; items: NavItem[] };

export const NAV: NavGroup[] = [
  {
    label: "Overview",
    items: [{ title: "Dashboard", href: "/admin", icon: LayoutDashboard, module: "dashboard" }],
  },
  {
    label: "CMS · Media Center",
    items: [
      { title: "Articles", href: "/admin/cms/articles", icon: FileText, module: "cms" },
      { title: "Press Coverage", href: "/admin/cms/press", icon: Newspaper, module: "cms" },
      { title: "Social Media", href: "/admin/cms/social", icon: Share2, module: "cms" },
      { title: "Topics & Tags", href: "/admin/cms/topics", icon: Tags, module: "cms" },
      { title: "Media Library", href: "/admin/cms/media", icon: Images, module: "cms" },
      { title: "SEO & AI Readiness", href: "/admin/seo", icon: Gauge, module: "cms" },
    ],
  },
  {
    label: "SuperCharge",
    items: [{ title: "Stations", href: "/admin/supercharge/stations", icon: MapPin, module: "supercharge" }],
  },
  {
    label: "Pricing",
    items: [{ title: "Prices & Schemes", href: "/admin/pricing", icon: BadgeDollarSign, module: "pricing" }],
  },
  {
    label: "Leads",
    items: [
      { title: "Overview", href: "/admin/leads", icon: ChartColumnBig, module: "leads" },
      { title: "Bookings", href: "/admin/leads/bookings", icon: CalendarCheck, module: "leads" },
      { title: "Contact Messages", href: "/admin/leads/contacts", icon: MessageSquareText, module: "leads" },
      { title: "Calendar", href: "/admin/leads/calendar", icon: CalendarDays, module: "leads" },
    ],
  },
  {
    label: "Showrooms",
    items: [
      { title: "Locations", href: "/admin/showrooms", icon: Store, module: "showrooms" },
      { title: "Opening Teasers", href: "/admin/teasers", icon: Megaphone, module: "teasers" },
    ],
  },
  {
    label: "HR · Careers",
    items: [
      { title: "Overview", href: "/admin/hr", icon: LayoutGrid, module: "hr" },
      { title: "Job Openings", href: "/admin/hr/jobs", icon: Briefcase, module: "hr" },
      { title: "Divisions & Locations", href: "/admin/hr/structure", icon: Building2, module: "hr" },
      { title: "HR Contact & Settings", href: "/admin/hr/settings", icon: Contact, module: "hr" },
    ],
  },
  {
    label: "System",
    items: [
      { title: "Users & Roles", href: "/admin/users", icon: Users, module: "users" },
      { title: "Activity Log", href: "/admin/activity", icon: ScrollText, module: "activity" },
      { title: "My Account", href: "/admin/settings", icon: Settings },
    ],
  },
];

/**
 * Breadcrumb label for a full path, taken from the menu so a crumb always matches the sidebar
 * (e.g. /admin/hr/settings = "HR Contact & Settings", /admin/settings = "My Account").
 * Group overview pages ("Overview") and the root keep their segment label (HR, Leads, Admin).
 */
export const PATH_LABEL: Record<string, string> = Object.fromEntries(
  NAV.flatMap((g) => g.items)
    .filter((i) => i.href !== "/admin" && i.title !== "Overview")
    .map((i) => [i.href, i.title]),
);
PATH_LABEL["/admin/showrooms"] = "Showroom Locations"; // "Locations" alone is ambiguous with HR locations

/** Breadcrumb label per path segment (fallback when the full path is not a menu item). */
export const SEGMENT_LABEL: Record<string, string> = {
  admin: "Admin",
  cms: "CMS",
  articles: "Articles",
  new: "New",
  press: "Press Coverage",
  social: "Social Media",
  topics: "Topics & Tags",
  media: "Media Library",
  seo: "SEO & AI Readiness",
  supercharge: "SuperCharge",
  stations: "Stations",
  pricing: "Prices & Schemes",
  leads: "Leads",
  bookings: "Bookings",
  contacts: "Contact Messages",
  calendar: "Calendar",
  users: "Users & Roles",
  roles: "Roles",
  activity: "Activity Log",
  settings: "My Account",
  hr: "HR",
  jobs: "Job Openings",
  structure: "Divisions & Locations",
  teasers: "Opening Teasers",
  showrooms: "Showroom Locations",
};

/**
 * Public page behind each admin module, used by the header's "View site" button.
 * Matched by longest prefix, so a detail page (e.g. /admin/hr/jobs/abc) opens its module's page.
 * Modules without a public page of their own (users, activity, account) fall back to the homepage.
 */
const SITE_PATHS: [adminPrefix: string, sitePath: string][] = [
  ["/admin/cms/articles", "/articles/"],
  ["/admin/cms", "/media-center/"],
  ["/admin/seo", "/media-center/"],
  ["/admin/supercharge", "/super-charge/locations/"],
  ["/admin/pricing", "/products/"],
  ["/admin/leads/contacts", "/corporate/contact/"],
  ["/admin/leads", "/showroom/"],
  ["/admin/showrooms", "/showroom/"],
  ["/admin/teasers", "/showroom/"],
  ["/admin/hr", "/career/"],
];

export const SITE_LOCALE = "id";

export function sitePathFor(adminPath: string): string {
  const match = SITE_PATHS.filter(([prefix]) => adminPath === prefix || adminPath.startsWith(`${prefix}/`))
    .sort((a, b) => b[0].length - a[0].length)[0];
  return `/${SITE_LOCALE}${match?.[1] ?? "/"}`;
}
