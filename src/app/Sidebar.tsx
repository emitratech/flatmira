"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Users,
  ReceiptText,
  AlertTriangle,
  Banknote,
  Settings,
  HelpCircle,
  Plus
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Buildings", href: "/buildings", icon: Building2 },
    { label: "Tenants", href: "/tenants", icon: Users },
    { label: "Billing", href: "/billing", icon: ReceiptText },
    { label: "Issues", href: "/issues", icon: AlertTriangle },
    { label: "Expenses", href: "/expenses", icon: Banknote },
  ];

  const bottomNavItems = [
    { label: "Settings", href: "/settings", icon: Settings },
    { label: "Support", href: "/support", icon: HelpCircle },
  ];

  return (
    <aside className="w-[240px] bg-[#faf9f6] border-r border-[#dedbd6] flex flex-col h-screen sticky top-0">
      <div className="p-6 pb-2">
        <h1 className="text-2xl font-bold tracking-[-0.8px] text-[#111111] leading-tight">FlatMitra</h1>
        <p className="text-sm text-[#7b7b78] mt-1">Property Management</p>
      </div>

      <nav className="flex-1 mt-6 overflow-y-auto px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (pathname.startsWith('/tenants') && item.href === '/tenants');
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-[6px] text-[16px] font-medium transition-colors ${
                isActive
                  ? "bg-white text-brand text-[#4338CA] shadow-[inset_3px_0_0_0_#4338CA]"
                  : "text-[#52525b] hover:bg-[#f4f4f4] hover:text-[#111111]"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-[#4338CA]" : "text-[#71717a]"}`} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#dedbd6] space-y-1">
        {bottomNavItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-[6px] text-[16px] font-medium transition-colors ${
                isActive
                  ? "bg-white text-[#4338CA] shadow-[inset_3px_0_0_0_#4338CA]"
                  : "text-[#52525b] hover:bg-[#f4f4f4] hover:text-[#111111]"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-[#4338CA]" : "text-[#71717a]"}`} />
              {item.label}
            </Link>
          );
        })}

        <button className="w-full mt-4 flex items-center justify-center gap-2 bg-[#4338CA] text-white hover:bg-[#3730A3] transition-colors py-3 rounded-[4px] font-medium text-[15px] hover:scale-105 active:scale-95">
          <Plus className="w-4 h-4" />
          New Entry
        </button>
      </div>
    </aside>
  );
}
