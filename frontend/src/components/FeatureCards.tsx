import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  Globe2,
  Microscope,
  Building2,
  Users,
  Plane,
} from "lucide-react";
import { useSection } from "@/context/SectionContext";
import { getIcon } from "@/lib/iconMap";

const defaultCards = [
  {
    title: "World-Class Education",
    description: "Experience transformative learning with internationally recognized curricula and distinguished faculty members from across the globe.",
    icon: "GraduationCap",
    color: "from-blue-500/20 to-indigo-500/20",
    iconBg: "bg-blue-500",
    stats: "50+ Programs",
  },
  {
    title: "Global Network",
    description: "Connect with 50+ partner universities worldwide, opening doors to international academic exchanges and collaborative research.",
    icon: "Globe2",
    color: "from-emerald-500/20 to-teal-500/20",
    iconBg: "bg-emerald-500",
    stats: "25+ Countries",
  },
  {
    title: "Research Excellence",
    description: "Engage in cutting-edge research with state-of-the-art facilities and funding opportunities for innovative projects.",
    icon: "Microscope",
    color: "from-purple-500/20 to-violet-500/20",
    iconBg: "bg-purple-500",
    stats: "200+ Publications",
  },
  {
    title: "Industry Partnerships",
    description: "Benefit from strong corporate connections providing internships, placements, and real-world project experience.",
    icon: "Building2",
    color: "from-amber-500/20 to-orange-500/20",
    iconBg: "bg-amber-500",
    stats: "100+ Partners",
  },
  {
    title: "Alumni Connect",
    description: "Join a thriving network of 10,000+ successful alumni who lead industries and mentor the next generation.",
    icon: "Users",
    color: "from-rose-500/20 to-pink-500/20",
    iconBg: "bg-rose-500",
    stats: "10K+ Alumni",
  },
  {
    title: "Exchange Programs",
    description: "Explore semester abroad opportunities, summer schools, and cultural exchange programs across continents.",
    icon: "Plane",
    color: "from-cyan-500/20 to-sky-500/20",
    iconBg: "bg-cyan-500",
    stats: "500+ Students/Year",
  },
];

const fallback = {
  badge: "Why Choose Us",
  heading: "Empowering Your Academic Journey",
  subtitle: "Discover the pillars of excellence that make JNTUK a preferred destination for students aspiring for global careers.",
  cards: defaultCards,
};

const cardIconFallback: Record<string, any> = {
  GraduationCap, Globe2, Microscope, Building2, Users, Plane,
};

export default function FeatureCards() {
  const data = useSection("features") || fallback;
  const cards = data.cards || defaultCards;

  return (
    <section className="relative py-24 bg-gradient-to-b from-[#0f172a] to-[#1e293b] overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pattern-dots opacity-10" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#d4a853]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#d4a853]/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge
            variant="outline"
            className="border-[#d4a853]/30 bg-[#d4a853]/10 text-[#d4a853] mb-4"
          >
            {data.badge || fallback.badge}
          </Badge>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            {(() => {
              const heading = data.heading || fallback.heading;
              const parts = heading.split("Academic Journey");
              if (parts.length > 1) {
                return (
                  <>
                    {parts[0]}<span className="text-gradient">Academic Journey</span>{parts[1]}
                  </>
                );
              }
              return heading;
            })()}
          </h2>

          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            {data.subtitle || fallback.subtitle}
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((feature: any) => {
            const IconComp = getIcon(feature.icon) || cardIconFallback[feature.icon] || GraduationCap;
            return (
              <Card
                key={feature.title}
                className="group relative bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-[#d4a853]/30 transition-all duration-500 overflow-hidden"
              >
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#d4a853]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <CardHeader className="relative pb-2">
                  <div className="flex items-start justify-between">
                    <div
                      className={`p-3 rounded-xl ${feature.iconBg} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComp className="w-6 h-6 text-white" />
                    </div>

                    <Badge
                      variant="secondary"
                      className="bg-white/10 text-white/80 border-0 text-xs"
                    >
                      {feature.stats}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="relative pt-4">
                  <h3 className="text-xl font-display font-semibold text-white mb-3 group-hover:text-[#d4a853] transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-white/60 text-sm leading-relaxed transition-colors group-hover:text-white/70">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
