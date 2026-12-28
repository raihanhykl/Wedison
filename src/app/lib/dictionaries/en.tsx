// Kamus terjemahan (EN). Dipisah per-locale supaya HANYA locale aktif
// yang dibundel ke client (bukan kedua bahasa sekaligus). Dikonsumsi lewat provider per-locale.
import { LocaleLink } from "@/components/locale-link";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export const en = {
  // Product highlight cards shared by models with the same feature.
  "productPage.highlights.speedometer.title": "Digital speedometer",
  "productPage.highlights.speedometer.description": "Check your speed and riding information on the display at the centre of the handlebars.",
  "productPage.highlights.speedometer.imageAlt": "Close-up of the digital speedometer",
  "productPage.highlights.regenerative-braking.title": "Regenerative braking",
  "productPage.highlights.regenerative-braking.description": "As the scooter slows, the electric motor can recover some of its kinetic energy and feed it back into the battery.",
  "productPage.highlights.regenerative-braking.imageAlt": "Detail of the rear-wheel electric motor",
  "productPage.highlights.disc-brakes.title": "Front and rear disc brakes",
  "productPage.highlights.disc-brakes.description": "Disc brakes on both wheels help you manage your speed around town.",
  "productPage.highlights.disc-brakes.imageAlt": "Detail of the brake disc and caliper",
  "productPage.highlights.combined-brakes.title": "Disc brakes with CBS",
  "productPage.highlights.combined-brakes.description": "The Combined Braking System helps distribute braking force between the front and rear wheels.",
  "productPage.highlights.combined-brakes.imageAlt": "Detail of the front brake disc",
  "productPage.highlights.rear-suspension.title": "Rear suspension",
  "productPage.highlights.rear-suspension.description": "The rear shock absorber helps take the edge off road joints and uneven surfaces.",
  "productPage.highlights.rear-suspension.imageAlt": "Detail of the rear shock absorber",
  "productPage.highlights.underseat-storage.title": "Under-seat storage",
  "productPage.highlights.underseat-storage.description": "Lift the seat to store everyday items such as gloves or a folded rain jacket.",
  "productPage.highlights.underseat-storage.imageAlt": "Open under-seat storage compartment",
  "productPage.highlights.passenger-backrest.title": "Passenger backrest",
  "productPage.highlights.passenger-backrest.description": "The backrest behind the seat gives your passenger extra support on the ride.",
  "productPage.highlights.passenger-backrest.imageAlt": "Detail of the passenger backrest",

  //SEO Landing
  "landing.title": "Wedison - Electric Motorcycles and SuperCharge",
  "landing.description":
    "Wedison electric motorcycles, backed by the SuperCharge network. Charge from 15% to 95% in 15 minutes.",

  // compare table
  "compare.model": "Compare Models",
  "compare.select.bike": "Select a motorcycle to compare",
  "compare.title": "Compare Wedison Models",
  "compare.subtitle":
    "Compare the specifications side by side and identify the model that suits your riding.",
  "compare.expandAll": "Expand All",
  "compare.collapseAll": "Collapse All",
  "compare.swipeHint": "Swipe to see more",
  "compare.page.kicker": "Compare Electric Bikes",
  "compare.page.addBike": "Add motorcycle",
  "compare.page.remove": "Remove",
  "compare.viewDetails": "View Details",
  "compare.help.title": "Still deciding?",
  "compare.help.subtitle":
    "Tell us how you ride and our team will recommend the right model.",
  "compare.help.whatsapp": "Chat on WhatsApp",
  "compare.help.showroom": "Visit a Showroom",

  // buttons
  "btn.learn.more": "Learn More",
  "btn.see.brochure": "See Brochure",
  "btn.buy.product": "Buy Now",
  "btn.testRide.short": "Book a Test Ride",
  "btn.findShowroom": "Find a Showroom",
  "product.brochure.title": "Wedison Brochure",
  "product.brochure.desc":
    "Every Wedison model, SuperCharge, and warranty in one brochure. Handy to compare, save, or share.",
  "product.colors.title": "Choose Your {model} Color",
  "product.colors.desc": "Available in {count} colors. Tap one to see how it looks.",
  "product.colors.label": "Color",
  "product.colors.configuration": "Type",
  "product.colors.groupLabel": "{model} colors",
  "product.colors.finish.glossy": "Gloss",
  "product.colors.finish.matte": "Matte",
  "product.colors.swipeHint": "Swipe to change color",
  "product.colors.imageAlt": "Wedison {model} in {color}",
  "product.colors.note":
    "On-screen colors may differ slightly from the real paint, and availability can vary by showroom.",
  "product.colors.seeShowroom": "See it in person at a showroom",
  "btn.order.now": "Order Now",

  // user manual
  "user.manual.tag": "Documentation",
  "user.manual.section.title": "User Manual &",
  "user.manual.section.titleHighlight": "Owner's Guide",
  "user.manual.section.description":
    "Operation, charging, maintenance, and safety, documented in a single official manual.",
  "user.manual.faq.section.title": "Manuals for",
  "user.manual.faq.section.titleHighlight": "Every Model",
  "user.manual.faq.section.description":
    "Pick your model below to read or download its official manual.",
  "user.manual.btn.view": "View Manual",
  "user.manual.btn.download": "Download",
  "user.manual.card.bees.title": "Wedison Bees",
  "user.manual.card.bees.desc":
    "Compact commuter guide: operation, charging, and routine care.",
  "user.manual.card.athena.title": "Wedison Athena",
  "user.manual.card.athena.desc":
    "Retro scooter guide: smart features and battery care.",
  "user.manual.card.victory.title": "Wedison Victory",
  "user.manual.card.victory.desc":
    "Sport-class guide: riding modes, SuperCharge, and service schedule.",
  "user.manual.card.edpower.title": "Wedison EdPower",
  "user.manual.card.edpower.desc":
    "Full guide for the long-range model, for daily rides and longer trips.",

  // footer support
  "footer.support": "Support",
  "footer.userManual": "User Manuals",
  "footer.faq": "FAQ",

  // Navbar
  "nav.primary": "Primary navigation",
  "nav.openMenu": "Open menu",
  "nav.closeMenu": "Close menu",
  "nav.skipToContent": "Skip to content",
  "nav.cta.testRide": "Test Ride",
  "nav.menu.models": "Products",
  "nav.menu.services": "Services",
  "nav.menu.company": "Company",
  "nav.models.hint": "{count} models, one shared charging network.",
  "nav.models.compare": "Compare all models",
  "nav.models.all": "View all products",
  "nav.model.bees.tagline": "Compact and agile",
  "nav.model.athena.tagline": "Premium and comfortable",
  "nav.model.victory.tagline": "Style and power",
  "nav.model.bees-pro.tagline": "Sharp and sporty",
  "nav.model.tank.tagline": "Rugged and practical",
  "nav.model.edpower.tagline": "Tough, long range",
  "nav.superCharge.network": "SuperCharge Network",
  "nav.superCharge.network.description":
    "A 15-minute charge on a network Wedison builds and runs itself.",
  "nav.superCharge.map": "Location Map",
  "nav.superCharge.map.description":
    "Find the nearest point, with opening hours and amenities.",
  "nav.feature.superCharge.alt":
    "A Wedison motorcycle charging at a SuperCharge station at night",
  "nav.feature.superCharge.caption":
    "SuperCharge points across Greater Jakarta, Bandung, and Bali.",
  "nav.feature.services.alt":
    "The reception desk at a Wedison Experience Center",
  "nav.feature.services.caption":
    "Everything you need before and after you take one home.",
  "nav.feature.company.alt": "The Wedison facility seen from above",
  "nav.feature.company.caption":
    "The company, the people, and the latest news.",
  "nav.products": "Products",
  "nav.discover": "Discover",
  "nav.discover.leftCard.title": "Discover Wedison",
  "nav.discover.leftCard.description":
    "Visit the Experience Center, find answers in the FAQ, or follow the latest in the Media Center.",
  "nav.experienceCenter.description":
    "Visit a Wedison showroom and experience the 15-minute charge for yourself.",
  "nav.faq.description":
    "Answers to the most common questions about our products and services.",
  "nav.mediaCenter.description":
    "News, official releases, and the latest updates from Wedison.",
  "nav.articles": "Articles",
  "nav.articles.description":
    "Guides and tips on electric motorcycles and SuperCharge.",
  "nav.ojol.description":
    "Electric motorcycle rental for ride-hailing drivers, from 50K per day.",
  "nav.showroom": "Showroom",
  "nav.serviceLocation": "Service Location",
  "nav.superCharge": "SuperCharge",
  "nav.corporate": "Corporate",
  "nav.corporate.leftCard.title": "Powering the Future",
  "nav.corporate.leftCard.description":
    "Electric motorcycles that charge in 15 minutes, supported by a network Wedison builds and operates itself.",
  "nav.aboutUs": "About Us",
  "nav.aboutUs.description":
    "Who Wedison is, what we build, and the direction we are taking.",
  "nav.careers": "Careers",
  "nav.careers.description":
    "Open positions at Wedison and across Indonesia's electric vehicle industry.",

  // Career Page
  "career.banner.title": "Join the",
  "career.banner.titleHighlight": "Wedison Team",
  "career.banner.description": "Help us build electric transport in Indonesia",
  "career.banner.badge1": "Work-Life Balance",
  "career.banner.badge2": "Competitive Salary",
  "career.banner.badge3": "Career Growth",
  "career.section.title": "Available Positions",
  "career.section.description": "Find the role that matches your expertise",
  "career.card.viewDetails": "View Details",
  "career.card.previewText":
    "Click to view the full role description and requirements",
  "career.detail.jobOverview": "Job Overview",
  "career.detail.keyResponsibilities": "Key Responsibilities",
  "career.detail.qualifications": "Qualifications & Requirements",
  "career.detail.applyButton": "Apply for This Position",
  "career.portal.title": "Choose Application Platform",
  "career.portal.description":
    "Choose a job portal to continue your application",
  "career.portal.infoText":
    "You will be directed to a third-party site to complete your application. Please have your CV and supporting documents prepared beforehand.",
  "career.apply.emailTitle": "Apply via Email",
  "career.apply.emailSubtitle":
    "Send your application directly to hr@wedison.co",
  "career.apply.orViaPortal": "or via Job Portal",

  "nav.contactUs": "Contact Us",
  "nav.contactUs.description":
    "Have a question or need assistance? The Wedison team is here to help.",
  "nav.helpCenter": "Help Center",

  // Hero
  "hero.tag": "The Future is Electric",
  "hero.title": "The Future of",
  "hero.titleHighlight": "Electric Mobility",
  "hero.description":
    "Wedison electric motorcycles deliver the power daily riding demands, charge quickly, and produce no exhaust.",
  "hero.exploreModels": "Explore Models",
  "hero.bookTestRide": "Book Test Ride",

  // Features
  "features.tag": "Why Wedison",
  "features.title": "Why Choose",
  "features.titleHighlight": "Wedison",
  "features.description":
    "A range of models, one charging network, and running costs substantially lower than petrol.",
  "features.longRangeBattery": "Up to 200 km of Range",
  "features.longRangeBatteryDesc":
    "A single charge covers several days of city riding, depending on the model and battery selected.",
  "features.rapidCharging": "SuperCharge in 15 Minutes",
  "features.rapidChargingDesc":
    "Charge from 15% to 95% in 15 minutes at any Wedison SuperCharge station.",
  "features.impressivePerformance": "Full Torque From a Standstill",
  "features.impressivePerformanceDesc":
    "An electric motor delivers full torque from the first turn of the throttle, making initial acceleration immediate.",
  // "features.zeroEmissions": "Cut the Carbon, Ride Electric",
  // "features.zeroEmissions": "Ride Electric, Cut Emissions by 54%",
  // "features.zeroEmissionsDesc":
  //   "Electric motorcycles emit 53.8% less CO₂ and cut lifecycle emissions by up to 80%, resulting in 14% cleaner air.",
  // "features.zeroEmissionsLink":
  //   "https://www.sciencedirect.com/science/article/pii/S0967070X21003401",
  "features.zeroEmissions": "Zero Emission, Cleaner Air",
  "features.zeroEmissionsDesc":
    "No exhaust, no fumes. Every rider who switches contributes to cleaner air in the city.",
  "features.zeroEmissionsLink":
    "https://www.sciencedirect.com/science/article/pii/S0967070X21003401",
  // "features.healthBenefits": "Cleaner Air, Healthier Life",
  // "features.healthBenefits":
  //   "11% Lower Lung Disease Risk, and 3.2% Fewer Asthma ER Visits.",
  // "features.healthBenefitsDesc":
  //   "Compared to gasoline motorcycles, electric motorcycles lower your risk of lung diseases and reduce asthma-related ER visits by 3.2%.",
  "features.healthBenefits": "Less Energy Per Kilometer",
  "features.healthBenefitsDesc":
    "Wedison covers the same distance on considerably less energy than a petrol motorcycle, and running costs fall accordingly.",
  // "Electric motorcycle cuts city fine particulate pollution by 14% on average, reduces asthma-related ER visits by 3.2%, helping you and your loved ones breathe easier every day.",
  "features.healthBenefitsLink":
    "https://www.sciencedirect.com/science/article/pii/S016041202031970X",
  // "features.noiseFree": "Say Goodbye to Noise & Air Pollution",
  // "features.noiseFree": "Enjoy 23% Quieter, Zero-Exhaust Rides",
  // "features.noiseFreeDesc":
  //   "Electric motorcycle rides are up to 23% quieter and emit no exhaust, saving about 46.5 g of CO₂ and 1.95 g of CO per kilometer.",
  "features.noiseFree": "Quiet on the Road",
  "features.noiseFreeDesc":
    "An electric motor runs almost silently, leaving both the street and the ride noticeably calmer.",
  "features.noiseFreeLink":
    "https://www.sciencedirect.com/science/article/pii/S0160412023003896",

  // Products
  "products.tag": "The Lineup",
  "products.title": "Wedison",
  "products.titleHighlight": "Electric Motorcycles",
  "products.description":
    "{count} models for different kinds of riding, from narrow city lanes to longer journeys out of town.",
  "products.learnMore": "Learn More",
  "products.orderNow": "Order Now",
  "products.range": "Range",
  "products.topSpeed": "Top Speed",
  "products.power": "Motor Power",
  "products.miles": "Kilometers",
  "products.mph": "km/h",
  "products.from": "From",

  // Testimonials
  "testimonials.tag": "Testimonials",
  "testimonials.title": "What Our",
  "testimonials.titleHighlight": "Riders Say",
  "testimonials.description":
    "Stories from riders who have already switched to Wedison.",

  // Contact
  "contact.tag": "Contact Us",
  "contact.sendMessage": "Send Us a Message",
  "contact.name": "Name",
  "contact.email": "Email",
  "contact.address": "Address",
  "contact.addressPlaceholder": "Your address",
  "contact.province": "Province",
  "contact.provincePlaceholder": "Select your province",
  "contact.city": "City",
  "contact.cityPlaceholder": "Select your city",
  "contact.provinceError": "Please select a province first.",
  "contact.subject": "Subject",
  "contact.subjectPlaceholder": "How can we help you?",
  "contact.message": "Message",
  "contact.messagePlaceholder": "Your message",
  "contact.send": "Send Message",
  "contact.headquarters": "Headquarters",
  "contact.headquartersAddress":
    "203A Henderson Road, 12-02 Henderson Industrial Park, Singapore 159546",
  "contact.mainOffice": "Indonesia Main Office",
  "contact.phone": "Phone",
  "contact.emailLabel": "Email",
  "contact.emailResponse": "We respond as soon as possible",
  "contact.followUs": "Follow Us",

  // Footer
  "footer.description":
    "Electric motorcycles and a fast-charging network, built for Indonesian roads.",
  "footer.products": "Products",
  "footer.experience": "Experience",
  "footer.corporate": "Corporate",
  "footer.copyright": "© 2026 Wedison. All rights reserved.",
  "footer.tagline": "Built to last, and built to run on electricity.",
  "footer.privacy": "Privacy",
  "footer.terms": "Terms",
  "footer.cookies": "Cookies",
  "footer.privacyPolicy": "Privacy Policy",
  "footer.cookiePolicy": "Cookie Policy",
  "footer.cookieSettings": "Cookie Settings",
  "consent.title": "We use cookies",
  "consent.body": "Necessary cookies keep the site working. With your permission, we also use analytics cookies to understand how the site is used and marketing cookies to measure our ads. You can change your choice at any time.",
  "consent.policyLink": "Cookie Policy",
  "consent.acceptAll": "Accept all",
  "consent.rejectAll": "Reject",
  "consent.customize": "Manage preferences",
  "consent.save": "Save choices",
  "consent.alwaysOn": "Always on",
  "consent.prefs.title": "Cookie preferences",
  "consent.prefs.description": "Choose which cookie categories you allow. Your choice is stored in this browser for 6 months.",
  "consent.cat.necessary.title": "Necessary",
  "consent.cat.necessary.desc": "Required for the site to work, such as remembering your language and this cookie choice. Cannot be switched off.",
  "consent.cat.analytics.title": "Analytics",
  "consent.cat.analytics.desc": "Helps us understand which pages are visited and how the site is used (Google Analytics via Google Tag Manager), as aggregate statistics.",
  "consent.cat.marketing.title": "Marketing",
  "consent.cat.marketing.desc": "Used to measure ad performance and show relevant ads on other platforms (Meta Pixel, Google Ads).",
  "footer.contact": "Contact Us",
  "footer.about": "About Us",
  "footer.meetus": "Meet Us",
  "footer.career": "Career",
  "footer.werigo": "Electric motorcycle rental in Bali",
  "footer.werigoBridge":
    "Visiting Bali? Rent a Wedison electric motorcycle through Werigo, delivered right to your stay.",
  "footer.werigoCta": "Visit Werigo",
  "footer.opensNewTab": "(opens in a new tab)",

  // Showroom Page
  "showroom.tag": "Experience Center",
  "showroom.address":
    "Jl. Sultan Iskandar Muda No.30 A-C, Kebayoran Lama, South Jakarta, DKI Jakarta 12240",
  "showroom.weekdays": "Monday - Friday: 10:00 AM - 7:00 PM",
  "showroom.weekend": "Saturday - Sunday: 10:00 AM - 5:00 PM",
  "showroom.holiday": "Public holidays: 10:00 AM - 4:00 PM",
  "showroom.testRide.title": "Test Ride",
  "showroom.testRide.description":
    "Ride around the showroom area with our team beside you. It's free, and you don't need to bring an ID or licence.",
  "showroom.consultation.title": "Product Consultation",
  "showroom.consultation.description":
    "Unsure which model suits you? Describe how you ride and our team will narrow down the options.",
  "showroom.financing.title": "Financing Simulation",
  "showroom.financing.description":
    "Calculate the monthly payment and review the plan that best fits your budget.",
  "showroom.service.title": "Service and After-Sales",
  "showroom.service.description":
    "Official servicing and genuine parts, carried out by technicians trained on Wedison motorcycles.",
  "showroom.bookVisit": "Book a Visit",

  // showroom page (redesign 2026-10)
  "showroomPage.hero.imageAlt":
    "Visitors looking at the Wedison electric motorcycle lineup with the showroom team",
  "showroomPage.hero.title": "Meet Wedison up close.",
  "showroomPage.hero.desc":
    "See every model in person, take one out on the road with our team, and sort out advice, financing and servicing in a single visit.",
  "showroomPage.hero.ctaPrimary": "Book a Test Ride",
  "showroomPage.hero.ctaSecondary": "See Locations",
  "showroomPage.hero.fact1": "Free test rides",
  "showroomPage.hero.fact2": "No ID or licence needed",
  "showroomPage.hero.fact3": "Walk-ins welcome",
  "showroomPage.locations.title": "Find a showroom near you",
  "showroomPage.locations.desc":
    "Every location is a showroom and an official service centre. SuperCharge stations are available in Jakarta, Bandung Barat, and Bekasi. Pick a card to see it on the map.",
  "showroomPage.locations.countOpen": "{n} open",
  "showroomPage.locations.countUpcoming": "{n} coming soon",
  "showroomPage.locations.prev": "Previous showroom",
  "showroomPage.locations.next": "Next showroom",
  "showroomPage.locations.showAll": "Show all",
  "showroomPage.locations.listLabel": "Showrooms in {country}",
  "showroomPage.locations.carousel": "carousel",
  "showroomPage.locations.slide": "card",
  "showroomPage.card.showOnMap": "Show {name} on the map",
  "showroomPage.card.facilities": "Showroom · Service · SuperCharge",
  "showroomPage.card.facilitiesNoCharge": "Showroom · Service",
  "showroomPage.card.openUntil": "Open · closes {time}",
  "showroomPage.card.closedUntil": "Closed · opens {time}",
  "showroomPage.card.weekdays": "Mon–Fri",
  "showroomPage.card.weekend": "Sat–Sun",
  "showroomPage.card.holiday": "Public holidays",
  "showroomPage.card.service": "Service",
  "showroomPage.card.closedDay": "Closed",
  "showroomPage.card.closedUntilDay": "Closed · opens {day} {time}",
  "showroomPage.card.closedTomorrow": "Closed · opens tomorrow {time}",
  "showroomPage.card.closedToday": "Closed today",
  "showroomPage.card.temporarilyClosed": "Temporarily closed",
  "showroomPage.card.closure": "Closed {date}",
  "showroomPage.card.bookingUnavailable": "Booking not available",
  "showroomPage.card.directions": "Directions",
  "showroomPage.upcoming.label": "Coming soon",
  "showroomPage.upcoming.desc": "Our next Experience Center is on its way. Stay tuned.",
  "showroomPage.activities.title": "One visit covers it all.",
  "showroomPage.activities.desc":
    "From trying a motorcycle to planning its servicing, our team is ready to help at every location.",
  "showroomPage.steps.title": "How your visit works",
  "showroomPage.steps.1.title": "Pick a time",
  "showroomPage.steps.1.desc":
    "Booking on this site takes about a minute. Walk-ins are welcome too, but booking means you won't wait for your turn.",
  "showroomPage.steps.2.title": "Come to the showroom",
  "showroomPage.steps.2.desc":
    "Our team helps you choose the model that fits your daily routine. No ID or licence needed.",
  "showroomPage.steps.3.title": "Take it for a ride",
  "showroomPage.steps.3.desc":
    "Ride around the area with a Wedison team member, then head back to talk it through. It's all free.",
  "showroomPage.faq.title": "Before you visit",
  "showroomPage.faq.desc": "Still have a question? Our team is happy to help on WhatsApp.",
  "showroomPage.faq.whatsapp": "Ask on WhatsApp",
  "showroomPage.faq.q1": "Is there a charge for a test ride?",
  "showroomPage.faq.a1": "No. Test rides are free at every Wedison showroom.",
  "showroomPage.faq.q2": "Do I need to bring an ID or a driving licence?",
  "showroomPage.faq.a2":
    "No. Test rides take place around the showroom and are always accompanied by the Wedison team.",
  "showroomPage.faq.q3": "How long does a test ride take?",
  "showroomPage.faq.a3":
    "Not long. You ride around the showroom area with our team, then come back to talk it over or try another model.",
  "showroomPage.faq.q4": "Do I need to book in advance?",
  "showroomPage.faq.a4":
    "You're welcome to walk in. We do recommend booking first so your visit doesn't overlap with other customers.",
  "showroomPage.faq.q5": "Can I get my motorcycle serviced and charged at the showroom?",
  "showroomPage.faq.a5":
    "Servicing, yes: all four showrooms are official Wedison service centres. SuperCharge stations are available at the Jakarta, Bandung Barat, and Bekasi showrooms. The Bali showroom does not have a SuperCharge station yet.",
  "showroomPage.faq.q6": "When are the showrooms open?",
  "showroomPage.faq.a6":
    "Monday to Friday 10:00–19:00, Saturday and Sunday 10:00–17:00, and public holidays 10:00–16:00, local time.",
  "showroomPage.cta.title": "We look forward to seeing you.",
  "showroomPage.cta.desc":
    "Choose the showroom and time that suit you. We'll confirm it on WhatsApp.",

  // About Us
  "about.tag": "Our Story",
  "about.overview.p1":
    "Wedison is Indonesia's first fast-charging electric motorcycle company. Our work does not end at selling motorcycles. We also build the charging network that makes owning one practical day to day.",
  "about.overview.p2":
    "The motorcycles and the charging stations are designed as a single system, so ownership is coherent from the first day.",
  "about.mission.title": "Our Mission",
  "about.mission.p1":
    "To build an electric vehicle ecosystem that is complete, affordable, and genuinely dependable.",
  "about.mission.p2":
    "To make an electric motorcycle a sensible choice for households across Indonesia and Southeast Asia.",
  "about.values.title": "Our Core Values",
  "about.values.innovation.title": "Electric Vehicle Innovation",
  "about.values.innovation.description":
    "Developing energy-efficient electric vehicles at a price the wider market can reach, rather than a select few.",
  "about.values.partnerships.title": "Partnerships and Collaborations",
  "about.values.partnerships.description":
    "Working across industries to accelerate charging infrastructure and battery development.",
  "about.values.experience.title": "Ownership That Holds Together",
  "about.values.experience.description":
    "Motorcycles that are straightforward to ride, equipped with features owners use every day.",
  "about.projects.future.description":
    "Drawing on renewable energy to lower carbon emissions, and broadening the electric vehicle market so clean transport becomes more affordable.",
  "about.offers.motorcycles.title": "Electric Motorcycle Models",
  "about.offers.motorcycles.description":
    "Several models with distinct characters, from a compact commuter to a long-range maxi-scooter.",
  "about.offers.charging.title": "SuperCharge Stations",
  "about.offers.charging.description":
    "Fast-charging stations that bring a battery from 15% to 95% in 15 minutes, keeping stops brief.",
  "about.joinUs": "Join Our Mission",
  "about.joinUsDescription":
    "We are building electric transport in Indonesia designed for the long term. We would welcome your part in it.",
  "about.contactUs": "Contact Us",

  // about & contact page (redesign 2026-10)
  "aboutPage.hero.title": "We build the motorcycle, and the network that charges it.",
  "aboutPage.hero.imageAlt": "The Wedison office building",
  "aboutPage.intro.imageAlt": "The Wedison team at the office",
  "aboutPage.values.imageAlt": "A rider with a Wedison electric motorcycle",
  "aboutPage.eco.title": "One ecosystem, from the motorcycle to the charger",
  "aboutPage.eco.desc":
    "Every part is designed to work with the others, so owning an electric motorcycle feels easy every day.",
  "aboutPage.eco.motorcycles.cta": "See the lineup",
  "aboutPage.eco.charging.cta": "Discover SuperCharge",
  "aboutPage.eco.app.title": "The Wedison App",
  "aboutPage.eco.app.cta": "About the app",
  "aboutPage.eco.werigo.desc":
    "Wedison's electric motorcycle rental in Bali, delivered right to where you're staying.",
  "aboutPage.eco.werigo.cta": "Visit Werigo",
  "aboutPage.place.title": "Where we work",
  "aboutPage.place.desc":
    "Wedison's Indonesia main office is in Pondok Indah, South Jakarta, in the same building as our showroom and service centre. Feel free to drop by.",
  "aboutPage.place.cta": "See all showrooms",
  "aboutPage.place.imageMain": "Wedison Indonesia main office in Pondok Indah",
  "aboutPage.place.imageA": "The Wedison team workspace",
  "aboutPage.place.imageB": "The guest area at the Wedison office",
  "aboutPage.join.career": "See Open Roles",
  "contactPage.hero.title": "How can we help?",
  "contactPage.hero.desc":
    "Choose what you need below so your question reaches the right team straight away.",
  "contactPage.hero.imageAlt": "The customer service desk at a Wedison showroom",
  "contactPage.routes.label": "Choose what you need",
  "contactPage.routes.testRide.title": "Test ride or showroom visit",
  "contactPage.routes.testRide.desc":
    "Book a visit at your nearest showroom. It's free, and you don't need an ID or licence.",
  "contactPage.routes.testRide.action": "Book",
  "contactPage.routes.product.title": "Product and purchase questions",
  "contactPage.routes.product.desc":
    "Ask about models, prices or financing options with our team on WhatsApp.",
  "contactPage.routes.product.action": "Chat on WhatsApp",
  "contactPage.routes.service.title": "Service and warranty",
  "contactPage.routes.service.desc":
    "Contact your nearest showroom. Every location is also an official service centre.",
  "contactPage.routes.service.action": "Choose a showroom",
  "contactPage.routes.partnership.title": "Partnerships, corporate and media",
  "contactPage.routes.partnership.desc":
    "Tell us about your partnership idea or press request using the form below.",
  "contactPage.routes.partnership.action": "Fill in the form",
  "contactPage.routes.career.title": "Careers",
  "contactPage.routes.career.desc": "See our open roles, or send your CV to {email}.",
  "contactPage.routes.career.action": "See open roles",
  "contactPage.direct.title": "Direct contact",
  "contactPage.direct.phone": "Phone",
  "contactPage.direct.hours": "Service hours",
  "contactPage.branches.title": "Branch contacts",
  "contactPage.branches.desc":
    "For servicing, test rides or questions about a specific branch, contact that branch directly.",
  "contactPage.branches.all": "Go to the showroom page",
  "contactPage.faq.all": "See all FAQs",

  // Contact Page
  "contact.page.business.hours": "Monday - Friday: 10:00 AM - 7:00 PM, Saturday - Sunday: 10:00 AM - 5:00 PM (local time)",
  "contact.page.faqTitle": "Frequently Asked Questions",
  "contact.page.thankYou": "Thank You!",
  "contact.page.messageReceived":
    "We have received your message. Our team will contact you shortly.",
  "contact.page.sendAnother": "Send Another Message",
  "contact.page.sending": "Sending...",
  "contact.page.faq.q1": "How do I book a test ride?",
  "contact.page.faq.a1":
    "Visit any of our showrooms directly, or reserve a slot in advance through this site. Our team will accompany you throughout the ride.",
  "contact.page.faq.q2": "What warranty comes with a Wedison motorcycle?",
  "contact.page.faq.a2":
    "The battery, motor, and frame are covered for 3 years or 100,000 km, whichever comes first. Other components carry a 1 to 2 year warranty per the official list. The warranty covers manufacturing defects.",
  "contact.page.faq.q3": "How long does charging take?",
  "contact.page.faq.a3":
    "At a SuperCharge station, compatible motorcycles charge from 15% to 95% in about 15 minutes. On a household outlet, a full charge takes 4 to 6 hours for Bees, Athena, and Victory, and 8 to 10 hours for EdPower.",
  "contact.page.faq.q4": "Are financing options available?",
  "contact.page.faq.a4":
    "Yes. We offer several installment plans, and our team can help you select the one best suited to your budget.",

  // calculator
  "calculator.page.tag": "Saving Calculator",
  "calculator.page.title": "Calculate ",
  "calculator.page.titleHighlight": "Your Savings Now",
  "calculator.page.description":
    "Adjust the slider to compare your current monthly petrol costs against a Wedison, and see the difference for yourself.",
  "calculator.page.battery": "Battery",
  "calculator.page.monthlyTitle": "Monthly Expenses",
  "calculator.page.monthlyCostType": "Cost Type",
  "calculator.page.monthlyElectricityCost": "Electricity Cost",
  "calculator.page.monthlyMaintenanceCost": "Maintenance Cost",
  "calculator.page.monthlyFuelCost": "Fuel Cost",
  "calculator.page.monthlyTotalExpenses": "Total Expenses",
  "calculator.page.savingTitle": "Savings With Wedison",
  "calculator.page.savingMonthlySavings": "Monthly Savings",
  "calculator.page.savingAnnualSavings": "Annual Savings",
  "calculator.page.distance": "Your Daily Distances",
  "calculator.page.tnc1":
    "*Maintenance cost include routine service. excluding front and rear tire replacement",
  "calculator.page.tnc2":
    "**Pertalite fuel (BBM) costs are based on prices as of December 2024",
  "calculator.page.cta": "Prove Yourself",

  // specifications accordion
  "specs.category.engine": "Engine",
  "specs.category.engine.motorType": "Motor Type",
  "specs.category.engine.motorPower": "Motor Power",
  "specs.category.engine.topSpeed": "Top Speed",
  "specs.category.engine.acceleration": "Acceleration (0-50 km/h)",

  "specs.category.battery": "Battery",
  "specs.category.battery.batteryType": "Battery Type",
  "specs.category.battery.batteryCapacity": "Battery Capacity",
  "specs.category.battery.voltage": "Voltage",
  "specs.category.battery.chargingTimeSuperCharge":
    "Charging Time with SuperCharge (15-95%)",
  "specs.category.battery.chargingTimeHome":
    "Charging Time with Home Charging (0-100%)",
  "specs.category.battery.range": "Cruising Range",

  "specs.category.brake": "Brake",
  "specs.category.brake.frontBrake": "Front Brake",
  "specs.category.brake.rearBrake": "Rear Brake",
  "specs.category.brake.cbsSupport": "CBS",

  "specs.category.dimension": "Dimension",
  "specs.category.dimension.length": "Length",
  "specs.category.dimension.width": "Width",
  "specs.category.dimension.height": "Height",
  "specs.category.dimension.wheelbase": "Wheelbase",
  "specs.category.dimension.seatHeight": "Seat Height",
  "specs.category.dimension.weight": "Weight",
  "specs.category.dimension.groundClearance": "Ground Clearance",

  "specs.category.tire": "Tire",
  "specs.category.tire.frontTire": "Front Tire",
  "specs.category.tire.rearTire": "Rear Tire",

  "specs.category.suspension": "Suspension",
  "specs.category.suspension.frontSuspension": "Front Suspension",
  "specs.category.suspension.rearSuspension": "Rear Suspension",

  //edmax
  "edmax.title": "EdPower – Powerful & Smart Electric Motorcycle from Wedison",
  "edmax.description":
    "Edmax is Wedison's flagship electric motorcycle with 86km/h top speed, advanced headunit (CarPlay & Android Auto), and SuperCharge support.",

  "edmax.hero.tag": "Flagship Model",
  "edmax.hero.title": "Ride the Future with",
  "edmax.hero.titleHighlight": "EdPower",
  "edmax.hero.description":
    "Powerful, quick to charge, and fully electric. Built for riders who cover longer distances.",
  "edmax.hero.orderNow": "Order Now",
  "edmax.hero.downloadBrochure": "Download Brochure",

  "edmax.feature1.tag": "Smart Display",
  "edmax.feature1.title": "A Touchscreen Paired to Your Phone",
  "edmax.feature1.subtitle":
    "Wireless Apple CarPlay & Android Auto, Full Touchscreen Display",
  "edmax.feature1.description":
    "Navigation, music, and calls are displayed on the color touchscreen. Apple CarPlay and Android Auto connect without a cable.",
  "edmax.feature1.range": "Range",
  "edmax.feature1.efficient": "Efficient",
  "edmax.feature1.energyUse": "Energy Use",
  "edmax.feature1.realtime": "Real-time",
  "edmax.feature1.rangeIndicator": "Range Indicator",

  "edmax.feature2.tag": "SuperCharge",
  "edmax.feature2.title": "Power Up in Minutes",
  "edmax.feature2.subtitle": "SuperCharge Technology",
  "edmax.feature2.description":
    "From 15% to 95% in 15 minutes, roughly the length of a coffee break before you are on the road again.",
  "edmax.feature2.charge": "15% to 95% Charge",
  "edmax.feature2.universal": "Universal",
  "edmax.feature2.chargingPort": "Charging Port",
  "edmax.feature2.smart": "Smart",
  "edmax.feature2.chargingApp": "Charging App",

  "edmax.feature3.title": "Designed to Turn Heads",
  "edmax.feature3.subtitle": "Edgy. Sporty. Iconic.",
  "edmax.feature3.description":
    "Defined body lines and sharp angles make EdPower recognizable from a distance.",
  "edmax.feature3.aerodynamic": "Aerodynamic",
  "edmax.feature3.design": "Design",
  "edmax.feature3.led": "LED",
  "edmax.feature3.lighting": "Lighting",
  "edmax.feature3.premium": "Premium",
  "edmax.feature3.materials": "Materials",

  "edmax.color.title": "Choose Your",
  "edmax.color.titleHighlight": "Style",
  "edmax.color.description":
    "Select your preferred EdPower color and view it here.",

  "edmax.specs.title": "Specifications",
  "edmax.specs.description":
    "Full technical details for the EdPower electric motorcycle.",
  "edmax.specs.engine": "Engine",
  "edmax.specs.battery": "Battery",
  "edmax.specs.brake": "Brake",
  "edmax.specs.dimension": "Dimension",
  "edmax.specs.tire": "Tire",
  "edmax.specs.suspension": "Suspension",

  // edpower
  "edpower.productPage.hero.imageAlt":
    "Navy EdPower parked outside a light stone building",
  "edpower.productPage.hero.title": "EDPOWER",
  "edpower.productPage.hero.description": "The Future of Electric Riding",
  "edpower.productPage.hero.ctaPrimary": "Pesan Sekarang",
  "edpower.productPage.hero.ctaSecondary": "Unduh Brosur",

  "edpower.productPage.techSpecs1.title": 200,
  "edpower.productPage.techSpecs1.unit": "km",
  "edpower.productPage.techSpecs1.desc": "Cruising Range",

  "edpower.productPage.techSpecs2.title": 15,
  "edpower.productPage.techSpecs2.unit": "minutes",
  "edpower.productPage.techSpecs2.desc":
    "Charge from 15% to 95% with SuperCharge",

  "edpower.productPage.techSpecs3.title": 90,
  "edpower.productPage.techSpecs3.unit": "km/h",
  "edpower.productPage.techSpecs3.desc": "Top Speed",

  "edpower.productPage.productOverview.imageAlt":
    "EdPower in side profile, showing the wide seat and long body",
  "edpower.productPage.productOverview.title":
    "Flagship Power, Unrivaled Comfort.",
  "edpower.productPage.productOverview.description":
    "EdPower is the largest motorcycle in the Wedison range. The saddle is wide, the riding position is relaxed, and range reaches 200 km on a single charge. The display pairs with your phone, the underseat compartment holds two helmets, and there is power in reserve for trips beyond the city.",

  "edpower.productPage.productHighlight1.imageAlt":
    "EdPower cockpit with its TFT display and handlebar controls",
  "edpower.productPage.productHighlight1.title":
    "Wireless Apple CarPlay & Android Auto",
  "edpower.productPage.productHighlight1.description":
    "Pair your phone via wireless Apple CarPlay or Android Auto. Navigation, calls, and music are all presented on the EdPower display.",

  "edpower.productPage.productHighlight2.imageAlt":
    "Underseat storage, lid open, revealing extra-large compartment",
  "edpower.productPage.productHighlight2.title": "XXL Underseat Storage",
  "edpower.productPage.productHighlight2.description":
    "The underseat compartment accommodates two helmets at once, or a full bag of groceries, with no additional luggage required.",

  "edpower.productPage.productHighlight3.imageAlt":
    "Rear three-quarter angle highlighting EdPower’s broad stance and wide seat",
  "edpower.productPage.productHighlight3.title": "Wide Seat, Relaxed Position",
  "edpower.productPage.productHighlight3.description":
    "A wide, well-padded seat and an upright riding position make long rides far less tiring, for the pillion as much as the rider.",

  "edpower.productPage.productHighlight4.imageAlt":
    "Front shot showing advanced LED headlamps and modern bodywork",
  "edpower.productPage.productHighlight4.title":
    "A Design That Draws Attention",
  "edpower.productPage.productHighlight4.description":
    "An assertive front end, full LED lighting, and a cleanly sculpted tail. EdPower stands out even at a standstill.",

  "edpower.productPage.productHighlight5.imageAlt":
    " Battery/range indicator on the dashboard, close-up",
  "edpower.productPage.productHighlight5.title": "Class-Leading 200 km Range",
  "edpower.productPage.productHighlight5.description":
    "A single charge takes EdPower up to 200 km, enough for a week of city riding or one journey out of town.",

  "edpower.productPage.chargingOverview.imageAlt":
    "EdPower parked at a Wedison showroom with SuperCharge and home charger visible",
  "edpower.productPage.chargingOverview.title": "Two Ways to Charge",
  "edpower.productPage.chargingOverview.description":
    "When time is short, a SuperCharge station at any Wedison showroom completes the job in 15 minutes. When it is not, an overnight charge at home leaves the battery full by morning.",

  "edpower.productPage.chargingHighlight1.imageAlt":
    "EdPower connected to a Wedison SuperCharge station",
  "edpower.productPage.chargingHighlight1.title": "Wedison SuperCharge",
  "edpower.productPage.chargingHighlight1.description": (
    <>
      Charge from 15% to 95% in 15 minutes, suited to a brief stop between
      errands. Available at the Jakarta, Bandung Barat, and Bekasi showrooms.{" "}
      <LocaleLink href="/super-charge" className="underline text-primary">
        Learn More
      </LocaleLink>
    </>
  ),

  "edpower.productPage.chargingHighlight2.imageAlt":
    "EdPower plugged into a home charger in a clean, modern garage",
  "edpower.productPage.chargingHighlight2.title": "Charging at Home",
  "edpower.productPage.chargingHighlight2.description":
    "Connect the charger overnight and the battery is full by morning. A standard household socket is all that is required.",

  "edpower.specs.engine.motorType": "Brushless DC Motor",
  "edpower.specs.engine.motorPower": "4 kW",
  "edpower.specs.engine.topSpeed": "90 km/h",
  "edpower.specs.engine.acceleration": "7.9 seconds",
  "edpower.specs.battery.batteryType": "Lithium-ion (LFP)",
  "edpower.specs.battery.batteryCapacity": "5 kWh",
  "edpower.specs.battery.voltage": "76.8 Volt",
  "edpower.specs.battery.chargingTimeSuperCharge": "15 minutes",
  "edpower.specs.battery.chargingTimeHome": "8 - 10 hours",
  "edpower.specs.battery.range": "200 km",
  "edpower.specs.brake.frontBrake": "Disc Brake",
  "edpower.specs.brake.rearBrake": "Disc Brake",
  "edpower.specs.brake.cbsSupport": "Yes",
  "edpower.specs.dimension.length": "2.000 mm",
  "edpower.specs.dimension.width": "710 mm",
  "edpower.specs.dimension.height": "1.200 mm",
  "edpower.specs.dimension.wheelbase": "1.450 mm",
  "edpower.specs.dimension.groundClearance": "160 mm",
  "edpower.specs.dimension.seatHeight": "740 mm",
  "edpower.specs.dimension.weight": "140 kg",
  "edpower.specs.tire.frontTire": "100/80-14",
  "edpower.specs.tire.rearTire": "120/70-14",
  "edpower.specs.suspension.frontSuspension": "Hydraulic Telescopic",
  "edpower.specs.suspension.rearSuspension": "Hydraulic Telescopic",

  // Dash Page
  "dash.title": "Dash – Electric Delivery Bike with Flexible Cargo Mounting",
  "dash.description":
    "Dash is an electric motorcycle built for delivery. Equipped with rear cargo mount, front basket, and ideal for logistics, food delivery, and courier business.",

  "dash.hero.tag": "Delivery Bike",
  "dash.hero.title": "Maximum Efficiency for ",
  "dash.hero.titleHighlight": "Every Delivery",
  "dash.hero.description":
    "An electric motorcycle built for work: durable enough for all-day use, and inexpensive to run.",
  "dash.hero.orderNow": "Order Now",
  "dash.hero.downloadBrochure": "Download Brochure",

  "dash.feature1.tag": "Endless Delivery",
  "dash.feature1.title": "Designed for Limitless Delivery",
  "dash.feature1.subtitle": "Flexible rear slot for any box type",
  "dash.feature1.description":
    "The rear mount accepts a coolbox, a container, or whichever case your deliveries require. It fastens securely and stays stable on the road.",

  "dash.feature2.tag": "Built for Delivery",
  "dash.feature2.title": "One Seat, Endless Destinations",
  "dash.feature2.subtitle": "Compact, efficient, and purpose-built",
  "dash.feature2.description":
    "Omitting the passenger seat makes Dash lighter and gentler on the battery. Well suited to food delivery, parcels, and light logistics.",

  "dash.color.title": "Choose Your",
  "dash.color.titleHighlight": "Color",
  "dash.color.description":
    "Select your preferred Dash color and view it here.",

  "dash.specs.title": "Specifications",
  "dash.specs.description":
    "Full technical details for the Dash electric motorcycle.",
  "dash.specs.engine": "Engine",
  "dash.specs.battery": "Battery",
  "dash.specs.brake": "Brake",
  "dash.specs.dimension": "Dimension",
  "dash.specs.tire": "Tire",
  "dash.specs.suspension": "Suspension",

  //victory

  "victory.hero.tag": "Sporty Scooter",
  "victory.hero.title": "Own the Streets with",
  "victory.hero.titleHighlight": "Style and Performance",
  "victory.hero.description":
    "A sporty electric scooter with a slim body. Straightforward to live with day to day, and distinctive to look at.",
  "victory.hero.orderNow": "Order Now",
  "victory.hero.downloadBrochure": "Download Brochure",

  "victory.feature1.tag": "City Ride Comfort",
  "victory.feature1.title": "Perfect Size for Urban Roads",
  "victory.feature1.subtitle": "Not too small, not too bulky",
  "victory.feature1.description":
    "The proportions suit city use: narrow enough for tight streets, yet stable at higher speeds.",

  "victory.feature2.tag": "Sporty Design",
  "victory.feature2.title": "Bold Looks, Modern Feel",
  "victory.feature2.subtitle": "Inspired by performance scooters",
  "victory.feature2.description":
    "The bodywork draws its lines from sport scooters, for riders who want a distinctive presence without sacrificing efficiency.",

  "victory.color.title": "Choose Your",
  "victory.color.titleHighlight": "Style",
  "victory.color.description":
    "Pick your favorite Victory color and see it in action.",

  // ====

  "victory.productPage.hero.imageAlt": "Gray Victory parked in a modern urban courtyard",
  "victory.productPage.hero.title": "VICTORY",
  "victory.productPage.hero.description":
    "Conquer the streets with style and performance.",
  "victory.productPage.hero.ctaPrimary": "Order Now",
  "victory.productPage.hero.ctaSecondary": "Download Brochure",

  "victory.productPage.techSpecs1.title": 120,
  "victory.productPage.techSpecs1.unit": "km",
  "victory.productPage.techSpecs1.desc": (
    <>
      <p>Cruising Range</p>
      <p className="text-xs text-gray-500">*with Extended Battery</p>
    </>
  ),

  "victory.productPage.techSpecs2.title": 15,
  "victory.productPage.techSpecs2.unit": "minutes",
  "victory.productPage.techSpecs2.desc":
    "Charge from 15% to 95% with SuperCharge",

  "victory.productPage.techSpecs3.title": 85,
  "victory.productPage.techSpecs3.unit": "km/h",
  "victory.productPage.techSpecs3.desc": "Top Speed",

  "victory.productPage.productOverview.imageAlt": "Gray Victory",
  "victory.productPage.productOverview.title": "Sporty and Agile in the City.",
  "victory.productPage.productOverview.description":
    "Victory is built for city streets. The long wheelbase keeps it composed, CBS disc brakes at both ends make stopping more predictable, and range reaches 120 km on a charge. When the battery runs low, SuperCharge restores it in 15 minutes.",

  "victory.productPage.productHighlight1.imageAlt": "Victory Front look",
  "victory.productPage.productHighlight1.title": "Signature Sporty Design",
  "victory.productPage.productHighlight1.description":
    "An aerodynamic body with defined lines and angular LED lighting makes Victory easy to identify, even among traffic at the lights.",

  "victory.productPage.productHighlight2.imageAlt":
    "Close-up of the Victory rear tire and suspension",
  "victory.productPage.productHighlight2.title": "Steady on Rough Roads",
  "victory.productPage.productHighlight2.description":
    "Wide, high-grip tires and hydraulic suspension keep Victory settled, whether the surface is smooth or heavily potholed.",

  "victory.productPage.productHighlight3.imageAlt":
    "Open Victory SuperCharge port on the left inner panel",
  "victory.productPage.productHighlight3.title": "SuperCharge Ready",
  "victory.productPage.productHighlight3.description":
    "Charge from 15% to 95% in 15 minutes at a SuperCharge station, or charge at home when time allows.",

  "victory.productPage.chargingOverview.imageAlt":
    "Victory parked at a Wedison showroom, SuperCharge station in view",
  "victory.productPage.chargingOverview.title": "Charge However Suits You",
  "victory.productPage.chargingOverview.description":
    "Use a SuperCharge station at a Wedison showroom when time is short, or charge gradually at home overnight. Either approach is straightforward.",

  "victory.productPage.chargingHighlight1.imageAlt":
    "Victory at a Wedison SuperCharge station, cable connected",
  "victory.productPage.chargingHighlight1.title": "Ultra-Fast SuperCharge",
  "victory.productPage.chargingHighlight1.description": (
    <>
      Go from 15% to 95% in 15 minutes, enough time for a short break on a busy
      day. Available at the Jakarta, Bandung Barat, and Bekasi showrooms.{" "}
      <LocaleLink href="/super-charge" className="underline text-primary">
        Learn More
      </LocaleLink>
    </>
  ),

  "victory.productPage.chargingHighlight2.imageAlt":
    "Victory plugged into a home charger in a modern garage setting",
  "victory.productPage.chargingHighlight2.title": "Everyday Home Charging",
  "victory.productPage.chargingHighlight2.description":
    "Charge overnight and the battery is full by morning. The home charger is supplied with the motorcycle.",

  "victory.specs.engine.motorType": "Brushless DC Motor",
  "victory.specs.engine.motorPower": "3 kW",
  "victory.specs.engine.topSpeed": "85 km/h",
  "victory.specs.engine.acceleration": "6.5 seconds",
  "victory.specs.battery.batteryType": "Lithium-ion (LFP)",
  "victory.specs.battery.batteryCapacity":
    "2.5 kWh (Regular Battery) / 3.4 kWh (Extended Battery)",
  "victory.specs.battery.voltage": "76.8 Volt",
  "victory.specs.battery.chargingTimeSuperCharge": "15 minutes",
  "victory.specs.battery.chargingTimeHome": "4 - 6 hours",
  "victory.specs.battery.range":
    "110 km (Regular Battery) / 120 km (Extended Battery)",
  "victory.specs.brake.frontBrake": "Disc Brake",
  "victory.specs.brake.rearBrake": "Disc Brake",
  "victory.specs.brake.cbsSupport": "Yes",
  "victory.specs.dimension.length": "1.950 mm",
  "victory.specs.dimension.width": "690 mm",
  "victory.specs.dimension.height": "1.130 mm",
  "victory.specs.dimension.wheelbase": "1.380 mm",
  "victory.specs.dimension.groundClearance": "140 mm",
  "victory.specs.dimension.seatHeight": "765 mm",
  "victory.specs.dimension.weight": "116.5 kg",
  "victory.specs.tire.frontTire": "90/90-14",
  "victory.specs.tire.rearTire": "100/80-14",
  "victory.specs.suspension.frontSuspension": "Hydraulic Telescopic",
  "victory.specs.suspension.rearSuspension": "Hydraulic Telescopic",

  // ===================== BEES PRO (pre-launch) =====================
  // Draft copy by Claude 2026-11-16, pending Codex review (docs/new-products/CODEX-BRIEF.md).
  // Spec figures stay "-" until official data is available; never fill in guesses.
  "bees-pro.productPage.hero.imageAlt":
    "Silver Wedison Bees Pro in a front three-quarter studio view",
  "bees-pro.productPage.hero.title": "BEES PRO",
  "bees-pro.productPage.hero.description": "Sharp lines. A sporty presence.",

  "bees-pro.productPage.techSpecs1.title": 100,
  "bees-pro.productPage.techSpecs1.unit": "km",
  "bees-pro.productPage.techSpecs1.desc": "Cruising Range",

  "bees-pro.productPage.techSpecs2.title": 15,
  "bees-pro.productPage.techSpecs2.unit": "minutes",
  "bees-pro.productPage.techSpecs2.desc":
    "Charge from 15% to 95% with SuperCharge",

  "bees-pro.productPage.techSpecs3.title": 60,
  "bees-pro.productPage.techSpecs3.unit": "km/h",
  "bees-pro.productPage.techSpecs3.desc": "Top Speed",

  "bees-pro.productPage.productOverview.imageAlt":
    "Side profile of a silver Wedison Bees Pro in a studio",
  "bees-pro.productPage.productOverview.title": "Sporty from Every Angle",
  "bees-pro.productPage.productOverview.description":
    "Bees Pro is made for riders who want to stand out on city streets. Its lines are sharp, its details are clean, and its battery is ready for SuperCharge when your day gets busy. One motorcycle for the daily routine and for plans that come up at short notice.",

  "bees-pro.productPage.productHighlight1.imageAlt":
    "Close-up of the angular front light and silver fairing on the Bees Pro",
  "bees-pro.productPage.productHighlight1.title": "Angular Front Lights",
  "bees-pro.productPage.productHighlight1.description":
    "The front lights follow the sharp lines of the silver bodywork, giving the Bees Pro a sporty face.",

  "bees-pro.productPage.productHighlight2.imageAlt":
    "Bees Pro storage compartment with the seat open",
  "bees-pro.productPage.productHighlight2.title": "Under-Seat Storage",
  "bees-pro.productPage.productHighlight2.description":
    "Lift the seat to store small items like gloves or folded rain gear and keep the footboard clear.",

  "bees-pro.productPage.productHighlight3.imageAlt":
    "Open SuperCharge port on the left inner panel of the Bees Pro",
  "bees-pro.productPage.productHighlight3.title": "SuperCharge Within Reach",
  "bees-pro.productPage.productHighlight3.description":
    "Open the port cover on the left inner panel to plug in the SuperCharge cable.",

  "bees-pro.productPage.chargingOverview.imageAlt":
    "Silver Wedison Bees Pro in a charging bay",
  "bees-pro.productPage.chargingOverview.title": "Two Ways to Charge",
  "bees-pro.productPage.chargingOverview.description":
    "Stop at SuperCharge when time is short, or charge gradually at home while you rest. Bees Pro is ready for both.",

  "bees-pro.productPage.chargingHighlight1.imageAlt":
    "Wedison SuperCharge cable plugged into the left inner panel of the Bees Pro",
  "bees-pro.productPage.chargingHighlight1.title": "SuperCharge in 15 Minutes",
  "bees-pro.productPage.chargingHighlight1.description": (
    <>
      From 15% to 95% in 15 minutes, about the length of a coffee break on a
      busy day. Available at the Jakarta, Bandung Barat, and Bekasi showrooms.{" "}
      <LocaleLink href="/super-charge" className="underline text-primary">
        Learn More
      </LocaleLink>
    </>
  ),

  "bees-pro.productPage.chargingHighlight2.imageAlt":
    "Home charger connected to the port below the Bees Pro seat in a carport",
  "bees-pro.productPage.chargingHighlight2.title": "Everyday Home Charging",
  "bees-pro.productPage.chargingHighlight2.description":
    "Plug in at home while you rest, then carry on without a detour to recharge.",

  "bees-pro.specs.engine.motorType": "Brushless DC Motor",
  "bees-pro.specs.engine.motorPower": "1.5 kW",
  "bees-pro.specs.engine.topSpeed": "60 km/h",
  "bees-pro.specs.engine.acceleration": "19.3 seconds",
  "bees-pro.specs.battery.batteryType": "Lithium-ion (LFP)",
  "bees-pro.specs.battery.batteryCapacity": "2.5 kWh",
  "bees-pro.specs.battery.voltage": "76.8 Volt",
  "bees-pro.specs.battery.chargingTimeSuperCharge": "15 minutes",
  "bees-pro.specs.battery.chargingTimeHome": "4 - 6 hours",
  "bees-pro.specs.battery.range": "100 km",
  "bees-pro.specs.brake.frontBrake": "Disc Brake",
  "bees-pro.specs.brake.rearBrake": "Disc Brake",
  "bees-pro.specs.brake.cbsSupport": "No",
  "bees-pro.specs.dimension.length": "1.790 mm",
  "bees-pro.specs.dimension.width": "670 mm",
  "bees-pro.specs.dimension.height": "1.110 mm",
  "bees-pro.specs.dimension.wheelbase": "1.370 mm",
  "bees-pro.specs.dimension.groundClearance": "180 mm",
  "bees-pro.specs.dimension.seatHeight": "780 mm",
  "bees-pro.specs.dimension.weight": "80 kg",
  "bees-pro.specs.tire.frontTire": "100/80-12",
  "bees-pro.specs.tire.rearTire": "100/80-12",
  "bees-pro.specs.suspension.frontSuspension": "Hydraulic Telescopic",
  "bees-pro.specs.suspension.rearSuspension": "Hydraulic Telescopic",

  // ===================== TANK (pre-launch) =====================
  "tank.productPage.hero.imageAlt": "Rider on a green Wedison Tank on a rocky trail at sunset",
  "tank.productPage.hero.title": "TANK",
  "tank.productPage.hero.description":
    "Rugged character. Utility in every detail.",

  "tank.productPage.techSpecs1.title": 100,
  "tank.productPage.techSpecs1.unit": "km",
  "tank.productPage.techSpecs1.desc": "Cruising Range",

  "tank.productPage.techSpecs2.title": 15,
  "tank.productPage.techSpecs2.unit": "minutes",
  "tank.productPage.techSpecs2.desc": "Charge from 15% to 95% with SuperCharge",

  "tank.productPage.techSpecs3.title": 70,
  "tank.productPage.techSpecs3.unit": "km/h",
  "tank.productPage.techSpecs3.desc": "Top Speed",

  "tank.productPage.productOverview.imageAlt": "Side view of a green Wedison Tank STREET on a rocky trail",
  "tank.productPage.productOverview.title": "Built to Work Hard",
  "tank.productPage.productOverview.description":
    "Choose STREET for a passenger seat with a backrest, or HAUL for a rear rack that carries a box or gear. Protective bars support everyday use, and SuperCharge helps keep charging stops short.",

  "tank.productPage.productHighlight1.imageAlt": "Tubular rear rack behind the seat of a green Wedison Tank HAUL",
  "tank.productPage.productHighlight1.title": "HAUL’s Rear Rack",
  "tank.productPage.productHighlight1.description": "Secure a box or strap your gear directly to the rear rack.",

  "tank.productPage.productHighlight2.imageAlt":
    "Front three-quarter view of the Wedison Tank with its tubular rack above the headlamp and protective frame on a rocky trail",
  "tank.productPage.productHighlight2.title": "A Protective Frame All Around",
  "tank.productPage.productHighlight2.description":
    "Protective bars at the front and sides help guard the bodywork against minor knocks, whether you are parking in a tight spot or riding over rough roads.",

  "tank.productPage.productHighlight3.imageAlt": "Close-up of the open Tank SuperCharge port recessed in the left inner dashboard",
  "tank.productPage.productHighlight3.title": "SuperCharge Ready",
  "tank.productPage.productHighlight3.description":
    "Charge from 15% to 95% in 15 minutes at a SuperCharge station. A short break, then back to work.",

  "tank.productPage.chargingOverview.imageAlt": "Green Wedison Tank STREET connected to SuperCharge at a roadside stop",
  "tank.productPage.chargingOverview.title": "Charging That Fits Your Schedule",
  "tank.productPage.chargingOverview.description":
    "When the day is packed, SuperCharge at a Wedison showroom fills the battery in 15 minutes. Outside working hours, simply charge at home.",

  "tank.productPage.chargingHighlight1.imageAlt":
    "Wedison Tank connected to SuperCharge through the inlet inside the left dashboard recess at a roadside charging stop",
  "tank.productPage.chargingHighlight1.title": "15 Minutes, Then Back on the Road",
  "tank.productPage.chargingHighlight1.description": (
    <>
      From 15% to 95% in 15 minutes while you take a short break. Available at
      the Jakarta, Bandung Barat, and Bekasi showrooms.{" "}
      <LocaleLink href="/super-charge" className="underline text-primary">
        Learn More
      </LocaleLink>
    </>
  ),

  "tank.productPage.chargingHighlight2.imageAlt":
    "Wedison Tank connected to a home charger through the socket on the front of the seat base, with the saddle closed",
  "tank.productPage.chargingHighlight2.title": "Charge at Home After Work",
  "tank.productPage.chargingHighlight2.description":
    "Plug Tank in at home when the working day is done, and start the next one with a charged battery.",

  "tank.specs.engine.motorType": "Brushless DC Motor",
  "tank.specs.engine.motorPower": "3 kW",
  "tank.specs.engine.topSpeed": "70 km/h",
  "tank.specs.engine.acceleration": "6.5 seconds",
  "tank.specs.battery.batteryType": "Lithium-ion (LFP)",
  "tank.specs.battery.batteryCapacity": "3.4 kWh",
  "tank.specs.battery.voltage": "76.8 Volt",
  "tank.specs.battery.chargingTimeSuperCharge": "15 minutes",
  "tank.specs.battery.chargingTimeHome": "4 - 6 hours",
  "tank.specs.battery.range": "100 km",
  "tank.specs.brake.frontBrake": "Disc Brake",
  "tank.specs.brake.rearBrake": "Disc Brake",
  "tank.specs.brake.cbsSupport": "Yes",
  "tank.specs.dimension.length": "1.880 mm",
  "tank.specs.dimension.width": "730 mm",
  "tank.specs.dimension.height": "1.195 mm",
  "tank.specs.dimension.wheelbase": "1.380 mm",
  "tank.specs.dimension.groundClearance": "150 mm",
  "tank.specs.dimension.seatHeight": "775 mm",
  "tank.specs.dimension.weight": "130 kg",
  "tank.specs.tire.frontTire": "100/80-12",
  "tank.specs.tire.rearTire": "100/80-12",
  "tank.specs.suspension.frontSuspension": "Hydraulic Telescopic",
  "tank.specs.suspension.rearSuspension": "Hydraulic Telescopic",

  //athena

  // "athena.hero.tag": "Retro Electric Scooter",
  // "athena.hero.title": "Iconic Design with",
  // "athena.hero.titleHighlight": "Classic & Modern Touch",
  // "athena.hero.description":
  //   "Athena blends retro-classic aesthetics with modern EV performance — timeless style meets cutting-edge electric mobility.",
  // "athena.hero.orderNow": "Order Now",
  // "athena.hero.downloadBrochure": "Download Brochure",

  // "athena.feature1.tag": "Comfortable Ride",
  // "athena.feature1.title": "Comfort on the Road, Beauty in Motion",
  // "athena.feature1.subtitle": "Ergonomic design, smooth ride quality",
  // "athena.feature1.description":
  //   "Athena's ergonomic riding posture and smooth suspension deliver a stylish yet relaxed experience — perfect for city cruising.",

  // "athena.feature2.tag": "Modern EV Tech",
  // "athena.feature2.title": "Retro Style, Modern Power",
  // "athena.feature2.subtitle": "Classic look, electric performance",
  // "athena.feature2.description":
  //   "Combining vintage appeal with powerful EV tech, Athena gives you a fun, efficient, and future-ready ride without sacrificing style.",
  // "athena.color.description":
  //   "Pick your favorite Athena color and see it in action.",

  "athena.productPage.hero.imageAlt": "Olive green Athena parked in a covered café courtyard",
  "athena.productPage.hero.title": "ATHENA",
  "athena.productPage.hero.description": "Retro Style, Modern Power",
  "athena.productPage.hero.ctaPrimary": "Order Now",
  "athena.productPage.hero.ctaSecondary": "Download Brochure",

  "athena.productPage.techSpecs1.title": 120,
  "athena.productPage.techSpecs1.unit": "km",
  "athena.productPage.techSpecs1.desc": (
    <>
      <p>Cruising Range</p>
      <p className="text-xs text-gray-500">*with Extended Battery</p>
    </>
  ),

  "athena.productPage.techSpecs2.title": 15,
  "athena.productPage.techSpecs2.unit": "minutes",
  "athena.productPage.techSpecs2.desc":
    "Charge from 15% to 95% with SuperCharge",

  "athena.productPage.techSpecs3.title": 85,
  "athena.productPage.techSpecs3.unit": "km/h",
  "athena.productPage.techSpecs3.desc": "Top Speed",

  "athena.productPage.productOverview.imageAlt": "Green Athena",
  "athena.productPage.productOverview.title": "Timeless Elegance, Recharged",
  "athena.productPage.productOverview.description":
    "Athena adopts the form of a classic European scooter and replaces the engine with an electric drivetrain. The result draws attention without generating noise. Range reaches 120 km on a charge, CBS disc brakes are fitted at both ends, and the suspension is hydraulic. Charge rapidly at a Wedison showroom, or gradually at home.",

  "athena.productPage.productHighlight1.imageAlt": "Head unit Athena",
  "athena.productPage.productHighlight1.title": "Athena’s Digital Speedometer",
  "athena.productPage.productHighlight1.description":
    "The Athena LCD panel is bright and legible at a glance, even in daylight. It presents only the essentials, keeping your attention on the road.",

  "athena.productPage.productHighlight2.imageAlt": "Athena SuperCharge",
  "athena.productPage.productHighlight2.title": "SuperCharge",
  "athena.productPage.productHighlight2.description":
    "At a SuperCharge station, Athena charges from 15% to 95% in 15 minutes. At home, a full charge from 0% takes about 4 to 6 hours.",

  "athena.productPage.productHighlight3.imageAlt": "CBS Breaking System Athena",
  "athena.productPage.productHighlight3.title": "Designed for the City",
  "athena.productPage.productHighlight3.description":
    "CBS disc brakes at both wheels distribute braking force automatically, while wide tires keep the motorcycle stable under sudden braking.",

  "athena.productPage.chargingOverview.imageAlt":
    "Green Athena with SuperCharge and Home Charging",
  "athena.productPage.chargingOverview.title": "Charging Made Effortless",
  "athena.productPage.chargingOverview.description":
    "For everyday use, charge Athena at home. When you are out and time is limited, stop at a SuperCharge station in any Wedison showroom.",

  "athena.productPage.chargingHighlight1.imageAlt": "Athena with SuperCharge",
  "athena.productPage.chargingHighlight1.title": "15-Minute SuperCharge",
  "athena.productPage.chargingHighlight1.description": (
    <>
      SuperCharge takes the battery from 15% to 95% in 15 minutes, so you are
      not standing around waiting to move again.{" "}
      <LocaleLink href="/super-charge" className="underline text-primary">
        Learn More
      </LocaleLink>
    </>
  ),

  "athena.productPage.chargingHighlight2.imageAlt": "Athena with Home Charger",
  "athena.productPage.chargingHighlight2.title": "Charging at Home",
  "athena.productPage.chargingHighlight2.description":
    "Charge overnight, or at whatever hour suits you. The home charger is included and operates silently.",

  "athena.specs.engine.motorType": "Brushless DC Motor",
  "athena.specs.engine.motorPower": "3 kW",
  "athena.specs.engine.topSpeed": "85 km/h",
  "athena.specs.engine.acceleration": "6.5 seconds",
  "athena.specs.battery.batteryType": "Lithium-ion (LFP)",
  "athena.specs.battery.batteryCapacity":
    "2.5 kWh (Regular Battery) / 3.4 kWh (Extended Battery)",
  "athena.specs.battery.voltage": "76.8 Volt",
  "athena.specs.battery.chargingTimeSuperCharge": "15 minutes",
  "athena.specs.battery.chargingTimeHome": "4 - 6 hours",
  "athena.specs.battery.range":
    "110 km (Regular Battery) / 120 km (Extended Battery)",
  "athena.specs.brake.frontBrake": "Disc Brake",
  "athena.specs.brake.rearBrake": "Disc Brake",
  "athena.specs.brake.cbsSupport": "Yes",
  "athena.specs.dimension.length": "1.850 mm",
  "athena.specs.dimension.width": "750 mm",
  "athena.specs.dimension.height": "1.155 mm",
  "athena.specs.dimension.wheelbase": "1.350 mm",
  "athena.specs.dimension.groundClearance": "160 mm",
  "athena.specs.dimension.seatHeight": "775 mm",
  "athena.specs.dimension.weight": "113.5 kg",
  "athena.specs.tire.frontTire": "100/80-12",
  "athena.specs.tire.rearTire": "100/80-12",
  "athena.specs.suspension.frontSuspension": "Hydraulic Telescopic",
  "athena.specs.suspension.rearSuspension": "Hydraulic Telescopic",

  //mini
  "bees.hero.tag": "Entry-Level EV",
  "bees.hero.title": "Affordable Mobility for",
  "bees.hero.titleHighlight": "Everyday Commuting",
  "bees.hero.description":
    "The lightest and most affordable model in the Wedison range. Well suited to students, commuters, and anyone prioritizing low running costs.",
  "bees.hero.orderNow": "Order Now",
  "bees.hero.downloadBrochure": "Download Brochure",

  "bees.feature1.tag": "Compact and Nimble",
  "bees.feature1.title": "Small Frame, Big Agility",
  "bees.feature1.subtitle": "Lightweight design for crowded streets",
  "bees.feature1.description":
    "At 78.5 kg with a compact body, Bees moves through heavy traffic with ease and requires minimal space when parked.",

  "bees.feature2.tag": "Budget-Friendly Ride",
  "bees.feature2.title": "Super Affordable & Subsidy Eligible",
  "bees.feature2.subtitle": "Lower cost, easy access",
  "bees.feature2.description":
    "Bees qualifies for the government EV subsidy. Running costs are low, and a household socket is sufficient to charge it.",

  "bees.color.description":
    "Select your preferred Bees color and view it here.",

  // ===

  "bees.productPage.hero.imageAlt": "White Bees parked in a sunlit residential courtyard",
  "bees.productPage.hero.title": "BEES",
  "bees.productPage.hero.description": "Affordable Mobility for Every Ride",
  "bees.productPage.hero.ctaPrimary": "Order Now",
  "bees.productPage.hero.ctaSecondary": "Download Brochure",

  "bees.productPage.techSpecs1.title": 90,
  "bees.productPage.techSpecs1.unit": "km",
  "bees.productPage.techSpecs1.desc": "Cruising Range",

  "bees.productPage.techSpecs2.title": "LED",
  "bees.productPage.techSpecs2.desc": "Head unit Display",

  "bees.productPage.techSpecs3.title": 60,
  "bees.productPage.techSpecs3.unit": "km/h",
  "bees.productPage.techSpecs3.desc": "Top Speed",

  "bees.productPage.productOverview.imageAlt": "Red Bees",
  "bees.productPage.productOverview.title": "Small on the Road, Big Underseat.",
  "bees.productPage.productOverview.description":
    "The body is compact, yet the specification is not reduced. Underseat storage is generous, the display is digital LED, and disc brakes are fitted at both wheels. A household socket is all it needs.",

  "bees.productPage.productHighlight1.imageAlt": "Bees Underseat storage",
  "bees.productPage.productHighlight1.title": "XL Underseat Storage",
  "bees.productPage.productHighlight1.description":
    "The underseat compartment accommodates a backpack, a load of groceries, or a single full-face helmet. Generous for a motorcycle of this size.",

  "bees.productPage.productHighlight2.imageAlt": "Bees LED Display",
  "bees.productPage.productHighlight2.title": "Digital LED Speedometer",
  "bees.productPage.productHighlight2.description":
    "Speed, battery level, and distance are presented on a crisp LED display, readable at a single glance.",

  "bees.productPage.productHighlight3.imageAlt": "Bees Disc Brakes",
  "bees.productPage.productHighlight3.title": "Confident Dual Disc Brakes",
  "bees.productPage.productHighlight3.description":
    "Disc brakes front and rear deliver smooth, predictable stopping power, including on wet surfaces.",

  "bees.productPage.chargingOverview.imageAlt":
    "Red Bees charging at a home outlet",
  "bees.productPage.chargingOverview.title": "A Household Socket Is Enough",
  "bees.productPage.chargingOverview.description":
    "Bees charges from a standard outlet and reaches full capacity in 4 to 6 hours. The charger is included, with nothing further to purchase.",

  // ===

  "bees.specs.engine.motorType": "Brushless DC Motor",
  "bees.specs.engine.motorPower": "1.2 kW",
  "bees.specs.engine.topSpeed": "60 km/h",
  "bees.specs.engine.acceleration": "19.3 seconds",
  "bees.specs.battery.batteryType": "Lithium-ion (LFP)",
  "bees.specs.battery.batteryCapacity": "1.6 kWh",
  "bees.specs.battery.voltage": "64 Volt",
  "bees.specs.battery.chargingTimeSuperCharge": "-",
  "bees.specs.battery.chargingTimeHome": "4 - 6 hours",
  "bees.specs.battery.range": "90 km",
  "bees.specs.brake.frontBrake": "Disc Brake",
  "bees.specs.brake.rearBrake": "Disc Brake",
  "bees.specs.brake.cbsSupport": "No",
  "bees.specs.dimension.length": "1.790 mm",
  "bees.specs.dimension.width": "670 mm",
  "bees.specs.dimension.height": "1.110 mm",
  "bees.specs.dimension.wheelbase": "1.370 mm",
  "bees.specs.dimension.groundClearance": "160 mm",
  "bees.specs.dimension.seatHeight": "765 mm",
  "bees.specs.dimension.weight": "78.5 kg",
  "bees.specs.tire.frontTire": "90/90-10",
  "bees.specs.tire.rearTire": "90/90-10",
  "bees.specs.suspension.frontSuspension": "Hydraulic Telescopic",
  "bees.specs.suspension.rearSuspension": "Hydraulic Telescopic",

  //SuperCharge
  "supercharge.landing.title": "Your Trip",
  "supercharge.landing.description":
    "The Wedison fast-charging network. Charge from 15% to 95% in 15 minutes.",

  "supercharge.hero.tag": "Fast Charging",
  "supercharge.hero.title": "Charge from 15% to 95% in",
  "supercharge.hero.titleHighlight": "Just 15 Minutes",
  "supercharge.hero.description":
    "SuperCharge is Wedison's fast-charging network, compatible with {models}.",
  "supercharge.hero.ctaPrimary": "Find a Station",
  "supercharge.hero.ctaSecondary": "See How It Works",
  "supercharge.hero.imageAlt":
    "A Wedison electric motorcycle charging at a SuperCharge station",
  "supercharge.how.compare.super": "SuperCharge",
  "supercharge.how.compare.superValue": "15 min",
  "supercharge.how.compare.home": "Charging at home",
  "supercharge.how.compare.homeValue": "~5 hrs",
  "supercharge.how.compare.note":
    "Home charging 0% to 100%: Bees, Athena, and Victory 4 - 6 hours, EdPower 8 - 10 hours. Home charging times depend on the model and battery.",
  "supercharge.how.tariff": "SuperCharge tariff: Athena and Victory {av}, EdPower {ed} {unit}.",
  "supercharge.how.step1.title": "Plug in",
  "supercharge.how.step1.desc":
    "Park at a SuperCharge station and connect the charger to your motorcycle.",
  "supercharge.how.step2.title": "Start in the app",
  "supercharge.how.step2.desc":
    "Tap start in the Wedison app. The session uses your charging package.",
  "supercharge.how.step3.title": "Ride on",
  "supercharge.how.step3.desc":
    "About 15 minutes later the battery is at 95%. The app lets you know when it's done.",
  "supercharge.network.upcomingLabel": "Coming soon",
  "supercharge.safety.imageAlt": "The charging module inside a Wedison SuperCharge station",
  "supercharge.safety.fact1.title": "IEC certified",
  "supercharge.safety.fact1.desc":
    "Our DC stations meet the international IEC safety standards.",
  "supercharge.safety.fact2.title": "Follows EU directives",
  "supercharge.safety.fact2.desc":
    "Designed in line with European Union safety rules for electrical equipment.",
  "supercharge.safety.fact3.title": "Built for Wedison",
  "supercharge.safety.fact3.desc":
    "Made for the battery systems in SuperCharge-compatible Wedison motorcycles.",
  "supercharge.safety.fact4.title": "Protects battery life",
  "supercharge.safety.fact4.desc":
    "Charging current is managed automatically, so speed doesn't cost battery life.",
  "supercharge.app.screenAlt": "The {feature} screen in the Wedison app",


  "supercharge.network.title": "Growing across your cities",
  "supercharge.network.stationsLabel": "Charging points",
  "supercharge.network.citiesLabel": "Cities & counting",

  "supercharge.finalCta.title": "Ready to feel SuperCharge?",
  "supercharge.finalCta.description":
    "Find the nearest station, book a test ride, or submit a question to our team.",
  "supercharge.finalCta.ctaPrimary": "Find Locations",
  "supercharge.finalCta.ctaSecondary": "Explore the Bikes",

  "supercharge.locator.kicker": "SuperCharge Network",
  "supercharge.locator.title": "Find a SuperCharge Station",
  "supercharge.locator.subtitle":
    "Locate the nearest SuperCharge point, review its chargers, opening hours, and amenities, then navigate directly there.",
  "supercharge.locator.searchPlaceholder": "Search city or location name…",
  "supercharge.locator.nearMe": "Near me",
  "supercharge.locator.results": "locations",
  "supercharge.locator.listHeading": "SuperCharge locations list",
  "supercharge.locator.geoError":
    "Your location could not be determined. Please try again, or enter your city in the search field.",
  "supercharge.locator.geoDenied":
    "Location access is blocked. Enable it in your browser, or enter your city in the search field.",
  "supercharge.locator.charger": "Nozzle(s)",
  "supercharge.locator.piles": "SuperCharge(s)",
  "supercharge.locator.amenities": "Amenities",
  "supercharge.locator.close": "Close",
  "supercharge.locator.viewAll": "See All Locations",
  "supercharge.locator.status.operational": "Operational",
  "supercharge.locator.status.coming_soon": "Coming soon",
  "supercharge.locator.status.maintenance": "Maintenance",
  "supercharge.locator.status.closed": "Closed",
  "supercharge.locator.tier.hub": "Hub",
  "supercharge.locator.tier.showroom": "Showroom",
  "supercharge.locator.tier.mitra": "Partner",
  "supercharge.locator.filter.allTiers": "All types",
  "supercharge.locator.filter.allStatus": "All status",
  "supercharge.locator.filter.tierLabel": "Location type",
  "supercharge.locator.filter.statusLabel": "Status",
  "supercharge.locator.amenity.toilet": "Toilet",
  "supercharge.locator.amenity.kafe": "Café",
  "supercharge.locator.amenity.musala": "Prayer room",
  "supercharge.locator.amenity.parkir": "Parking",
  "supercharge.locator.amenity.wifi": "Wi-Fi",
  "supercharge.locator.amenity.minimarket": "Minimarket",
  "supercharge.locator.empty.title": "No matching locations",
  "supercharge.locator.empty.desc":
    "Try different keywords, or broaden the filters.",

  // Home: compact SuperCharge station map (section below the Spotlight)
  "home.map.title": "SuperCharge stations near you",
  "home.map.desc":
    "Pick an area to see stations that are open and those coming soon. Opening hours, amenities, and directions are on the locations page.",
  "home.map.stats": "{n} operational · {m} coming soon",
  "home.map.areaLabel": "Choose an area",
  "home.map.all": "All",
  "home.map.listLabel": "SuperCharge station list",
  "home.map.mapLabel": "SuperCharge station map",
  "home.map.chargers": "{n} nozzles",
  "home.map.comingSoon": "Coming soon",
  "home.map.more": "+{n} more locations",
  "home.map.empty": "No stations in this area yet.",
  "home.map.viewAll": "See all locations",
  "home.map.nearMe": "Near me",
  "home.map.nearMeActive": "Sorted by distance",
  "home.map.locating": "Finding your location…",
  "home.map.nearMeDone": "Sorted by distance from you.",
  "home.map.geoDenied":
    "Location access was denied. You can still choose an area above.",
  "home.map.geoError":
    "Your location could not be determined. Try again, or choose an area above.",
  "home.map.distance": "{km} km",

  "supercharge.video.title": "How SuperCharge Works",
  "supercharge.video.description":
    "From connecting the charger to riding away, this is what charging at a SuperCharge station involves.",

  "supercharge.feature1.title": "Fifteen Minutes, Not Five Hours",
  "supercharge.feature1.description":
    "SuperCharge brings a battery from 15% to 95% in 15 minutes. The current is regulated automatically, so the speed comes at no cost to battery life.",

  "supercharge.feature2.subtitle": "Check the nearest point before setting off",
  "supercharge.feature2.description":
    "SuperCharge points are located at the Jakarta, Bandung Barat, and Bekasi showrooms and at partner sites, with new locations opening regularly. All of them are listed on the map.",

  "supercharge.feature3.title": "Built to Last for Years",
  "supercharge.feature3.subtitle": "Safety first, speed second",

  // SuperCharge App Section
  "supercharge.app.tag": "Mobile App",
  "supercharge.app.teaser.title": "Find. Charge.",
  "supercharge.app.teaser.titleHighlight": "Ride.",
  "supercharge.app.teaser.description":
    "Locate the nearest SuperCharge station, begin the session, and follow its progress from your phone.",
  "supercharge.app.teaser.feature.find": "Find Stations",
  "supercharge.app.teaser.feature.realtime": "Track Session",
  "supercharge.app.teaser.feature.charge": "Quick Charge",

  "supercharge.app.hero.title": "Everything About Charging,",
  "supercharge.app.hero.titleHighlight": "In One App",
  "supercharge.app.hero.description":
    "Locate a station, begin charging, follow the progress, and manage your charging package, all in one place.",

  "supercharge.app.feature1.title": "Find Nearby Stations",
  "supercharge.app.feature1.subtitle": "Locate charging points around you",
  "supercharge.app.feature1.description":
    "Every SuperCharge station appears on the map, with its address, opening hours, and number of chargers.",
  "supercharge.app.feature1.bullet1": "Interactive map with GPS navigation",
  "supercharge.app.feature1.bullet2": "Sorted by proximity",
  "supercharge.app.feature1.bullet3": "Save favorite stations",

  "supercharge.app.feature2.title": "Monitor Charging From Your Phone",
  "supercharge.app.feature2.subtitle": "No need to wait beside the motorcycle",
  "supercharge.app.feature2.description":
    "Follow the charge level and remaining time while you attend to other things.",
  "supercharge.app.feature2.bullet1": "Battery percentage while charging",
  "supercharge.app.feature2.bullet2": "Estimated time remaining",
  "supercharge.app.feature2.bullet3": "Notification when charging is complete",

  "supercharge.app.feature3.title": "Start With a Single Tap",
  "supercharge.app.feature3.subtitle": "Connect, confirm, and carry on",
  "supercharge.app.feature3.description":
    "Connect the cable, start the session in the app, and charging begins immediately.",
  "supercharge.app.feature3.bullet1": "One-tap charging start",
  "supercharge.app.feature3.bullet2": "Payment via your charging package",
  "supercharge.app.feature3.bullet3": "Charging session history",

  "supercharge.app.stats.stations": "Stations",
  "supercharge.app.stats.downloads": "Downloads",
  "supercharge.app.stats.rating": "Rating",
  "supercharge.app.stats.chargeTime": "Min Charge",

  "supercharge.app.cta.description":
    "Download the app and check the nearest station before setting off.",

  //form title
  "form.title.placeholder": "Select a topic to discuss",
  "form.title.productInfo": "Electric Motorcycle Product Info",
  "form.title.productInfo.value": "Informasi Produk Motor Listrik",
  "form.title.serviceMaintenance": "Service & Maintenance",
  "form.title.serviceMaintenance.value": "Servis & Perawatan Motor",
  "form.title.testRide": "Book a Test Ride",
  "form.title.testRide.value": "Test Ride / Uji Coba Motor",
  "form.title.paymentOptions": "Payment & Financing Options",
  "form.title.paymentOptions.value": "Simulasi Kredit / Pembayaran",
  "form.title.warrantyClaim": "Warranty Claim",
  "form.title.warrantyClaim.value": "Klaim Garansi",
  "form.title.feedback": "Feedback & Suggestions",
  "form.title.feedback.value": "Saran & Masukan",
  "form.title.technicalIssue": "Technical Issue or Problem",
  "form.title.technicalIssue.value": "Masalah Teknis / Kendala Penggunaan",
  "form.title.partnership": "Business Partnership Inquiry",
  "form.title.partnership.value": "Kerja Sama atau Kemitraan",
  "form.title.other": "Other (please specify)",
  "form.title.other.value": "Judul lainnya: ",
  "form.hasMotor": "Do you own a motorcycle?",
  "form.vehicle": "Your Vehicle Type",
  "form.vehicle.placeholder": "Example: Wedison / EdPower / 2023",
  "form.vehicle.description": "Format: Brand / Model / Year",
  "form.sending.success.title": "Message Sent Successfully!",
  "form.sending.success.description":
    "Thank you for reaching out to us. We will get back to you as soon as possible.",
  "form.sending.error.title": "Message Not Sent",
  "form.sending.error.description":
    "Your message could not be sent. Please try again later, or contact us through another channel.",
  "form.sending.sending": "Sending your message, please wait.",
  "form.agreePrivacy.description": (
    <>
      Allow PT Wedison to use the above information and contact me via email
      and/or phone or other personal communication channels for customer service
      activities in accordance with the{" "}
      {/* <Link href="/" className="underline text-blue-400">
          privacy agreement.
        </Link> */}
      <AlertDialog>
        <AlertDialogTrigger className="underline text-blue-400 cursor-pointer font-semibold">
          Privacy Agreement
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Privacy Agreement</AlertDialogTitle>
            <AlertDialogDescription>
              By submitting this form, you agree that Wedison may collect and
              use your personal data solely to respond to your inquiry. Your
              information will not be shared with third parties without your
              consent.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction>I Understand</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  ),
  "form.agreePrivacy.dialogTitle": "Privacy Agreement",
  "form.agreePrivacy.dialogDescription":
    "By submitting this form, you agree that Wedison may collect and use your personal data solely to respond to your inquiry. Your information will not be shared with third parties without your consent.",
  "form.agreePrivacy.dialogButton": "I Understand",

  "mediaCenter.landing.h1": "Media Center",
  "mediaCenter.landing.news.title": "News",
  "mediaCenter.landing.instagram.title": "Instagram",
  "mediaCenter.landing.instagram.follow": "Follow us on Instagram",

  // FAQ
  "faq.category.Battery": "Battery",
  "faq.category.Charging": "Charging",
  "faq.category.Performance": "Performance",
  "faq.category.Safety": "Safety",
  "faq.category.Servicing": "Servicing: Warranty, Repair, and Maintenance",
  "faq.category.SmartFeatures": "Smart Features, Bluetooth, App",
  "faq.category.Tires": "Tires",
  "faq.page.kicker": "Help Center",
  "faq.page.title": "Frequently Asked Questions",
  "faq.page.intro":
    "Find answers to the most common questions about Wedison electric motorcycles: battery, charging, performance, safety, warranty and servicing. Can't find what you need?",
  "faq.page.contactLink": "Reach out to our team.",
  "faq.page.tablist": "Question categories",

  // Battery Questions
  "faq.Battery.questions.0.question": "How long is the battery warranty?",
  "faq.Battery.questions.0.answer":
    "Wedison batteries carry a 3-year or 100,000 km warranty, whichever comes first, counted from the handover date.",
  "faq.Battery.questions.1.question": "How long does a full charge take?",
  "faq.Battery.questions.1.answer":
    "SuperCharge: 15% to 95% in 15 minutes.\nHome charging: roughly 2 to 10 hours, depending on the adapter and battery size.",
  "faq.Battery.questions.2.question": "What type of battery does Wedison use?",
  "faq.Battery.questions.2.answer":
    "Wedison uses a Lithium-ion (LFP) battery, the same chemistry family found in smartphones, laptops, and electric cars.\n\nThe resulting benefits:\nA. High energy density: substantial stored energy in a small, light pack.\nB. Heat tolerance: it operates efficiently at temperatures up to 45 degrees Celsius.\nC. Low self-discharge: it retains its charge even when the motorcycle is left unused for days.\nD. Long life: more than 5,000 charge cycles while keeping nearly all of its original capacity.\nE. Quick charging: 15% to 95% in 15 minutes at a SuperCharge station.",
  "faq.Battery.questions.3.question":
    "How many battery options does Wedison sell?",
  "faq.Battery.questions.3.answer":
    "Selected models come with 2 battery options, Regular and Extended.\nRange differs by model, from 90 km up to 200 km on a single charge.",
  "faq.Battery.questions.4.question": "Who makes the battery?",
  "faq.Battery.questions.4.answer": "Wedison develops its batteries in-house.",
  "faq.Battery.questions.5.question": "How long will the battery last?",
  "faq.Battery.questions.5.answer":
    "Wedison batteries have a service life of up to 8 years under normal use. This is the expected battery lifespan, separate from the warranty period (3 years or 100,000 km).",
  "faq.Battery.questions.6.question":
    "Can I use a third-party battery or charger?",
  "faq.Battery.questions.6.answer":
    "No. Wedison motorcycles use a CAN (Controller Area Network) link to manage charging and coordinate components, and third-party batteries do not speak the same protocol.",
  "faq.Battery.questions.7.question": "Can the battery be replaced?",
  "faq.Battery.questions.7.answer":
    "Yes. Wedison supplies genuine batteries and spare parts.",
  "faq.Battery.questions.8.question": "How do I keep the battery healthy?",
  "faq.Battery.questions.8.answer":
    "Try to charge before the level drops below 20%. That habit alone helps extend battery life.",
  "faq.Battery.questions.9.question": "How do I extend battery life?",
  "faq.Battery.questions.9.answer":
    "Avoid running the battery down to 0% or leaving it charging to 100%.\nKeeping it between 20% and 80% puts less strain on the cells.",
  "faq.Battery.questions.10.question": "What is the battery IP rating?",
  "faq.Battery.questions.10.answer":
    "Wedison batteries are rated IP67.\nThat means fully dustproof, and able to sit in 1 meter of water for 30 minutes without damage.",
  "faq.Battery.questions.11.question":
    "How often should I charge if I rarely ride?",
  "faq.Battery.questions.11.answer":
    "If the motorcycle is left unused for more than a week, charge it at least once a month.",
  "faq.Battery.questions.12.question":
    "What should be done if the motorcycle is left unused for an extended period?",
  "faq.Battery.questions.12.answer":
    "Switch off the MCB (circuit breaker), and keep charging the battery at least once a month to preserve its condition.",

  // Charging Questions
  "faq.Charging.questions.0.question": "Where can I charge my motorcycle?",
  "faq.Charging.questions.0.answer":
    "SuperCharge\nAt Wedison SuperCharge stations, which keep opening in more cities.\nRegular Charge\nAt home, using an ordinary wall socket.",
  "faq.Charging.questions.1.question": "How do I charge it?",
  "faq.Charging.questions.1.answer":
    "Every Wedison motorcycle has two charging ports, one for the home charger and one for SuperCharge.",
  "faq.Charging.questions.2.question":
    "Can I use a third-party charging adapter?",
  "faq.Charging.questions.2.answer":
    "We advise against it. Use genuine Wedison chargers and parts to keep the battery in good condition.",
  "faq.Charging.questions.3.question": "Can I charge at home?",
  "faq.Charging.questions.3.answer":
    "Yes. Every Wedison model has a port for the home charger.",
  "faq.Charging.questions.4.question": "Does fast charging damage the battery?",
  "faq.Charging.questions.4.answer":
    "No. Wedison batteries are designed for fast charging, and the current is regulated automatically to preserve cycle life.",
  "faq.Charging.questions.5.question": "Is fast charging dangerous?",
  "faq.Charging.questions.5.answer":
    "No. Wedison fast charging does not shorten battery life, and it carries no risk of explosion.",
  "faq.Charging.questions.6.question": "Is overcharging dangerous?",
  "faq.Charging.questions.6.answer":
    "Wedison batteries include a built-in management system.\nIf the battery temperature rises too high during charging, the system cuts the power automatically.",
  "faq.Charging.questions.7.question":
    "Why does charging slow down as the battery nears full?",
  "faq.Charging.questions.7.answer":
    "This is intentional. Charging proceeds rapidly to approximately 95%, then moves to a slower, controlled rate to protect the cells.\n\nYou return to the road quickly, and battery life is extended as a result.",
  "faq.Charging.questions.8.question":
    "How long does home charging take with a 600W charger?",
  "faq.Charging.questions.8.answer":
    "This depends on the model and battery capacity.\nCharging time from 0 to 100% with a 600W adapter:\nRefer to Regular Charge Data",
  "faq.Charging.questions.9.question":
    "How long does home charging take with a 1260W charger?",
  "faq.Charging.questions.9.answer":
    "This depends on the model and battery capacity.\nCharging time from 0 to 100% with a 1260W adapter:\nBees: 3.5 hours (unchanged, as Bees accepts only a 600W charger)\nRefer to Regular Charge Data",
  "faq.Charging.questions.10.question":
    "What is the correct sequence for charging at home?",
  "faq.Charging.questions.10.answer":
    "Connect the charger to the motorcycle first, then plug it into the socket.\nOnce charging is complete, disconnect from the socket first, then from the motorcycle.",
  "faq.Charging.questions.11.question": "Is charging at SuperCharge free?",
  "faq.Charging.questions.11.answer":
    "No. Charging at SuperCharge operates on a package system, purchased through the Wedison app.",

  // Performance Questions
  "faq.Performance.questions.0.question":
    "What is the speed of the motorcycle?",
  "faq.Performance.questions.0.answer":
    "Depending on the model, top speed ranges from 60 km/h to 90 km/h.",
  "faq.Performance.questions.1.question": "What is the motor power?",
  "faq.Performance.questions.1.answer":
    "Motor power varies by model, from 1.2 kW up to 6 kW.",
  "faq.Performance.questions.2.question": "What is the range?",
  "faq.Performance.questions.2.answer":
    "Depending on the model and battery selected, range extends from 90 km to 200 km.",
  "faq.Performance.questions.3.question":
    "Is it safe to ride in rain or through standing water?",
  "faq.Performance.questions.3.answer":
    "The motor, control unit, and battery are all rated IP67 and have passed water immersion testing.\nEven so, avoid deep floodwater and do not leave the motorcycle submerged.",
  "faq.Performance.questions.4.question": "What gradient can it climb?",
  "faq.Performance.questions.4.answer":
    "Climbing ability varies by model:\nBees and EdPower: up to 12%\nAthena and Victory: up to 15%",
  "faq.Performance.questions.5.question": "Does the battery degrade over time?",
  "faq.Performance.questions.5.answer":
    "Yes, as with any lithium-ion device. Capacity declines slightly with each charge and discharge cycle.\nThe rate depends on cycle count, battery age, and operating temperature.\n\nFor that reason, every Wedison battery carries a 3-year or 100,000 km warranty.",

  // Safety Questions
  "faq.Safety.questions.0.question": "Is the battery safe?",
  "faq.Safety.questions.0.answer":
    "Wedison batteries include a management system that monitors temperature and charging current,\nguarding against overheating, overcharging, and fire risk.",
  "faq.Safety.questions.1.question": "What braking system is fitted?",
  "faq.Safety.questions.1.answer":
    "CBS (Combined Braking System), which distributes braking force between the front and rear wheels automatically when the brake lever is applied:\nAthena, Victory, and EdPower\n\nFront and rear disc brakes:\nBees",
  "faq.Safety.questions.2.question": "What type of motor is used?",
  "faq.Safety.questions.2.answer":
    "Every Wedison model uses a brushless DC motor (BLDC), recognized for its efficiency, torque, and long service life.\n\nOne type is fitted:\nDC Brushless Rear Hub Motor, with speeds up to 90 km/h (Bees, Athena, Victory, EdPower).",

  // Servicing Questions
  "faq.Servicing.questions.0.question": "Is complimentary servicing included?",
  "faq.Servicing.questions.0.answer":
    "Yes. Every unit purchased includes 1 complimentary regular service at an official Wedison workshop. The schedule is confirmed by the showroom team at handover.",
  "faq.Servicing.questions.1.question":
    "When is the complimentary service scheduled?",
  "faq.Servicing.questions.1.answer":
    "The regular service schedule is confirmed by the showroom team at handover. Contact your nearest showroom to confirm.",
  "faq.Servicing.questions.2.question": "Where can the motorcycle be serviced?",
  "faq.Servicing.questions.2.answer":
    "At a Wedison workshop or the nearest authorized Wedison partner workshop.",
  "faq.Servicing.questions.3.question": "Are spare parts available?",
  "faq.Servicing.questions.3.answer":
    "Yes. Wedison stocks genuine parts for all of its models.",
  "faq.Servicing.questions.4.question": "Is the battery under warranty?",
  "faq.Servicing.questions.4.answer":
    "Yes, the battery carries a 3-year or 100,000 km warranty, whichever comes first.",
  "faq.Servicing.questions.5.question": "Is the motorcycle under warranty?",
  "faq.Servicing.questions.5.answer":
    "Yes. The motor and frame are covered for 3 years or 100,000 km. The handlebar, side stand, and centre stand are covered for 2 years or 20,000 km. Electrical components such as the controller, ECU, lights, speedometer, and main cable are covered for 1 year or 10,000 km. Each ends at whichever limit is reached first.",
  "faq.Servicing.questions.6.question":
    "What does it cost to repair the motor, dynamo, or other components?",
  "faq.Servicing.questions.6.answer":
    "Costs vary according to the component being replaced and the extent of the damage.\n\nContact your nearest authorized workshop for an estimate.",
  "faq.Servicing.questions.7.question":
    "How should a Wedison motorcycle be maintained?",
  "faq.Servicing.questions.7.answer":
    "Regular servicing and considered riding will extend the life of the motorcycle. Daily charging is not necessary:\n- Charge as required, and keep the battery between 20% and 80% where possible.\n- If the motorcycle is left unused, charge it at least once a month.\n- Charge at SuperCharge stations and service at authorized workshops to maintain battery condition.",
  "faq.Servicing.questions.8.question": "Can the motorcycle be modified?",
  "faq.Servicing.questions.8.answer":
    "The Wedison warranty covers the motorcycle only in its original configuration, design, and specification.\nDamage caused by misuse, tampering, negligence, or modification is not covered.",
  "faq.Servicing.questions.9.question": "What voids the warranty?",
  "faq.Servicing.questions.9.answer":
    "Damage caused by non-genuine spare parts, or by modifications made without Wedison approval.\n\nDamage arising from events beyond reasonable control is also excluded, for example earthquakes, typhoons, floods, chemical exposure, or corrosion.",
  "faq.Servicing.questions.10.question": "What are the limits of the warranty?",
  "faq.Servicing.questions.10.answer":
    "No component carries a lifetime warranty.\nParts replaced under warranty are covered only for the remainder of the original warranty period.\nFor parts purchased or replaced outside warranty service, the warranty begins from the date of purchase or replacement.",

  // Smart Features Questions
  "faq.SmartFeatures.questions.0.question":
    "Which smart features are available?",
  "faq.SmartFeatures.questions.0.answer":
    "Through the Wedison app, selected models can be switched on and off from your phone over Bluetooth.\nFurther features will follow in subsequent app updates.",

  // Tires Questions
  "faq.Tires.questions.0.question": "What size are the tires?",
  "faq.Tires.questions.0.answer":
    "Bees: Front: 90/90-10; Rear 90/90-10\nAthena: Front: 100/80-12; Rear 100/80-12\nVictory: Front: 90/90-14; Rear: 100/80-14\nEdPower: Front: 100/90-14; Rear: 120/70-14",

  // Ojol Page
  "ojol.hero.title": "Wedison With",
  "ojol.hero.titleHighlight": "Ride-Hailing",
  "ojol.hero.description":
    "Electric motorcycles for ride-hailing drivers. Running costs fall, and fuel queues are no longer part of the day.",
  "ojol.hero.startFrom": "Starting from",
  "ojol.hero.perDay": "/Day",
  "ojol.hero.dailyRental": "DAILY RENTAL",
  "ojol.hero.tagline": "#MadeEasier",
  "ojol.hero.tryFree": "Try It Free!",

  "ojol.benefits.1.imageAlt": "SuperCharge",
  "ojol.benefits.2.imageAlt": "Lower costs",
  "ojol.benefits.3.imageAlt": "Affordable servicing",
  "ojol.benefits.title": "More Trips, Lower Costs",
  "ojol.benefits.description":
    "Fuel queues and rising petrol prices take a real toll on daily earnings. An electric motorcycle costs considerably less to run, requires less maintenance, and returns the time otherwise spent at the pump.",

  "ojol.campaign.heading": "Hot Campaign",
  "ojol.btn.register": "Register Now",
  "ojol.btn.detail": "See Details",

  "ojol.campaign.milik.title": "Rent-to-Own",
  "ojol.campaign.milik.tagline": "Pay Daily While You Ride, Then Own It",
  "ojol.campaign.milik.description":
    "Rent To Own for ride-hailing (ojol) drivers only. A 42-month contract (40 months for Bees), and once it concludes the motorcycle becomes yours. BPKB processing is covered by Wedison.",
  "ojol.campaign.milik.benefit.0":
    "1x Free regular charging adapter (worth Rp 1,000,000)",
  "ojol.campaign.milik.benefit.1":
    "1x Free front and rear tire replacement (worth Rp 385,000)",
  "ojol.campaign.milik.benefit.2":
    "1x Free brake pad replacement (1 set front and rear)",
  "ojol.campaign.milik.benefit.3": "Free routine servicing",
  "ojol.campaign.milik.benefit.4": "1x Mechanical key",
  "ojol.campaign.milik.benefit.5": "3-year or 100,000 km battery warranty",
  "ojol.campaign.milik.benefit.6":
    "3-year or 100,000 km motor and frame warranty",
  "ojol.campaign.milik.term.0":
    "Contract term of 42 months for Athena, Victory, and EdPower. 40 months for Bees",
  "ojol.campaign.milik.term.1": "For ride-hailing (ojol) drivers only",
  "ojol.campaign.milik.term.2":
    "After the contract ends, ownership of the motorcycle is transferred to the rider",
  "ojol.campaign.milik.term.3": "BPKB processing is covered by Wedison",
  "ojol.campaign.milik.term.4": "The down payment is non-refundable",
  "ojol.campaign.milik.term.5":
    "Traffic fines and violations are the rider's responsibility",
  "ojol.campaign.milik.term.6":
    "Damage caused by negligence or misuse is the rider's responsibility",
  "ojol.campaign.milik.term.7":
    "Riders must pass Wedison's screening process",
  "ojol.campaign.milik.term.8":
    "Motorcycle color is assigned at random based on stock availability",
  "ojol.campaign.milik.scheme.0.label": "Bees",
  "ojol.campaign.milik.scheme.0.value": "Rp 35,000/day",
  "ojol.campaign.milik.scheme.1.label": "Athena/Victory Regular",
  "ojol.campaign.milik.scheme.1.value": "Rp 58,000/day",
  "ojol.campaign.milik.scheme.2.label": "Athena/Victory Extended",
  "ojol.campaign.milik.scheme.2.value": "Rp 63,000/day",
  "ojol.campaign.milik.scheme.3.label": "EdPower",
  "ojol.campaign.milik.scheme.3.value": "Rp 83,000/day",
  "ojol.campaign.milik.scheme.4.label": "Down Payment",
  "ojol.campaign.milik.scheme.4.value": "Rp 100,000 - Rp 800,000",

  "ojol.campaign.harian.title": "Daily Rental",
  "ojol.campaign.harian.tagline": "Pay Daily, Without Installments",
  "ojol.campaign.harian.description":
    "Rental on a 36-month contract. The motorcycle is returned to Wedison at the end of the contract. Suited to riders who want to begin earning without thinking about ownership.",
  "ojol.campaign.harian.benefit.0":
    "1x Free regular charging adapter (worth Rp 1,000,000)",
  "ojol.campaign.harian.benefit.1":
    "1x Free front and rear tire replacement (worth Rp 385,000)",
  "ojol.campaign.harian.benefit.2":
    "1x Free brake pad replacement (1 set front and rear)",
  "ojol.campaign.harian.benefit.3": "Free routine servicing",
  "ojol.campaign.harian.benefit.4": "1x Mechanical key",
  "ojol.campaign.harian.benefit.5": "3-year or 100,000 km battery warranty",
  "ojol.campaign.harian.benefit.6":
    "3-year or 100,000 km motor and frame warranty",
  "ojol.campaign.harian.term.0": "Contract term of 36 months (3 years)",
  "ojol.campaign.harian.term.1":
    "The unit remains the property of PT Wedison Nusantara Energi. The STNK is registered to PT Wedison Nusantara Energi",
  "ojol.campaign.harian.term.2":
    "The motorcycle is returned to Wedison at the end of the contract",
  "ojol.campaign.harian.term.3":
    "Riders get 2 payment-free days per month, up to 24 days per year",
  "ojol.campaign.harian.term.4": "The down payment is non-refundable",
  "ojol.campaign.harian.term.5":
    "Traffic fines and violations are the rider's responsibility",
  "ojol.campaign.harian.term.6":
    "Damage caused by negligence or misuse is the rider's responsibility",
  "ojol.campaign.harian.term.7":
    "Riders must pass Wedison's screening process",
  "ojol.campaign.harian.term.8":
    "Motorcycle color is assigned at random based on stock availability",
  "ojol.campaign.harian.term.9": "Bees is not available for the Rental scheme",
  "ojol.campaign.harian.scheme.0.label": "Athena/Victory Regular",
  "ojol.campaign.harian.scheme.0.value": "Rp 50,000/day",
  "ojol.campaign.harian.scheme.1.label": "Athena/Victory Extended",
  "ojol.campaign.harian.scheme.1.value": "Rp 55,000/day",
  "ojol.campaign.harian.scheme.2.label": "EdPower",
  "ojol.campaign.harian.scheme.2.value": "Rp 75,000/day",
  "ojol.campaign.harian.scheme.3.label": "Down Payment",
  "ojol.campaign.harian.scheme.3.value": "Rp 500,000 - Rp 750,000",

  "ojol.dialog.programBadge": "PROGRAM",
  "ojol.dialog.scheme": "Payment Scheme",
  "ojol.dialog.benefits": "Benefits",
  "ojol.dialog.terms": "Terms & Conditions",
  "ojol.dialog.registerNow": "Register for This Program Now",

  "ojol.supercharge.badge": "15% to 95% in 15 Minutes",
  "ojol.supercharge.descriptionPart1":
    "For a driver, downtime is costly. At SuperCharge it takes ",
  "ojol.supercharge.descriptionBold": "15 minutes",
  "ojol.supercharge.descriptionPart2":
    " to bring the battery from 15% to 95% before you return to the road. A single charge covers up to 200 km*, which means more hours available and more orders completed.",
  "ojol.supercharge.disclaimer":
    "*Range of 200 km applies to EdPower with the Extended battery",
  "ojol.supercharge.cta": "Learn More",

  "ojol.models.title": "Pick the Right Motorcycle for You",
  "ojol.models.subtitle":
    "Nimble for narrow alleys, or capable over long distances. Choose according to your area and how you ride.",
  "ojol.models.spec.range": "Range",
  "ojol.models.spec.maxSpeed": "Top Speed",
  "ojol.models.spec.battery": "Battery",
  "ojol.models.spec.supercharge": "SuperCharge",
  "ojol.models.spec.motor": "Motor",
  "ojol.models.value.minutes": "15 minutes",
  "ojol.models.bees.tagline": "Compact & Agile",
  "ojol.models.bees.highlight": "Perfect for tight alleys",
  "ojol.models.victory.tagline": "Stylish & Powerful",
  "ojol.models.victory.highlight": "A balance of style and performance",
  "ojol.models.athena.tagline": "Premium & Comfortable",
  "ojol.models.athena.highlight": "Comfortable for all-day riding",
  "ojol.models.edpower.tagline": "Tough & Long-Range",
  "ojol.models.edpower.highlight": "King of long distances",
  "ojol.models.cta": "See Details",
  "ojol.models.footnote": "*Range with Extended Battery",

  "ojol.cta.badge": "Special Driver Program",
  "ojol.cta.headline.1": "Ready to Earn More",
  "ojol.cta.headline.2": "with Wedison?",
  "ojol.cta.description":
    "Daily rental from 50K, Rent To Own from 35K per day, and a free charging adapter. Register now and our team will guide you through the process.",
  "ojol.cta.benefit.1": "Daily Rental from 50K",
  "ojol.cta.benefit.2": "Rent To Own from 35K/Day",
  "ojol.cta.benefit.3": "Free Charging Adapter",
  "ojol.cta.benefit.4": "Free Routine Servicing",
  "ojol.cta.button": "Contact Wedison Sales",
  "ojol.cta.trust": "Prompt response, no consultation fee",

  // Booking (Test Ride / Book a Visit modal)
  // Pricing (price section on product pages; numbers from the admin Pricing module)
  "pricing.kicker": "Prices & Schemes",
  "pricing.title": "{model} Pricing",
  "pricing.subtitle": "Choose your region and scheme. All prices are on-the-road, including STNK, BPKB, and number plate.",
  "pricing.startingFrom": "From",
  "pricing.region": "Region",
  "pricing.paymentMethod": "Purchase option",
  "pricing.chooseMethod": "Choose a purchase option",
  "pricing.details": "Price details & terms",
  "pricing.summary.compact": "View prices across all regions",
  "pricing.financing.method": "Installments",
  "pricing.financing.open": "Estimate installments",
  "pricing.financing.partner": "Financing partner",
  "pricing.financing.variant": "Battery variant",
  "pricing.financing.variant.regular": "Regular",
  "pricing.financing.variant.extended": "Extended",
  "pricing.financing.dp": "Down payment due",
  "pricing.financing.tenor": "Repayment term",
  "pricing.financing.estimate": "Estimated monthly payment",
  "pricing.financing.summary": "{dp} down · {term}",
  "pricing.financing.disclaimer": "Confirm installments, fees, and credit approval with the financing partner.",
  "pricing.financing.details": "Financing details & terms",
  "pricing.financing.otr": "Financing OTR price",
  "pricing.financing.baseDp": "Original down payment",
  "pricing.financing.promoDp": "Down payment promotion",
  "pricing.financing.dpPercent": "Down payment percentage",
  "pricing.financing.cta": "Ask about installments on WhatsApp",
  "pricing.financing.unavailable": "Installment estimates are unavailable for {region}",
  "pricing.financing.askSales": "Ask Wedison sales about financing options in this region.",
  "pricing.financing.whatsapp": "Hi Wedison, I’d like to ask about {partner} installments for the {model} in {region}. I selected {dp} down, a term of {term}, and {amount} per month.",
  "pricing.scheme": "Scheme",
  "pricing.otr": "OTR price",
  "pricing.net": "Price after discount",
  "pricing.save": "Save {amount}",
  "pricing.perDay": "/day",
  "pricing.perMonth": "/month",
  "pricing.dailyFee": "Daily fee",
  "pricing.downPayment": "Down payment",
  "pricing.term": "Contract term",
  "pricing.months": "{n} months",
  "pricing.ownership.rent_to_own": "The motorcycle becomes yours once the contract ends.",
  "pricing.ownership.rental": "The motorcycle is returned to Wedison at the end of the contract.",
  "pricing.installment24": "24-month installment",
  "pricing.installment36": "36-month installment",
  "pricing.unitPrice": "Unit price, without battery",
  "pricing.monthlyFee": "Battery subscription",
  "pricing.included": "Every unit includes",
  "pricing.partners": "Financing partners",
  "pricing.terms": "Terms and conditions",
  "pricing.validFrom": "Valid from {date}",
  "pricing.validUntil": "until {date}",
  "pricing.audience.ojol": "Ojol drivers only",
  "pricing.audience.b2b": "For business (B2B)",
  "pricing.contactSales.title": "{region} pricing is coming soon",
  "pricing.contactSales.desc":
    "The {region} sales team can help you with the latest offer and a test ride schedule on WhatsApp.",
  "pricing.contactSales.cta": "Contact {region} Sales",
  "pricing.notOffered": "{model} is not available under this scheme in {region} yet.",
  "pricing.cta.testRide": "Book a Test Ride",
  "pricing.cta.whatsapp": "Ask Sales on WhatsApp",
  "pricing.whatsappMessage":
    "Hello Wedison, I would like to ask about the {model} price ({scheme}) for {region}.",
  "pricing.supercharge.label": "SuperCharge tariff",
  "pricing.supercharge.notSupported": "Not SuperCharge compatible",
  "pricing.summary.title": "{model} price summary across regions and schemes",
  "pricing.summary.region": "Region",
  "pricing.summary.scheme": "Scheme",
  "pricing.summary.variant": "Variant",
  "pricing.summary.price": "Price",
  "pricing.summary.note": "Net on-the-road price after discount, or the daily fee for rental schemes.",
  "pricing.otrRegion": "OTR {region}",

  "booking.title": "Book a Showroom Visit",
  "booking.title.testRide": "Book a Test Ride",
  "booking.subtitle":
    "Fill in the details below, then continue to WhatsApp to confirm the schedule with the showroom team.",
  "booking.field.showroom": "Showroom",
  "booking.placeholder.showroom": "Choose a showroom",
  "booking.field.purpose": "Purpose of Visit",
  "booking.placeholder.purpose": "Choose a purpose",
  "booking.purpose.testRide": "Test Ride",
  "booking.purpose.consultation": "Product Consultation",
  "booking.purpose.financing": "Financing Simulation",
  "booking.purpose.service": "Service",
  "booking.purpose.other": "Other",
  "booking.field.name": "Full Name",
  "booking.placeholder.name": "Your full name",
  "booking.field.phone": "Phone Number (WhatsApp)",
  "booking.field.email": "Email",
  "booking.optional": "(optional)",
  "booking.field.date": "Date",
  "booking.placeholder.date": "Pick a date",
  "booking.field.time": "Time",
  "booking.placeholder.time": "Pick a time",
  "booking.time.pickDateFirst": "Choose a showroom & date first",
  "booking.time.none": "No slots left",
  "booking.hoursHint": "Opening hours: Mon–Fri 10:00–19:00, Sat–Sun 10:00–17:00, public holidays 10:00–16:00.",
  "booking.field.note": "Note",
  "booking.placeholder.note": "e.g. I'd like to try the Athena, coming with a friend",
  "booking.submit": "Submit & Continue to WhatsApp",
  "booking.submitting": "Sending…",
  "booking.privacy":
    "By submitting, you agree to be contacted by the Wedison team to confirm your appointment.",
  "booking.error.showroom": "Choose the showroom you'd like to visit",
  "booking.error.name": "Enter your full name (min. 2 characters)",
  "booking.error.nameMax": "Name is too long",
  "booking.error.phone": "Enter a valid Indonesian phone number (08xx or +62)",
  "booking.error.email": "Enter a valid email address",
  "booking.error.purpose": "Choose the purpose of your visit",
  "booking.error.date": "Pick a visit date",
  "booking.error.time": "Pick a visit time",
  "booking.error.note": "Note is too long (max. 500 characters)",
  "booking.error.submit.title": "Booking not sent",
  "booking.error.submit.desc":
    "Please try again in a moment, or contact us directly on WhatsApp.",
  "booking.error.rateLimited": "Too many attempts. Please try again in a few minutes.",
  "booking.error.slot": "That slot is no longer available, please pick another time.",
  "booking.error.showroomUnavailable": "This showroom is not taking bookings right now. Please choose another showroom.",
  "booking.success.title": "Thank you, {name}!",
  "booking.success.desc":
    "We've received your booking request. The showroom team will confirm via WhatsApp.",
  "booking.success.opened":
    "WhatsApp has opened in a new tab. Send the pre-filled message so our team can confirm right away.",
  "booking.success.popupBlocked":
    "WhatsApp didn't open automatically? Use the button below to send your confirmation.",
  "booking.success.schedule": "Schedule",
  "booking.success.whatsapp": "Open WhatsApp",
  "booking.success.close": "Done",

  // ===== BaaS (Battery as a Service) — /baas =====
  "nav.baas.description":
    "Buy the bike, subscribe to the battery. Lifetime battery warranty while you subscribe.",
  "baas.hero.tag": "Battery as a Service",
  "baas.hero.title": "The battery is no longer",
  "baas.hero.titleHighlight": "your problem.",
  "baas.hero.description":
    "Buy the bike, subscribe to the battery. Lifetime battery warranty, a lower entry price, and a cost you can count per day.",
  "baas.hero.description@noPrice": "Buy the bike, subscribe to the battery. The battery carries a lifetime warranty for as long as you subscribe.",
  "baas.hero.ctaPrimary": "Calculate Your Cost",
  "baas.hero.ctaSecondary": "Chat on WhatsApp",
  "baas.hero.imageAlt":
    "Wedison Victory, one of the models in the Battery as a Service programme",
  "baas.hero.stat.warranty": "Battery warranty",
  "baas.hero.stat.warrantyValue": "Lifetime",
  "baas.hero.stat.daily": "Battery subscription from",
  "baas.hero.stat.dailySuffix": "/day",
  "baas.hero.stat.vehicle": "Vehicle warranty",
  "baas.hero.stat.vehicleValue": "3 yrs / 100,000 km",
  "baas.hero.scroll": "Scroll",

  "baas.why.kicker": "Why BaaS",
  "baas.why.title":
    "Two reasons people put off going electric. BaaS answers both.",
  "baas.why.1.label": "Reason one",
  "baas.why.1.title": "The sticker price",
  "baas.why.1.desc":
    "An EV costs more than the petrol bike it replaces. BaaS separates the battery, the single most expensive component, from the purchase. You pay for the bike and subscribe to the battery.",
  "baas.why.2.label": "Reason two",
  "baas.why.2.title": "The question nobody asks out loud",
  "baas.why.2.desc":
    "What happens in three years when the battery degrades, and what will it cost? With BaaS the battery carries a lifetime warranty. The answer is simple: it is no longer your problem.",

  "baas.calc.kicker": "Do the maths",
  "baas.calc.title": "Pick your bike, see the cost.",
  "baas.calc.subtitle":
    "We always show the bike price and the battery subscription together, so nothing surprises you at the showroom.",
  "baas.calc.model": "Choose a model",
  "baas.calc.plan": "Battery plan",
  "baas.calc.plan.standard": "Standard",
  "baas.calc.plan.extended": "Extended",
  "baas.calc.plan.extended.hint": "Longer range",
  "baas.calc.plan.onlyStandard": "Standard plan available",
  "baas.calc.unitPrice": "Bike price",
  "baas.calc.unitPrice.note": "Paid once, battery not included",
  "baas.calc.monthly": "Battery subscription",
  "baas.calc.perMonth": "/month",
  "baas.calc.perDay": "/day",
  "baas.calc.perDay.note": "Roughly",
  "baas.calc.included": "Included with every unit",
  "baas.calc.cta": "Request a Quote",
  "baas.calc.ctaSecondary": "Explore the bike",
  "baas.calc.disclaimer":
    "Prices may vary by region and are subject to change without notice. The programme applies to cash, credit and financing purchases for a limited time and limited quantity. Written quotations are confirmed at official Wedison showrooms.",
  "baas.calc.waMessage":
    "Hello Wedison, I am interested in the BaaS programme for the {model} with the {plan} plan. Please send me a quotation.",

  "baas.included.kicker": "What you get",
  "baas.included.title": "Every BaaS unit comes with this.",
  "baas.included.1.title": "Lifetime battery warranty",
  "baas.included.1.desc":
    "For as long as you subscribe, battery performance is our responsibility. Degraded? Replaced.",
  "baas.included.2.title": "Rp 2,000,000 charging incentive",
  "baas.included.2.title@noPrice": "Charging incentive",
  "baas.included.2.desc": "Charging credit to get your journey started.",
  "baas.included.3.title": "Complimentary charging adapter",
  "baas.included.3.desc": "Worth Rp 1,700,000, for everyday charging at home.",
  "baas.included.3.desc@noPrice": "For everyday charging at home.",
  "baas.included.4.title": "3-year / 100,000 km vehicle warranty",
  "baas.included.4.desc": "Whichever comes first.",
  "baas.included.5.title": "2 mechanical keys",
  "baas.included.5.desc": "One for you, one spare.",

  "baas.how.kicker": "How it works",
  "baas.how.title": "Three steps. Nothing hidden.",
  "baas.how.1.title": "Choose a bike and a battery plan",
  "baas.how.1.desc":
    "Victory, Athena or EdPower. Standard plan for all, Extended for Victory.",
  "baas.how.2.title": "Pay for the bike",
  "baas.how.2.desc":
    "Cash, credit or financing through our partners: Kredivo and WOM Finance for individuals, Mandiri for business.",
  "baas.how.3.title": "Subscribe to the battery",
  "baas.how.3.desc":
    "One fixed monthly fee. The battery is covered for life for as long as you subscribe.",
  "baas.how.partners": "Financing partners",
  "baas.how.partners.b2c": "Individuals",
  "baas.how.partners.b2b": "Business",

  "baas.compare.kicker": "BaaS vs regular purchase",
  "baas.compare.title": "What changes when the battery is subscribed.",
  "baas.compare.col.regular": "Regular purchase",
  "baas.compare.col.baas": "With BaaS",
  "baas.compare.1.label": "Paid up front",
  "baas.compare.1.regular": "Bike and battery",
  "baas.compare.1.baas": "Bike only",
  "baas.compare.2.label": "Battery warranty",
  "baas.compare.2.regular": "3 years",
  "baas.compare.2.baas": "Lifetime",
  "baas.compare.3.label": "If the battery degrades",
  "baas.compare.3.regular": "Replacement cost is yours",
  "baas.compare.3.baas": "Replaced by Wedison",
  "baas.compare.4.label": "Monthly fee",
  "baas.compare.4.regular": "None",
  "baas.compare.4.baas": "From Rp 390,000",
  "baas.compare.4.baas@noPrice": "Battery subscription",
  "baas.compare.5.label": "Charging incentive and adapter",
  "baas.compare.5.regular": "Per current promotions",
  "baas.compare.5.baas": "Included",
  "baas.compare.note":
    "Battery warranty on regular purchases follows Wedison's standard warranty terms.",

  "baas.audience.kicker": "Who it is for",
  "baas.audience.title": "Built for everyday riders, not just fleets.",
  "baas.audience.1.title": "Urban commuter",
  "baas.audience.1.desc":
    "Rides to work every day and wants a lower cost than petrol, with no fuel queues.",
  "baas.audience.2.title": "First-time EV buyer",
  "baas.audience.2.desc":
    "Curious, but nervous about the battery. A lifetime warranty removes that doubt.",
  "baas.audience.3.title": "Small business",
  "baas.audience.3.desc":
    "Couriers, rentals, shops. A predictable monthly cost with no battery replacement risk.",

  "baas.charging.kicker": "Charging",
  "baas.charging.title": "At home every day. SuperCharge when you travel.",
  "baas.charging.desc":
    "A home charging adapter is included. For longer trips, SuperCharge stations take the battery from 15% to 95% in 15 minutes in the cities our network already covers.",
  "baas.charging.cta": "See SuperCharge locations",
  "baas.charging.imageAlt": "A Wedison motorcycle charging at a SuperCharge station",

  "baas.faq.kicker": "Questions",
  "baas.faq.title": "Before choosing BaaS",
  "baas.faq.1.q": "Does the monthly fee include the bike instalment?",
  "baas.faq.1.a":
    "No. The monthly fee is the battery subscription. The bike is paid for separately, by cash, credit or financing.",
  "baas.faq.2.q": "Which models are in the BaaS programme?",
  "baas.faq.2.a":
    "Victory (Standard and Extended plans), Athena (Standard) and EdPower (Standard). Bees is not part of this programme.",
  "baas.faq.3.q": "What happens if the battery degrades?",
  "baas.faq.3.a":
    "For as long as you subscribe, the battery carries a lifetime warranty. If performance drops below standard, it is replaced at no extra cost.",
  "baas.faq.4.q": "Where do I charge?",
  "baas.faq.4.a":
    "Day to day at home with the included adapter. When travelling, use SuperCharge stations in the cities our network already covers.",
  "baas.faq.5.q": "How do I pay?",
  "baas.faq.5.a":
    "The bike can be paid for in cash, on credit, or through financing with Kredivo and WOM Finance (individuals) and Mandiri (business). The battery subscription is billed monthly.",
  "baas.faq.6.q": "How long does the programme run?",
  "baas.faq.6.a":
    "The programme runs for a limited time and a limited number of units. The showroom team confirms availability when you request a quotation.",
  "baas.faq.more": "More questions?",
  "baas.faq.moreCta": "See the full FAQ",

  "baas.cta.title": "Start with the bike. Leave the battery to us.",
  "baas.cta.description":
    "Request a written quotation or book a test ride at your nearest showroom.",
  "baas.cta.primary": "Request a Quote on WhatsApp",
  "baas.cta.secondary": "Book a Test Ride",
  "baas.cta.limited": "Limited time, limited quantity.",

  // Language
  language: "English",
  switchLanguage: "Bahasa Indonesia",
};
