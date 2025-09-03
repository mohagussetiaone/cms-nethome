import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import logo from "@/assets/brand-icons/logo.png";
import logoText from "@/assets/brand-icons/logo-text.png";
import { Link } from "react-router";

export function TeamSwitcher() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
          <Link to="/" className="flex gap-2 items-center hover:bg-none">
            <div className="bg-none text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
              <img src={logo} />
            </div>
            <div className="grid flex-1 text-start text-sm leading-tight">
              <img src={logoText} width={140} height={20} />
            </div>
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
