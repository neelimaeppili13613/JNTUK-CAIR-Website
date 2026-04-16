INSERT INTO page_sections (page_group, section_key, title, content, sort_order) VALUES
('home', 'hero', 'Hero Section', $JSON${
  "badge": "Excellence in Global Education",
  "headline": "Bridging Global Minds for Tomorrow's Leaders",
  "description": "The Directorate of Corporate, Alumni & International Relations at JNTUK fosters global partnerships, student exchanges, and industry connections to shape world-ready professionals.",
  "buttons": [
    {"label": "Explore Programs", "href": "", "variant": "gold", "icon": "ArrowRight"},
    {"label": "Watch Video Tour", "href": "https://youtu.be/zTurPPh902I?si=npTO5r1294kY8xEW", "variant": "white", "icon": "Play"}
  ],
  "stats": [
    {"value": "50+", "label": "Partner Universities", "icon": "Globe"},
    {"value": "10K+", "label": "Alumni Network", "icon": "Users"},
    {"value": "100+", "label": "Programs Offered", "icon": "BookOpen"}
  ]
}$JSON$::jsonb, 1),

('home', 'intro', 'Intro / About Section', $JSON${
  "badge": "About Us",
  "heading": "Welcome to the Directorate of Corporate, Alumni & International Relations",
  "quote": "Building bridges between academia, industry, and the global community to create transformative educational experiences.",
  "description": "The Directorate of Corporate, Alumni and International Relations at JNTUK serves as the pivotal link connecting our university with global academic institutions, industry partners, and our extensive alumni network.",
  "pillars": [
    {"icon": "Target", "title": "Our Mission", "description": "To foster international academic collaborations and build bridges between JNTUK and global institutions."},
    {"icon": "Eye", "title": "Our Vision", "description": "To establish JNTUK as a globally recognized center of excellence in technical education and research."},
    {"icon": "Heart", "title": "Our Values", "description": "Excellence, integrity, innovation, and a commitment to nurturing globally competent professionals."}
  ],
  "imageStats": [
    {"label": "Global Reach", "value": "25+ Countries"},
    {"label": "MoUs Signed", "value": "50+ Partners"},
    {"label": "Exchange Students", "value": "500+ Annual"}
  ]
}$JSON$::jsonb, 2),

('home', 'features', 'Feature Cards Section', $JSON${
  "badge": "Why Choose Us",
  "heading": "Empowering Your Academic Journey",
  "subtitle": "Discover the pillars of excellence that make JNTUK a preferred destination for students aspiring for global careers.",
  "cards": [
    {"title": "World-Class Education", "description": "Experience transformative learning with internationally recognized curricula and distinguished faculty members from across the globe.", "icon": "GraduationCap", "color": "from-blue-500/20 to-indigo-500/20", "iconBg": "bg-blue-500", "stats": "50+ Programs"},
    {"title": "Global Network", "description": "Connect with 50+ partner universities worldwide, opening doors to international academic exchanges and collaborative research.", "icon": "Globe2", "color": "from-emerald-500/20 to-teal-500/20", "iconBg": "bg-emerald-500", "stats": "25+ Countries"},
    {"title": "Research Excellence", "description": "Engage in cutting-edge research with state-of-the-art facilities and funding opportunities for innovative projects.", "icon": "Microscope", "color": "from-purple-500/20 to-violet-500/20", "iconBg": "bg-purple-500", "stats": "200+ Publications"},
    {"title": "Industry Partnerships", "description": "Benefit from strong corporate connections providing internships, placements, and real-world project experience.", "icon": "Building2", "color": "from-amber-500/20 to-orange-500/20", "iconBg": "bg-amber-500", "stats": "100+ Partners"},
    {"title": "Alumni Connect", "description": "Join a thriving network of 10,000+ successful alumni who lead industries and mentor the next generation.", "icon": "Users", "color": "from-rose-500/20 to-pink-500/20", "iconBg": "bg-rose-500", "stats": "10K+ Alumni"},
    {"title": "Exchange Programs", "description": "Explore semester abroad opportunities, summer schools, and cultural exchange programs across continents.", "icon": "Plane", "color": "from-cyan-500/20 to-sky-500/20", "iconBg": "bg-cyan-500", "stats": "500+ Students/Year"}
  ]
}$JSON$::jsonb, 3),

('global', 'topbar', 'Top Bar', $JSON${
  "accreditation": "NAAC A+ Accredited",
  "tagline": "Empowering Excellence Since 1946",
  "phone": "+91-884-2300900",
  "phoneHref": "tel:+918842300900",
  "email": "d.cair@jntuk.edu.in",
  "emailHref": "mailto:d.cair@jntuk.edu.in",
  "location": "Kakinada, AP"
}$JSON$::jsonb, 1),

('global', 'footer', 'Footer', $JSON${
  "brandTitle": "DCA & IR",
  "brandSubtitle": "JNTUK Kakinada",
  "description": "Directorate of Corporate, Alumni and International Relations building global academic partnerships.",
  "address": "JNTUK Campus, Kakinada - 533003",
  "phone": "+91-884-2300900",
  "phoneHref": "tel:+918842300900",
  "email": "d.cair@jntuk.edu.in",
  "emailHref": "mailto:d.cair@jntuk.edu.in",
  "hours": "Mon - Fri: 9:00 AM - 5:00 PM",
  "quickLinks": [
    {"label": "Academic Calendar", "href": "https://www.dot-corp.org/articles/using-sedgwick-claims-and-employee-portals.html?psystem=PW&domain=jntukdaaportal.org&oref=https%3A%2F%2Fdfur.jntuk.edu.in%2F"},
    {"label": "Online Services", "href": "https://online.jntuksdc.co.in/"},
    {"label": "Examination Results", "href": "https://jntukresults.edu.in/"},
    {"label": "Downloads", "href": "http://localhost:5173/notifications"}
  ],
  "socialLinks": [
    {"label": "Facebook", "href": "https://www.facebook.com/officialjntuk"},
    {"label": "Twitter", "href": "https://x.com/jntukofficial"},
    {"label": "LinkedIn", "href": "https://www.linkedin.com/in/jntukkakinada/"},
    {"label": "YouTube", "href": "https://www.youtube.com/@JNTUK-Official"}
  ],
  "copyright": "\u00a9 2026 JNTUK. All rights reserved."
}$JSON$::jsonb, 2),

('contact', 'contact_info', 'Contact Page Info', $JSON${
  "badge": "Get in Touch",
  "heading": "Contact Us",
  "subtitle": "Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
  "contactItems": [
    {"icon": "MapPin", "title": "Address", "content": "JNTUK Kakinada, Kakinada - 533003, Andhra Pradesh, India"},
    {"icon": "Phone", "title": "Phone", "content": "+91-884-2300900", "link": "tel:+918842300900"},
    {"icon": "Mail", "title": "Email", "content": "d.cair@jntuk.edu.in", "link": "mailto:d.cair@jntuk.edu.in"},
    {"icon": "Clock", "title": "Office Hours", "content": "Mon - Fri: 9:00 AM - 5:00 PM"}
  ],
  "socialLinks": [
    {"icon": "Facebook", "href": "https://www.facebook.com/officialjntuk", "label": "Facebook"},
    {"icon": "Twitter", "href": "https://x.com/jntukofficial", "label": "Twitter"},
    {"icon": "Linkedin", "href": "https://www.linkedin.com/in/jntukkakinada/", "label": "LinkedIn"},
    {"icon": "Youtube", "href": "https://www.youtube.com/@JNTUK-Official", "label": "YouTube"}
  ],
  "mapEmbedUrl": "https://www.google.com/maps?q=JNTU%20Kakinada&output=embed",
  "mapLinkUrl": "https://maps.app.goo.gl/HjHob2KMQLfnZNaV8",
  "mapLabel": "JNTUK Kakinada Campus"
}$JSON$::jsonb, 1)

ON CONFLICT (page_group, section_key) DO NOTHING;
