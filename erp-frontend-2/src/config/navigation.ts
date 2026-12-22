import {
  BarChart3,
  BookOpen,
  Building2,
  CalendarCheck2,
  GraduationCap,
  LayoutDashboard,
  Settings,
  UserCog,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
  badge?: string;
  description?: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const NAVIGATION_SECTIONS: NavSection[] = [
  {
    title: "Asosiy",
    items: [
      {
        label: "Bosh sahifa",
        path: "/",
        icon: LayoutDashboard,
        description: "Umumiy ko'rsatkichlar va kunlik svodka",
      },
      {
        label: "Analitika",
        path: "/analytics",
        icon: BarChart3,
        description: "O'sish dinamikasi va filiallar statistikasi",
      },
    ],
  },
  {
    title: "O'quv jarayoni",
    items: [
      {
        label: "Talabalar",
        path: "/students",
        icon: GraduationCap,
        badge: "1,480",
        description: "Talabalar bazasi, status va balanslar",
      },
      {
        label: "Guruhlar",
        path: "/groups",
        icon: Users,
        badge: "64",
        description: "Faol va yangi ochilayotgan o'quv guruhlari",
      },
      {
        label: "Kurslar",
        path: "/courses",
        icon: BookOpen,
        description: "Yo'nalishlar, o'quv rejalari va narxlar",
      },
      {
        label: "Davomat va jadval",
        path: "/attendance",
        icon: CalendarCheck2,
        description: "Dars jadvali va kunlik davomat nazorati",
      },
    ],
  },
  {
    title: "Boshqaruv va Moliya",
    items: [
      {
        label: "Xodimlar",
        path: "/employees",
        icon: UserCog,
        description: "Ustozlar, menejerlar va rollar boshqaruvi",
      },
      {
        label: "Filiallar",
        path: "/branches",
        icon: Building2,
        description: "Markaz filiallari va manzillar",
      },
      {
        label: "Moliya va to'lovlar",
        path: "/finance",
        icon: Wallet,
        description: "Kirim-chiqim, talaba to'lovlari va ish haqi",
      },
    ],
  },
  {
    title: "Tizim",
    items: [
      {
        label: "Sozlamalar",
        path: "/settings",
        icon: Settings,
        description: "Tizim parametrlari va xavfsizlik sozlamalari",
      },
    ],
  },
];

export interface BranchOption {
  id: string;
  name: string;
  address: string;
}

export const BRANCH_OPTIONS: BranchOption[] = [
  { id: "all", name: "Barcha filiallar", address: "4 ta faol filial" },
  { id: "chilonzor", name: "Chilonzor filiali", address: "Qatortol ko'chasi, 28" },
  { id: "yunusobod", name: "Yunusobod filiali", address: "Amir Temur shoh ko'chasi, 108" },
  { id: "sergeli", name: "Sergeli filiali", address: "Yangi Sergeli yo'li, 14" },
];

export const getActiveNavItem = (pathname: string): NavItem | undefined => {
  for (const section of NAVIGATION_SECTIONS) {
    for (const item of section.items) {
      if (item.path === "/") {
        if (pathname === "/") return item;
      } else if (pathname === item.path || pathname.startsWith(`${item.path}/`)) {
        return item;
      }
    }
  }
  return undefined;
};
