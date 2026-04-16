import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu, ChevronRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { getMenus, type Menu as MenuType } from "@/api/public";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [menus, setMenus] = useState<MenuType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const response = await getMenus();
        // Filter active menus and sort by position
        const activeMenus = response.data
          .filter((m) => m.is_active)
          .sort((a, b) => a.position - b.position);
        setMenus(activeMenus);
      } catch (error) {
        console.error("Error fetching menus:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMenus();
  }, []);

  return (
    <nav className="bg-[#0f172a] sticky top-[88px] z-40 shadow-lg shadow-[#0f172a]/10">
      {/* Desktop Navigation */}
      <div className="hidden lg:block">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-center h-12 gap-1">
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin text-white/50" />
            ) : (
              menus.map((item) => (
                <Link
                  key={item.id}
                  to={item.slug}
                  className={cn(
                    "inline-flex h-10 items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors",
                    "text-white/80 hover:text-white hover:bg-white/10 focus:bg-white/10 focus:text-white focus:outline-none"
                  )}
                >
                  {item.name}
                </Link>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between px-6 py-3">
          <span className="text-white font-medium text-sm">Menu</span>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/10"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] bg-[#0f172a] border-[#1e293b] p-0"
            >
              <SheetHeader className="p-6 border-b border-[#1e293b]">
                <SheetTitle className="text-white text-left font-display">
                  Navigation
                </SheetTitle>
              </SheetHeader>
              <div className="py-4">
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-5 h-5 animate-spin text-white/50" />
                  </div>
                ) : (
                  menus.map((item) => (
                    <Link
                      key={item.id}
                      to={item.slug}
                      className="flex items-center gap-3 px-6 py-3 text-white/80 hover:text-white hover:bg-white/5 transition-colors group"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="text-sm font-medium">{item.name}</span>
                      <ChevronRight className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
