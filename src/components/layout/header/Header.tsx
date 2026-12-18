import { startTransition, useEffect, useState } from "react";
import { SearchModal, SearchTrigger } from "../../shared/search";
import Logo from "../../ui/logo";
import MenuNavbar from "../menu-navbar";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        startTransition(() => {
          setIsSearchOpen(true);
        });
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-30 h-12 sm:top-2">
      <div className="container mx-auto h-full md:px-1.5 xl:px-4">
        <div className="flex size-full items-center justify-between rounded-b-xl border border-gray-50/10 bg-gray-900/50 ps-3 pe-2 backdrop-blur-lg md:rounded-full">
          <Logo />

          <MenuNavbar />

          <div className="relative flex w-48 justify-end">
            <SearchTrigger toggleSearch={setIsSearchOpen} />
          </div>

          {isSearchOpen && <SearchModal toggleSearch={setIsSearchOpen} />}
        </div>
      </div>
    </header>
  );
};

export default Header;
