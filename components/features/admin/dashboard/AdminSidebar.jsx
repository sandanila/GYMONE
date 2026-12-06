import Link from "next/link";

import {
  LayoutDashboard,
  Users,
  CreditCard,
  ClipboardCheck,
  FileBarChart,
  Settings,
  Dumbbell,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Members", href: "/admin/members", icon: Users },
  { label: "Membership Plans", href: "/admin/plans", icon: Dumbbell },
  { label: "Memberships", href: "/admin/memberships", icon: Users },
  { label: "Payments", href: "/admin/payments", icon: CreditCard },
  { label: "Attendance", href: "/admin/attendance", icon: ClipboardCheck },
  { label: "Reports", href: "/admin/reports", icon: FileBarChart },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

function AdminSidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-5">
      
      {/* Sidebar branding */}
      <h2 className="text-2xl font-bold">
        GYMONE
      </h2>

      <p className="mt-2 text-sm text-slate-400">
        Admin Panel
      </p>

      {/* Main Navigation */}
      <nav className="mt-10 space-y-3">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-slate-700"
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export default AdminSidebar;
