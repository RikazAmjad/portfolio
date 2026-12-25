/** Every project shown on the site. The home page cards and the /work/<slug> pages both read from here. */
export type Picture = [src: string, alt: string, w: number, h: number];

export type Story = {
  line: string;
  facts: [label: string, value: string][];
  before: string; scattered: [thing: string, use: string][];
  after: string; tryIt?: string;
  /** One for each picture, in the same order. The pictures are the home card's `details` unless the story has its own. */
  parts: [title: string, text: string][];
  pictures?: Picture[];
  /** Colour around the pictures, white unless the screens are dark. */
  frame?: string;
  also?: string;
  part: string; tools: string[];
};

export type Project = {
  slug: string; name: string; was?: string; now: string; url?: string; site: string; shot: string; size: [number, number]; alt: string; phone?: [src: string, alt: string]; details?: Picture[]; bg: string; light?: boolean;
  /** Fill this in and the project gets its own page at /work/<slug>. */
  story?: Story;
};

export const PROJECTS: Project[] = [
  {
    slug: "inmind", name: "InMind", was: "Orders lived on paper and in Excel, the team ran on WhatsApp, and couriers meant jumping between tabs.",
    now: "Now orders, team and couriers are handled on one screen. I work on it at my job.",
    site: "InMind orders", shot: "/projects/oms.jpg", size: [1024, 571], alt: "InMind order management dashboard", bg: "#5A1653",
    details: [
      ["inmind-dashboard", "Shipment funnel on the InMind dashboard, from booked to delivered", 1200, 840],
      ["inmind-couriers", "InMind connected to TCS, Leopards, PostEx and M&P", 1200, 797],
      ["inmind-returns", "InMind return tracking, with days passed and return status", 1200, 650],
    ],
    story: {
      line: "An order management system for online sellers: orders, the team and the couriers in one place.",
      facts: [["What it is", "Order management system"], ["Where", "My full time job"], ["Built by", "A team, me included"]],
      before: "It lived in four places.",
      scattered: [["Paper", "for the order records"], ["Excel", "for the rest of them"], ["WhatsApp", "for running the team"], ["Browser tabs", "for the couriers"]],
      after: "Now it's one screen.",
      tryIt: "This is a small copy with made-up orders. Move one from the first call to the front door.",
      parts: [
        ["See where every parcel is", "The dashboard counts shipments at each stage, from booked to delivered, so you can see where parcels are waiting."],
        ["Book couriers from the same page", "The couriers connect to InMind. Nobody has to keep a tab open for each one."],
        ["Follow what comes back", "Returned parcels get their own list, with the days passed and whether they arrived in good shape."],
      ],
      also: "It also covers customers, delivery attempts, refunds, receivables, inventory, reports and who is allowed to see what.",
      part: "I work on InMind with a team. My work includes the orders and booking pages, the dashboards, ledgers and receivables, and the permissions that decide who sees what.",
      tools: ["Next.js", "React", "Redux", "Material UI", "Express", "MongoDB", "Redis"],
    },
  },
  {
    slug: "washwell", name: "WashWell", was: "Busy people in the UAE needed someone to collect, dry clean and return their clothes.",
    now: "Now they fill in the details, set a pickup spot, and a rider brings everything back clean.", url: "https://washwell.ae/",
    site: "washwell.ae", shot: "/work/washwell.webp", size: [1440, 900], alt: "WashWell website home page", bg: "#FFD000", light: true,
    phone: ["washwell-book", "WashWell pickup booking form on a phone"],
    story: {
      line: "A laundry in Dubai that comes to your door: book a pickup, and the clothes come back clean.",
      facts: [["What it is", "Laundry pickup and delivery"], ["Where", "Dubai, UAE"], ["Built by", "A small team, me included"]],
      before: "Laundry ate the evening.",
      scattered: [["Sort", "the pile"], ["Wash", "and wait for it"], ["Iron", "one shirt at a time"], ["Fold", "and put it all away"]],
      after: "Now it's one pickup.",
      tryIt: "Fill a bag and send it off. The prices are from the WashWell price list, but this copy books nothing.",
      parts: [
        ["Book without a phone call", "Name, address and a pickup time. That's enough for a rider to come to the door."],
        ["Know the price first", "Every item has its own price on the list, so nobody has to hand over a bag and guess."],
        ["Put everything in one bag", "Dry cleaning, washing, ironing, carpets and curtains each have their own page, and one pickup covers them all."],
      ],
      pictures: [
        ["washwell-form", "WashWell booking form asking for name, phone, address and pickup time", 1200, 992],
        ["washwell-prices", "WashWell price list for traditional wear, in AED", 1200, 628],
        ["washwell-care", "WashWell services: dry cleaning, wash and fold, ironing and pressing", 1200, 484],
      ],
      also: "Behind the website, the WashWell team has its own admin for orders, invoices, prices, promo codes and customers.",
      part: "I worked on WashWell with a small team. My work includes the public website, the pickup booking section, the promo offers and getting it ready to go live.",
      tools: ["Laravel", "React", "Inertia", "Tailwind CSS"],
    },
  },
  {
    slug: "madina-bites", name: "Madina Bites", was: "Everyone had to come to the restaurant just to see the menu and order.",
    now: "Now they order from home or the office, pay online if they like, and a rider brings it.", url: "https://madinabites.com/",
    site: "madinabites.com", shot: "/work/madinabites.webp", size: [1440, 900], alt: "Madina Bites online menu", bg: "#F2EEE5", light: true,
    phone: ["madinabites-dish", "Madina Bites dish page on a phone"],
    story: {
      line: "Online ordering for a restaurant in Madina: see the menu, fill a cart and have it brought to you.",
      facts: [["What it is", "Restaurant ordering"], ["Where", "Madina, Saudi Arabia"], ["Built by", "Me, start to finish"]],
      before: "You had to go there.",
      scattered: [["Walk", "to the restaurant"], ["Look", "at the menu"], ["Order", "at the counter"], ["Carry", "it back"]],
      after: "Now the food comes to you.",
      tryIt: "Put some dishes on the tray and send it to the kitchen. The dishes and prices are real, but this copy orders nothing.",
      parts: [
        ["The whole menu, from anywhere", "Every dish has a photo, a price and a short description, sorted from breakfast to sweets."],
        ["A cart that keeps your order", "Change how many you want or take something out, and the total follows. Leave and come back, and it's still there."],
        ["Pay the way you like", "Cash when the food arrives, or online with a card or Apple Pay before it does."],
      ],
      pictures: [
        ["madinabites-dishes", "Madina Bites breakfast menu with photos and prices", 1200, 454],
        ["madinabites-cart", "Madina Bites cart with four dishes and the total", 1200, 917],
        ["madinabites-checkout", "Madina Bites checkout with card, Apple Pay and cash on delivery", 1200, 793],
      ],
      frame: "#5A1653",
      also: "The restaurant has its own side too: a private list of every order, which can be searched and filtered by how it was paid.",
      part: "I built this one on my own: the menu, the cart, the checkout with online payment, the order emails and the admin where the restaurant sees its orders.",
      tools: ["Next.js", "React", "Supabase", "Zustand", "Material UI", "Telr payments"],
    },
  },
  {
    slug: "coadvert", name: "CoAdvert", was: "A Swedish family business makes bags, caps and textiles, but had no website to show them on.",
    now: "Now buyers browse the whole catalogue and ask for a quote online.", url: "https://www.coadvert.com/",
    site: "coadvert.com", shot: "/work/coadvert.webp", size: [1440, 900], alt: "CoAdvert website home page", bg: "#744470",
    phone: ["coadvert-products", "CoAdvert product catalogue on a phone"],
    story: {
      line: "A catalogue and quote form for a family textile company that sells to businesses around the world.",
      facts: [["What it is", "Catalogue and quotes"], ["Where", "Stockholm, Sweden"], ["Built by", "Me, start to finish"]],
      before: "None of this was online.",
      scattered: [["Bags", "in cotton, recycled or woven"], ["Towels", "and bathrobes"], ["Caps", "with your logo on them"], ["Gloves", "from cotton to nitrile"]],
      after: "Now it's all in one place.",
      tryIt: "Put your name on one of their cotton bags and see the request it makes. This copy sends nothing.",
      parts: [
        ["Find the right product", "Eight product families, from bags to rugs, each with its own page. Buyers see the types side by side."],
        ["See what can change", "Fabric weights, handles and printing methods sit next to photos of bags made for real clients."],
        ["Ask once, with everything in it", "Buyers choose the products, say how many they need and can attach their own design."],
      ],
      pictures: [
        ["coadvert-families", "CoAdvert catalogue showing cotton, organic and recycled bags", 1200, 596],
        ["coadvert-bags", "CoAdvert cotton bags page with specifications and photos", 1200, 861],
        ["coadvert-quote", "CoAdvert quote form with products, quantity and message", 996, 1071],
      ],
      also: "Certificates, client references and services have their own pages too, so buyers can check the company before they write.",
      part: "I built this one on my own: the catalogue, the product pages, the quote form with design uploads, and the checks that keep spam out of it.",
      tools: ["Next.js", "React", "TypeScript", "Supabase", "Nodemailer"],
    },
  },
];
