import { Building2 } from "lucide-react";

import type { NavItem } from "@/features/module-one/data/dashboard";

type AppSidebarProps = {
  navItems: NavItem[];
};

export function AppSidebar({ navItems }: AppSidebarProps) {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-[#09111f] p-5 text-white lg:block">
      <div className="flex items-center gap-3 border-b border-white/10 pb-6">
        <div className="flex size-11 items-center justify-center rounded-md bg-cyan-300 text-slate-950">
          <Building2 className="size-6" />
        </div>
        <div>
          <p className="text-lg font-semibold">NeonHaus</p>
          <p className="text-xs text-slate-300">Discovery Workspace</p>
        </div>
      </div>

      <nav className="mt-6 space-y-1">
        {navItems.map((item) => (
          <div
            key={item.label}
            className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm ${
              item.active
                ? "bg-cyan-300 text-slate-950"
                : "text-slate-300 hover:bg-white/8 hover:text-white"
            }`}
          >
            <item.icon className="size-4" />
            {item.label}
          </div>
        ))}
      </nav>

      <div className="absolute bottom-5 left-5 right-5 rounded-md border border-cyan-300/30 bg-cyan-300/10 p-4">
        <p className="text-sm font-medium text-cyan-100">Current gate</p>
        <p className="mt-1 text-xs leading-5 text-slate-300">
          Validate founding broker workflow before Module 2 build begins.
        </p>
      </div>
    </aside>
  );
}
