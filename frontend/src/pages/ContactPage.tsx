import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";
import { Toaster } from "react-hot-toast";
import { useSection } from "@/context/SectionContext";
import { getIcon } from "@/lib/iconMap";

const defaultContactItems = [
  { icon: "MapPin", title: "Address", content: "JNTUK Kakinada, Kakinada - 533003, Andhra Pradesh, India" },
  { icon: "Phone", title: "Phone", content: "+91-884-2300900", link: "tel:+918842300900" },
  { icon: "Mail", title: "Email", content: "d.cair@jntuk.edu.in", link: "mailto:d.cair@jntuk.edu.in" },
  { icon: "Clock", title: "Office Hours", content: "Mon - Fri: 9:00 AM - 5:00 PM" },
];

const defaultSocialLinks = [
  { icon: "Facebook", href: "https://www.facebook.com/officialjntuk", label: "Facebook" },
  { icon: "Twitter", href: "https://x.com/jntukofficial", label: "Twitter" },
  { icon: "Linkedin", href: "https://www.linkedin.com/in/jntukkakinada/", label: "LinkedIn" },
  { icon: "Youtube", href: "https://www.youtube.com/@JNTUK-Official", label: "YouTube" },
];

const fallback = {
  badge: "Get in Touch",
  heading: "Contact Us",
  subtitle: "Have questions? We'd love to hear from you. Please reach out using the information below.",
  contactItems: defaultContactItems,
  socialLinks: defaultSocialLinks,
  mapEmbedUrl: "https://www.google.com/maps?q=JNTU%20Kakinada&output=embed",
  mapLabel: "JNTUK Kakinada Campus",
};

const contactIconFallback: Record<string, any> = { MapPin, Phone, Mail, Clock };
const socialIconFallback: Record<string, any> = { Facebook, Twitter, Linkedin, Youtube };

export default function ContactPage() {
  const data = useSection("contact_info") || fallback;
  const contactItems = data.contactItems || defaultContactItems;
  const socialLinks = data.socialLinks || defaultSocialLinks;

  return (
    <section className="py-20 bg-[#faf9f6]">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#d4a853]/10 text-[#d4a853] text-sm font-medium mb-6">
          <MessageSquare className="w-4 h-4" />
          {data.badge}
        </div>

        <h1 className="text-4xl md:text-5xl font-display font-bold text-[#0f172a] mb-4">
          Contact <span className="text-[#d4a853]">Us</span>
        </h1>

        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          {data.subtitle}
        </p>
      </div>

      {/* CENTERED CONTENT */}
      <div className="max-w-3xl mx-auto px-6 space-y-6">

        {/* Contact Info */}
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-2xl font-display font-semibold text-[#0f172a] mb-6">
            Contact Information
          </h2>

          <div className="space-y-6">
            {contactItems.map((item: any) => {
              const IconComp =
                getIcon(item.icon) ||
                contactIconFallback[item.icon] ||
                MapPin;

              return (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#d4a853]/10 flex items-center justify-center">
                    <IconComp className="w-5 h-5 text-[#d4a853]" />
                  </div>

                  <div>
                    <h3 className="font-medium text-[#0f172a] mb-1">
                      {item.title}
                    </h3>

                    {item.link ? (
                      <a
                        href={item.link}
                        className="text-slate-600 hover:text-[#d4a853]"
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-slate-600">{item.content}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-[#0f172a] rounded-2xl p-8">
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>

          <div className="flex gap-3">
            {socialLinks.map((social: any) => {
              const IconComp =
                getIcon(social.icon) ||
                socialIconFallback[social.icon] ||
                Mail;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 flex items-center justify-center text-white hover:bg-[#d4a853]"
                >
                  <IconComp className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Map */}
        <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
          <div className="aspect-video">
            <iframe
              title={data.mapLabel}
              src={data.mapEmbedUrl}
              className="w-full h-full border-0"
            />
          </div>
        </div>

      </div>
    </section>
  );
}