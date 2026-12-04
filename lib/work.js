// Every claim here comes from the project's own README, code, git history or
// live page. Numbers are measured ones from those sources, not estimates.

import moxelShot from "@/public/work/moxel.jpg";
import sprocketShot from "@/public/work/sprocket.jpg";
import blinkedShot from "@/public/work/blinked.jpg";
import stocksShot from "@/public/work/a5stocks.jpg";
import wenoteShot from "@/public/work/wenote.jpg";
import hillcrestShot from "@/public/work/hillcrest.jpg";
import elitestayShot from "@/public/work/elitestay.jpg";
import todinShot from "@/public/work/todin.jpg";
import drtauqeerShot from "@/public/work/drtauqeer.jpg";
import oceanblueShot from "@/public/work/oceanblue.jpg";
import noorShot from "@/public/work/noor.jpg";

export const contact = {
  email: "asharibhashmi7@gmail.com",
  phone: "+92 332 4792043",
  phoneHref: "tel:+923324792043",
  github: "https://github.com/a5harib",
  linkedin: "https://linkedin.com/in/asharib-hashmi",
};

export const heroShots = {
  main: { image: hillcrestShot, alt: "Hillcrest Home property site with a Dubai skyline" },
  left: { image: elitestayShot, alt: "Elite Stay vacation rental search" },
  right: { image: todinShot, alt: "Todin cashback partner directory" },
};

export const moxel = {
  name: "Moxel",
  image: moxelShot,
  alt: "Moxel home page with an example checkout where the phone field fails",
  since: "My own product, built since September 2026",
  summary:
    "Analytics for small stores and apps. It shows where visitors give up, like the phone field at checkout, and says what to fix first.",
  links: [
    { label: "getmoxel.com", href: "https://www.getmoxel.com" },
    { label: "npm package", href: "https://www.npmjs.com/package/getmoxel" },
    { label: "WordPress plugin", href: "https://wordpress.org/plugins/getmoxel/" },
  ],
  snippet: [
    { kind: "cmd", text: "npm install getmoxel" },
    { kind: "gap" },
    { kind: "code", text: 'import { Moxel } from "getmoxel/react";' },
    { kind: "gap" },
    { kind: "code", text: '<Moxel siteKey="mx_pub_..." depth="vibey" />' },
  ],
  snippetNote:
    "The tracker is its own MIT package, with script tag, React, Node and Shopify checkout entries.",
  facts: [
    {
      title: "No cookies, no stored IDs",
      body: "Nothing typed into a form is read. The raw IP is never saved, and visitors are counted with codes that reset weekly.",
    },
    {
      title: "Fixes, ranked",
      body: "Plain rules turn visits into a short list: the field people stop at, the button they hammer, and what to change first.",
    },
    {
      title: "Installs where stores live",
      body: "A script tag, the npm package, a plugin listed on wordpress.org, and a Shopify custom pixel for checkout.",
    },
    {
      title: "Built on",
      body: "Next.js 16, Convex, Clerk and Tailwind 4, with Vitest suites across the backend.",
    },
  ],
};

export const sprocket = {
  name: "Sprocket",
  kind: "Rust and wgpu",
  image: sprocketShot,
  alt: "Three frames from a vertical reel rendered by Sprocket, the middle one with motion blur",
  body: "A GPU renderer for short vertical reels. It composites frames with wgpu, shapes text in Rust, and pipes raw frames into hardware H.264.",
  stat: { from: "190.4s", to: "13.6s" },
  statNote: "A full 20-second reel, HyperFrames against Sprocket on the same laptop.",
  links: [{ label: "GitHub", href: "https://github.com/A5harib/sprocket" }],
};

export const blinked = {
  name: "Blinked",
  kind: "Android app",
  image: blinkedShot,
  alt: "Blinked page that prints a receipt of Reels watched against Reels flicked past",
  body: "Counts the Instagram Reels you watch against the ones you flick past, using an Android accessibility service and SQLite. Its website prints a shareable doomscroll receipt.",
  stack: "React Native, Java, SQLite, Groq vision",
  links: [
    { label: "Website", href: "https://blinked-web.vercel.app" },
    { label: "GitHub", href: "https://github.com/A5harib/blinked-app" },
  ],
};

export const trading = {
  name: "Crypto forecasting bots",
  kind: "Python and ML",
  image: stocksShot,
  alt: "a5stocks trading terminal with a BTC daily chart and live order book",
  body: "Models that call the next hour for BTC, gold and five other coins, tested walk-forward on data they never saw. Seven $100 paper bots run around the clock on a Hugging Face Space.",
  stats: [
    { value: "55.5%", label: "right on 18,414 BTC calls, against 50.7% for always-up" },
    { value: "16 of 16", label: "test quarters where it beat always-up, 2023 to 2026" },
  ],
  honesty:
    "After trading fees the edge is gone. The bots trade fake money and their pages say so.",
  stack: "Python, FastAPI, Binance data, React and Vite",
  links: [
    { label: "Live terminal", href: "https://a5stocks-seven.vercel.app" },
    { label: "Paper bots", href: "https://a5harib-a5stocks-backend.hf.space/paper" },
  ],
};

export const surf = {
  name: "surf",
  kind: "Browser for AI agents",
  transcript: [
    { kind: "cmd", text: "surf open example.com" },
    { kind: "out", text: "Example Domain" },
    { kind: "out", text: "https://example.com/" },
    { kind: "cmd", text: "surf snap" },
    { kind: "out", text: "# Example Domain" },
    { kind: "out", text: "url: https://example.com/" },
    { kind: "ref", text: '@e1 link "Learn more"' },
    { kind: "cmd", text: "surf click @e1" },
    { kind: "out", text: "ok" },
  ],
  body: "A daemon keeps a logged-in Chrome warm, so each agent command takes about 0.2 seconds instead of a 2-second launch. Pages come back as short text with refs to click.",
  stack: "Node, Chrome DevTools Protocol, Rust client, MCP",
};

export const wenote = {
  name: "WeNote",
  kind: "Final year project, team build",
  image: wenoteShot,
  alt: "WeNote home page showing notes, a whiteboard and an AI question in one workspace",
  body: "Shared docs, a whiteboard and voice on one page, with an AI that answers from what the team wrote. My part: the wireframes, the first Convex backend, agent key hashing, and the workspace redesign.",
  stack: "Next.js, Convex, Clerk, Tiptap, OpenRouter",
  links: [{ label: "Live app", href: "https://wenote-workspace.vercel.app" }],
};

export const clients = [
  {
    id: "hillcrest",
    name: "Hillcrest Home",
    where: "Real estate, Dubai",
    image: hillcrestShot,
    alt: "Hillcrest Home site with a Dubai skyline hero and property search",
    body: "Property site for a Dubai brokerage, with an admin area and an email dashboard built on Resend: inbox, sent mail and delivery status per message.",
    stack: "Next.js, Convex, Clerk, Resend",
    href: "https://www.hillcresthome-re.com",
  },
  {
    id: "elitestay",
    name: "Elite Stay",
    where: "Vacation rentals, Toronto",
    image: elitestayShot,
    alt: "Elite Stay home page with a property search bar",
    body: "Direct-booking site for premium vacation rentals across the Greater Toronto Area, with search, filters and an enquiry flow.",
    stack: "Next.js, search and filters, enquiries",
    href: "https://www.elitestay.ca",
  },
  {
    id: "todin",
    name: "Todin",
    where: "Cashback and rewards",
    image: todinShot,
    alt: "Todin partner directory with Temu, Amazon, Shein and eBay",
    body: "Partner directory for a cashback app, linking shoppers to stores like Amazon and eBay, with a wallet for rewards.",
    stack: "React, Node.js, MongoDB",
    href: "https://todin.app",
  },
  {
    id: "drtauqeer",
    name: "Dr. Tauqeer Imran",
    where: "Personal site, FH Group",
    image: drtauqeerShot,
    alt: "Dr. Tauqeer Imran site header and portrait banner",
    body: "Media-heavy personal site, part of my work for FH Group, with a custom CMS for galleries and tuned image loading.",
    stack: "Next.js, custom CMS, image optimization",
    href: "https://www.drtauqeerimran.com",
  },
  {
    id: "oceanblue",
    name: "Ocean Blue",
    where: "Laundry marketplace",
    image: oceanblueShot,
    alt: "Ocean Blue laundry service home page",
    body: "Laundry pickup marketplace with Google Maps vendor discovery and a dashboard for vendors.",
    stack: "React, Google Maps API",
    href: "https://oceanblue-two.vercel.app",
  },
  {
    id: "noor",
    name: "Noor Baby Sweet",
    where: "Massage and spa, Lahore",
    image: noorShot,
    alt: "Noor Baby Sweet home page with a reservation bar",
    body: "English and Urdu site for a two-branch spa: services, therapists, PKR rates and a multi-step booking flow saved to Supabase through a versioned REST API.",
    stack: "Next.js 16, TypeScript, Supabase",
    href: null,
  },
];

export const about = {
  education: "BS Software Engineering, University of Central Punjab",
  stack: [
    { group: "Web", items: "Next.js, React 19, TypeScript, Tailwind CSS" },
    { group: "Data", items: "Convex, Supabase, Postgres, MongoDB, Node.js, FastAPI" },
    { group: "Also", items: "Rust and wgpu, Python for ML, React Native and Android" },
  ],
};
