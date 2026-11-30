export const site = {
  name: "Radu Andrei Gorcea",
  label: "Full-Stack Developer",
  desc: "Full-stack developer in Romania. I build websites for clients and ship my own products, from the database to the app on your phone.",
  email: "radu.andrei787@gmail.com",
  phone: "+40 757 967 797",
  github: "https://github.com/raduandreigorcea",
  linkedin: "https://www.linkedin.com/in/radu-andrei-gorcea/",
};

const gh = (repo: string) => `https://github.com/raduandreigorcea/${repo}`;

/* ─────────────────────────────────────────────────────────────
 * Personal projects: my own products.
 * The first entry gets the wide card.
 * ───────────────────────────────────────────────────────────── */

export interface Project {
  title: string;
  /** One line that says what it is */
  pitch: string;
  description: string;
  stack: string;
  colour: string;
  href?: string;
  repo?: string;
  /** File name in src/assets/work */
  image: string;
  imageAlt: string;
}

export const projects: Project[] = [
  {
    title: "Bagful",
    pitch: "Everyone you shop with, on one list.",
    description:
      "A shared grocery list for family, partners and flatmates. When someone adds, checks off or buys an item, every phone on the list updates in the same second. Works offline and ships as an Android app.",
    stack: "Vue, Supabase, Capacitor",
    colour: "#5aa872",
    href: "https://famcart-app.vercel.app/",
    repo: gh("Bagful"),
    image: "bagful-og.png",
    imageAlt: "Bagful: “Everyone you shop with, on one list.” beside a phone with a shared list of cheese, bananas, milk, eggs and bread, tomatoes already ticked off",
  },
  {
    title: "Idleview",
    pitch: "Time, weather and a photo that fits the season, on a screen at home.",
    description:
      "A fullscreen clock, weather and photo display for a Raspberry Pi. The photo follows the season, the time of day and the weather, and you change settings from your phone.",
    stack: "Tauri, Rust, Axum, Vue",
    colour: "#8f86f0",
    href: "https://raduandreigorcea.github.io/Idleview-Web/",
    repo: gh("Idleview"),
    image: "idleview-og.png",
    imageAlt: "Idleview: “Time, weather and the season, on one screen.” beside a screen showing 19:08 over a forest of bluebells",
  },
  {
    title: "Burta Plină",
    pitch: "The most food your money can buy.",
    description:
      "Pick a fast-food chain and a budget. It compares Wolt, Glovo and Bolt Food and finds the order with the most grams of food, fees included.",
    stack: "Next.js, TypeScript, Vitest",
    colour: "#f0b429",
    href: "https://burta-plina.vercel.app",
    repo: gh("burta-plina"),
    image: "burta-plina-og.png",
    imageAlt: "Burta Plină: “The most food your money can buy.” beside its order form with an address, a fast-food chain and a budget",
  },
  {
    title: "Homebase",
    pitch: "Your old laptop, now the control panel for your home.",
    description:
      "Finds every device on the network, opens an SSH terminal to a Raspberry Pi, wakes a PC and controls the TV. No cloud, nothing leaves your network.",
    stack: "TypeScript, Python, Rust",
    colour: "#34d399",
    repo: gh("homebase"),
    image: "homebase-og.png",
    imageAlt: "Homebase: “Your old laptop runs your home.” beside its dashboard of the devices on a home network",
  },
  {
    title: "Vantage",
    pitch: "Business ideas hiding in Reddit threads.",
    description:
      "Reads Reddit discussions, has AI pick out the business ideas in them and lets you browse and rank them. Built with Cristian Ruse.",
    stack: "Astro, React, Prisma, PostgreSQL",
    colour: "#2fa8e6",
    href: "https://raduandreigorcea.github.io/Vantage-Landing-Page/",
    repo: "https://github.com/RuseCristian/Vantange-AI-business-Leads",
    image: "vantage-og.png",
    imageAlt: "Vantage: “Business ideas hiding in Reddit threads.” beside its landing page",
  },
];

export const tools = ["TypeScript", "Vue", "Astro", "Rust", "Tauri", "Node.js", "Python", "PostgreSQL", "Supabase", "GSAP"];
