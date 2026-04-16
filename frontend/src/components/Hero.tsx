import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Globe, Users, BookOpen, ArrowRight, Play } from "lucide-react";
import api from "@/api/axios";
import { useSection } from "@/context/SectionContext";
import { getIcon } from "@/lib/iconMap";

const BASE_URL = "http://localhost:5000";

const defaultStats = [
  { value: "50+", label: "Partner Universities", icon: "Globe" },
  { value: "10K+", label: "Alumni Network", icon: "Users" },
  { value: "100+", label: "Programs Offered", icon: "BookOpen" },
];

const defaultButtons = [
  { label: "Explore Programs", href: "", variant: "gold", icon: "ArrowRight" },
  { label: "Watch Video Tour", href: "https://youtu.be/zTurPPh902I?si=npTO5r1294kY8xEW", variant: "white", icon: "Play" },
];

const fallback = {
  badge: "Excellence in Global Education",
  headline: "Bridging Global Minds for Tomorrow's Leaders",
  description: "The Directorate of Corporate, Alumni & International Relations at JNTUK fosters global partnerships, student exchanges, and industry connections to shape world-ready professionals.",
  buttons: defaultButtons,
  stats: defaultStats,
};

// Fallback icon map for stats
const statIconFallback: Record<string, any> = { Globe, Users, BookOpen };

export default function Hero() {
  const [heroImage, setHeroImage] = useState<string>("");
  const data = useSection("hero") || fallback;

  useEffect(() => {
    const fetchHeroImage = async () => {
      try {
        const res = await api.get("/images?section=hero");
        if (res.data && res.data.length > 0) {
          setHeroImage(`${BASE_URL}${res.data[0].url}`);
        }
      } catch (error) {
        console.error("Failed to load hero image:", error);
      }
    };

    fetchHeroImage();
  }, []);

  const stats = data.stats || defaultStats;
  const buttons = data.buttons || defaultButtons;

  // Split headline on "Global Minds" for gradient styling
  const headlineParts = (data.headline || fallback.headline).split("Global Minds");

  return (
    <section className="relative min-h-[600px] md:min-h-[700px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        {heroImage && (
          <img
            src={heroImage}
            alt="University Campus"
            className="w-full h-full object-cover"
          />
        )}

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/95 via-[#0f172a]/80 to-[#0f172a]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="max-w-3xl">
          <Badge
            variant="outline"
            className="border-[#d4a853]/50 bg-[#d4a853]/10 text-[#d4a853] mb-6 px-4 py-1.5 text-sm font-medium backdrop-blur-sm"
          >
            {data.badge || fallback.badge}
          </Badge>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-[1.1] mb-6">
            {headlineParts.length > 1 ? (
              <>
                {headlineParts[0]}<span className="text-gradient">Global Minds</span>
                <br />
                {headlineParts[1]}
              </>
            ) : (
              data.headline || fallback.headline
            )}
          </h1>

          <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-8 max-w-2xl">
            {data.description || fallback.description}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mb-16">
            {buttons.map((btn: any, i: number) => {
              const IconComp = getIcon(btn.icon);
              if (btn.variant === "gold") {
                return (
                  <Button
                    key={i}
                    size="lg"
                    className="bg-[#d4a853] hover:bg-[#e9c97a] text-[#0f172a] font-semibold px-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg group"
                  >
                    {btn.label}
                    {IconComp && <IconComp className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}
                  </Button>
                );
              }
              return (
                <a key={i} href={btn.href} target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="outline"
                    size="lg"
                    className="bg-white text-[#0f172a] border-white px-6 transition-all duration-300 hover:bg-[#d4a853] hover:text-[#0f172a] hover:border-[#d4a853] hover:-translate-y-0.5 hover:shadow-lg group"
                  >
                    {IconComp && <IconComp className="mr-2 w-4 h-4 transition-transform duration-300 group-hover:scale-110" />}
                    {btn.label}
                  </Button>
                </a>
              );
            })}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 md:gap-10 pt-8 border-t border-white/10">
            {stats.map((stat: any) => {
              const IconComp = getIcon(stat.icon) || statIconFallback[stat.icon] || Globe;
              return (
                <div key={stat.label}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-[#d4a853]/10">
                      <IconComp className="w-4 h-4 md:w-5 md:h-5 text-[#d4a853]" />
                    </div>
                    <span className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-white">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-white/50 tracking-wide">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
