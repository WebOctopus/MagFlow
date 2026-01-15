import { Sheet, SheetContent } from "@/components/ui/sheet";
import { SidebarContent } from "@/components/layout/Sidebar";
import { useUIStore } from "@/store/ui";

export function MobileSidebar() {
  const mobileSidebarOpen = useUIStore((state) => state.mobileSidebarOpen);
  const setMobileSidebarOpen = useUIStore(
    (state) => state.setMobileSidebarOpen
  );

  return (
    <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
      <SheetContent side="left" className="w-72 p-0">
        <SidebarContent onNavigate={() => setMobileSidebarOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
