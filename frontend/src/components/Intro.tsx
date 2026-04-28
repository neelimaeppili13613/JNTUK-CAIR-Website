import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Quote, Target, Eye, Heart } from "lucide-react";
import api from "@/api/axios";
import { useSection } from "@/context/SectionContext";
import { getIcon } from "@/lib/iconMap";

const defaultPillars = [
  {
    icon: "Target",
    title: "Our Mission",
    description:
      "To foster international academic collaborations and build bridges between JNTUK and global institutions.",
  },
  {
    icon: "Eye",
    title: "Our Vision",
    description:
      "To establish JNTUK as a globally recognized center of excellence in technical education and research.",
  },
  {
    icon: "Heart",
    title: "Our Values",
    description:
      "Excellence, integrity, innovation, and a commitment to nurturing globally competent professionals.",
  },
];

const defaultImageStats = [
  { label: "Global Reach", value: "25+ Countries" },
  { label: "MoUs Signed", value: "50+ Partners" },
  { label: "Exchange Students", value: "500+ Annual" },
];

const fallback = {
  badge: "About Us",
  heading: "Welcome to the Directorate of Corporate, Alumni & International Relations",
  quote: "Building bridges between academia, industry, and the global community to create transformative educational experiences.",
  description: "The Directorate of Corporate, Alumni and International Relations at JNTUK serves as the pivotal link connecting our university with global academic institutions, industry partners, and our extensive alumni network.",
  pillars: defaultPillars,
  imageStats: defaultImageStats,
};

const pillarIconFallback: Record<string, any> = { Target, Eye, Heart };

export default function Intro() {
  const [introImage, setIntroImage] = useState<string>("");
  const data = useSection("intro") || fallback;

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const res = await api.get("/images?section=intro");
        if (res.data && res.data.length > 0) {
          setIntroImage(`https://jntuk-cair-website.onrender.com${res.data[0].url}`);
        }
      } catch (error) {
        console.error("Failed to load intro image", error);
      }
    };

    fetchImage();
  }, []);

  const pillars = data.pillars || defaultPillars;
  const imageStats = data.imageStats || defaultImageStats;

  // Split heading for gradient text
  const heading = data.heading || fallback.heading;
  const gradientText = "Corporate, Alumni & International Relations";
  const headingParts = heading.split(gradientText);

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#d4a853]/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-gradient-to-tr from-[#0f172a]/5 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <Badge
            variant="outline"
            className="border-[#d4a853]/30 bg-[#d4a853]/5 text-[#0f172a] mb-4"
          >
            {data.badge || fallback.badge}
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-[#0f172a] mb-6 leading-tight">
            {headingParts.length > 1 ? (
              <>
                {headingParts[0]}
                <br />
                <span className="text-gradient">{gradientText}</span>
                {headingParts[1]}
              </>
            ) : (
              heading
            )}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
          <div className="space-y-6">
            <div className="relative pl-6 border-l-2 border-[#d4a853]">
              <Quote className="absolute -left-3 -top-2 w-6 h-6 text-[#d4a853]" />
              <p className="text-lg md:text-xl text-[#0f172a] font-display italic leading-relaxed">
                "{data.quote || fallback.quote}"
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              {data.description || fallback.description}
            </p>
          </div>

          {/* Dynamic Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#d4a853]/20 via-transparent to-[#0f172a]/10 rounded-2xl" />

            <div className="relative rounded-xl overflow-hidden shadow-2xl">
              {introImage && (
                <img
                  src={introImage}
                  alt="Intro Section"
                  className="w-full h-[400px] object-cover"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/60 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                <div className="flex items-center justify-between">
                  {imageStats.map((stat: any, i: number) => (
                    <div key={stat.label}>
                      {i > 0 && <Separator orientation="vertical" className="h-12 hidden" />}
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">
                        {stat.label}
                      </p>
                      <p className="text-2xl font-display font-bold text-[#0f172a]">
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#d4a853]/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-[#0f172a]/10 rounded-full blur-2xl" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar: any) => {
            const IconComp = getIcon(pillar.icon) || pillarIconFallback[pillar.icon] || Target;
            return (
              <div
                key={pillar.title}
                className="group relative p-6 rounded-xl bg-white border border-border/50 hover:border-[#d4a853]/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-4 inline-flex p-3 rounded-lg bg-[#0f172a] group-hover:bg-[#d4a853] transition-colors">
                  <IconComp className="w-5 h-5 text-white" />
                </div>

                <h3 className="text-xl font-display font-semibold text-[#0f172a] mb-2">
                  {pillar.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
