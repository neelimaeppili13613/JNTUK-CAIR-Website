import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import { useSection } from "@/context/SectionContext";

const defaultQuickLinks = [
  { label: "Academic Calendar", href: "https://www.dot-corp.org/articles/using-sedgwick-claims-and-employee-portals.html?psystem=PW&domain=jntukdaaportal.org&oref=https%3A%2F%2Fdfur.jntuk.edu.in%2F" },
  { label: "Online Services", href: "https://online.jntuksdc.co.in/" },
  { label: "Examination Results", href: "https://jntukresults.edu.in/" },
  { label: "Downloads", href: "http://localhost:5173/notifications" },
];

const defaultSocialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/officialjntuk" },
  { label: "Twitter", href: "https://x.com/jntukofficial" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jntukkakinada/" },
  { label: "YouTube", href: "https://www.youtube.com/@JNTUK-Official" },
];

const fallback = {
  brandTitle: "DCA & IR",
  brandSubtitle: "JNTUK Kakinada",
  description: "Directorate of Corporate, Alumni and International Relations building global academic partnerships.",
  address: "JNTUK Campus, Kakinada - 533003",
  phone: "+91-884-2300900",
  phoneHref: "tel:+918842300900",
  email: "d.cair@jntuk.edu.in",
  emailHref: "mailto:d.cair@jntuk.edu.in",
  hours: "Mon - Fri: 9:00 AM - 5:00 PM",
  quickLinks: defaultQuickLinks,
  socialLinks: defaultSocialLinks,
  copyright: "\u00a9 2026 JNTUK. All rights reserved.",
};

export default function Footer() {
  const data = useSection("footer") || fallback;

  const quickLinks = data.quickLinks || defaultQuickLinks;
  const socialLinks = data.socialLinks || defaultSocialLinks;

  return (
    <footer className="relative bg-[#0f172a] text-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 gradient-gold" />

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4a853] to-[#e9c97a] p-0.5">
                <div className="w-full h-full rounded-full bg-[#0f172a] flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-[#d4a853]" />
                </div>
              </div>
              <div>
                <h4 className="font-display font-bold text-lg">{data.brandTitle || fallback.brandTitle}</h4>
                <p className="text-xs text-white/60">{data.brandSubtitle || fallback.brandSubtitle}</p>
              </div>
            </div>

            <p className="text-white/60 text-sm mb-6">
              {data.description || fallback.description}
            </p>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#d4a853]" />
                <span>{data.address || fallback.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#d4a853]" />
                <a href={data.phoneHref || fallback.phoneHref}>{data.phone || fallback.phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#d4a853]" />
                <a href={data.emailHref || fallback.emailHref}>{data.email || fallback.email}</a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#d4a853]" />
                <span>{data.hours || fallback.hours}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link: any) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-[#d4a853] flex items-center gap-2"
                  >
                    <ArrowRight className="w-3 h-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media (Text) */}
          <div>
            <h4 className="font-semibold mb-5">Follow Us</h4>
            <ul className="space-y-3">
              {socialLinks.map((social: any) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    className="text-sm text-white/60 hover:text-[#d4a853] transition-colors"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 text-sm text-white/50 text-center">
          {data.copyright || fallback.copyright}
        </div>
      </div>
    </footer>
  );
}
