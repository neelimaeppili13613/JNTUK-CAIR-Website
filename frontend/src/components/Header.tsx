// import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { /*Search*/ GraduationCap } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white border-b border-border/50 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left - Logo and Institute Info */}
          <div className="flex items-center gap-5">
            {/* Logo with decorative ring */}
            <div className="relative group">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-[#d4a853]/20 to-[#d4a853]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#0f172a] to-[#1e293b] p-0.5 shadow-lg">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                  <img
                    src="https://jntuk-cair-website.onrender.com/uploads/images/logo.png"
                    alt="JNTUK Logo"
                    className="h-12 w-12 object-contain"
                  />
                </div>
              </div>
            </div>

            <Separator orientation="vertical" className="h-12 bg-border/50" />

            {/* Institute Text */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#d4a853]" />
                <span className="text-xs font-medium tracking-widest uppercase text-[#d4a853]">
                  JNTUK
                </span>
              </div>
              <h1 className="text-xl md:text-2xl font-display font-semibold text-[#0f172a] leading-tight">
                Directorate of Corporate, Alumni
                <br className="hidden sm:block" />
                <span className="text-[#d4a853]">&</span> International Relations
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5 tracking-wide">
                Jawaharlal Nehru Technological University Kakinada
              </p>
            </div>
          </div>

          {/* Right - Search and CTA */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Search button */}
            {/* <Button
              variant="outline"
              size="sm"
              className="gap-2 text-muted-foreground hover:text-foreground border-border/50 hover:border-[#d4a853]/50 hover:bg-[#d4a853]/5"
            >
              <Search className="w-4 h-4" />
              <span className="hidden xl:inline">Search...</span>
              <kbd className="hidden xl:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-60">
                <span className="text-xs">⌘</span>K
              </kbd>
            </Button> */}

            {/* CTA Button */}
           
          </div>
        </div>
      </div>
    </header>
  );
}
