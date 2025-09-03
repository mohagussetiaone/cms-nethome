import { ConfigDrawer } from "@/components/config-drawer";
import { Header } from "@/components/layout/header";
import { ProfileDropdown } from "@/components/profile-dropdown";
// import { Search } from "@/components/search";
import { ThemeSwitch } from "@/components/theme-switch";
import { DirectionProvider } from "@/context/direction-provider";

const Navbar = () => {
  return (
    <DirectionProvider>
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <Header>
          <div className="ms-auto flex items-center space-x-4">
            {/* <Search /> */}
            <ThemeSwitch />
            <ConfigDrawer />
            <ProfileDropdown />
          </div>
        </Header>
      </div>
    </DirectionProvider>
  );
};

export default Navbar;
