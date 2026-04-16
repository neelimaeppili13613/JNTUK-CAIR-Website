import { Badge } from "@/components/ui/badge";
import { Award, Phone, Mail, MapPin } from "lucide-react";
import { useSection } from "@/context/SectionContext";

const fallback = {
  accreditation: "NAAC A+ Accredited",
  tagline: "Empowering Excellence Since 1946",
  phone: "+91-884-2300900",
  phoneHref: "tel:+918842300900",
  email: "d.cair@jntuk.edu.in",
  emailHref: "mailto:d.cair@jntuk.edu.in",
  location: "Kakinada, AP",
};

export default function TopBar() {
  const data = useSection("topbar") || fallback;

  return (
    <div className="gradient-navy text-white/90 text-sm relative overflow-hidden">
      {/* Subtle animated gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] gradient-gold" />

      <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between">
        {/* Left side - Accreditation badge */}
        <div className="flex items-center gap-3">
          <Badge
            variant="outline"
            className="border-[#d4a853]/40 bg-[#d4a853]/10 text-[#e9c97a] hover:bg-[#d4a853]/20 transition-colors font-medium px-3 py-1"
          >
            <Award className="w-3.5 h-3.5 mr-1.5" />
            {data.accreditation}
          </Badge>
          <span className="hidden md:inline-block text-white/60 text-xs">
            |
          </span>
          <span className="hidden md:inline-block text-white/70 text-xs tracking-wide">
            {data.tagline}
          </span>
        </div>

        {/* Right side - Contact info */}
        <div className="hidden md:flex items-center gap-6 text-xs">
          <a
            href={data.phoneHref}
            className="flex items-center gap-1.5 text-white/70 hover:text-[#d4a853] transition-colors group"
          >
            <Phone className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
            <span>{data.phone}</span>
          </a>
          <a
            href={data.emailHref}
            className="flex items-center gap-1.5 text-white/70 hover:text-[#d4a853] transition-colors group"
          >
            <Mail className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
            <span>{data.email}</span>
          </a>
          <span className="flex items-center gap-1.5 text-white/70">
            <MapPin className="w-3.5 h-3.5" />
            <span>{data.location}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
