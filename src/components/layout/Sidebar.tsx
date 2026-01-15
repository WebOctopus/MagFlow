import {
  BarChart3,
  Calendar,
  CheckSquare,
  ClipboardList,
  FileText,
  Image,
  Layers,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Flat Plan", icon: Layers },
  { name: "Issues", icon: Calendar },
  { name: "Bookings", icon: ClipboardList },
  { name: "Clients", icon: Users },
  { name: "Artwork", icon: Image },
  { name: "Invoices", icon: FileText },
  { name: "Reports", icon: BarChart3 },
  { name: "Tasks", icon: CheckSquare },
  { name: "Settings", icon: Settings },
];

interface SidebarProps {
  className?: string;
  onNavigate?: () => void;
}

export function Sidebar({ className, onNavigate }: SidebarProps) {
  return (
    <aside
      className={cn(
        "flex h-full w-72 flex-col border-r border-border bg-card",
        className
      )}
    >
      <SidebarContent onNavigate={onNavigate} />
    </aside>
  );
}

export function SidebarContent({ onNavigate }: SidebarProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-3 border-b border-border px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
          M
        </div>
        <div>
          <p className="text-sm font-semibold leading-tight">MagFlow</p>
          <p className="text-xs text-muted-foreground">Production Suite</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <nav className="space-y-1">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                onClick={onNavigate}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
                  index === 0
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-8 rounded-xl border border-border bg-muted/40 p-4">
          <p className="text-sm font-semibold">Weekly production</p>
          <p className="mt-1 text-xs text-muted-foreground">
            3 issues in progress, 5 approvals pending
          </p>
          <div className="mt-4 h-2 w-full rounded-full bg-muted">
            <div className="h-2 w-2/3 rounded-full bg-primary" />
          </div>
        </div>
      </div>
      <div className="border-t border-border px-6 py-4 text-xs text-muted-foreground">
        MagFlow v0.1 · Modern production flow
      </div>
    </div>
  );
}
