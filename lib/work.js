// Every claim here comes from the project's own README, code, git history or
// live page. Numbers are measured ones from those sources, not estimates.

import moxelShot from "@/public/work/moxel.jpg";
import blinkedShot from "@/public/work/blinked.jpg";
import stocksShot from "@/public/work/a5stocks.jpg";
import wenoteShot from "@/public/work/wenote.jpg";
import hillcrestShot from "@/public/work/hillcrest.jpg";
import elitestayShot from "@/public/work/elitestay.jpg";
import todinShot from "@/public/work/todin.jpg";
import drtauqeerShot from "@/public/work/drtauqeer.jpg";
import oceanblueShot from "@/public/work/oceanblue.jpg";
import sprocketPoster from "@/public/work/sprocket-poster.jpg";

export const contact = {
  email: "asharibhashmi7@gmail.com",
  phone: "+92 332 4792043",
  phoneHref: "tel:+923324792043",
  whatsapp: "https://wa.me/923324792043",
  github: "https://github.com/a5harib",
  linkedin: "https://linkedin.com/in/asharib-hashmi",
};

export const proof = [
  { value: "13.6s", label: "GPU render of a 20-second reel, down from 190.4s" },
  { value: "55.5%", label: "of 18,414 BTC hourly calls right, tested walk-forward" },
  { value: "0.2s", label: "per browser command for AI agents, not 2s" },
  { value: "5", label: "client sites shipped, from Dubai to Toronto" },
];

export const projects = [
  {
    id: "moxel",
    name: "Moxel",
    kind: "My product",
    meta: "Solo build since September 2026",
    summary:
      "Analytics for small stores and apps. It shows where visitors give up, like the phone field at checkout, and says what to fix first.",
    specs: [
      ["Stack", "Next.js 16, Convex, Clerk, Vitest"],
      ["Installs", "Script tag, npm, WordPress plugin, Shopify pixel"],
      ["Privacy", "No cookies, raw IPs never saved, visitor codes reset weekly"],
    ],
    links: [
      { label: "getmoxel.com", href: "https://www.getmoxel.com" },
      { label: "npm", href: "https://www.npmjs.com/package/getmoxel" },
      { label: "WordPress plugin", href: "https://wordpress.org/plugins/getmoxel/" },
    ],
    code: [
      { kind: "cmd", text: "npm install getmoxel" },
      { kind: "code", text: 'import { Moxel } from "getmoxel/react";' },
      { kind: "code", text: '<Moxel siteKey="mx_pub_..." depth="vibey" />' },
    ],
    media: {
      type: "image",
      image: moxelShot,
      alt: "Moxel home page with an example checkout where the phone field fails",
    },
  },
  {
    id: "sprocket",
    name: "Sprocket",
    kind: "Open source",
    meta: "GPU renderer for vertical reels",
    summary:
      "Composites every frame on the GPU with wgpu, shapes text in Rust, and pipes raw frames straight into the laptop's hardware H.264 encoder.",
    stat: {
      value: "13.6s",
      label:
        "to render a full 20-second reel. HyperFrames took 190.4s on the same laptop, and the outputs match at 0.972 SSIM.",
    },
    specs: [
      ["Stack", "Rust, wgpu, cosmic-text, tiny-skia"],
      ["Output", "1080×1920 at 30 fps, H.264 on Intel Quick Sync"],
    ],
    links: [{ label: "GitHub", href: "https://github.com/A5harib/sprocket" }],
    media: {
      type: "video",
      src: "/work/sprocket-reel.mp4",
      poster: sprocketPoster,
      alt: "A vertical reel rendered by Sprocket, a dog swimming with text animating over it",
      caption: "Rendered by Sprocket",
    },
  },
  {
    id: "bots",
    name: "Forecasting bots",
    kind: "Python and ML",
    meta: "Seven $100 paper bots, running around the clock",
    summary:
      "Models that call the next hour for BTC, gold and five other coins, tested walk-forward on data they never saw. The bots run on a Hugging Face Space.",
    stat: {
      value: "55.5%",
      label:
        "of 18,414 BTC hourly calls right, against 50.7% for always-up. It beat always-up in 16 of 16 test quarters.",
    },
    note: "After trading fees the edge is gone. The bots trade fake money, and their pages say so.",
    specs: [["Stack", "Python, FastAPI, Binance data, React, Vite"]],
    links: [
      { label: "Live terminal", href: "https://a5stocks-seven.vercel.app" },
      { label: "Paper bots", href: "https://a5harib-a5stocks-backend.hf.space/paper" },
    ],
    media: {
      type: "image",
      image: stocksShot,
      alt: "a5stocks trading terminal with a BTC chart and a live order book",
      chip: "paper money only",
    },
  },
  {
    id: "blinked",
    name: "Blinked",
    kind: "Android app",
    meta: "React Native with a native Java service",
    summary:
      "Counts the Instagram Reels you watch against the ones you flick past, using an Android accessibility service and SQLite. Its website prints a shareable doomscroll receipt.",
    specs: [["Stack", "React Native, Java, SQLite, Groq vision"]],
    links: [
      { label: "Website", href: "https://blinked-web.vercel.app" },
      { label: "GitHub", href: "https://github.com/A5harib/blinked-app" },
    ],
    media: {
      type: "image",
      image: blinkedShot,
      alt: "Blinked page that prints a receipt of Reels watched against Reels flicked past",
    },
  },
  {
    id: "surf",
    name: "surf",
    kind: "Browser for AI agents",
    meta: "Node daemon with a Rust client",
    summary:
      "A daemon keeps a logged-in Chrome warm, so an agent's command comes back in about 0.2 seconds instead of waiting 2 seconds for a browser to launch. Pages come back as short text with refs to click.",
    stat: { value: "0.2s", label: "per command, against about 2s to launch a browser" },
    specs: [["Stack", "Node, Chrome DevTools Protocol, Rust, MCP"]],
    links: [],
    privateNote: "Private repo",
    media: {
      type: "terminal",
      lines: [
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
    },
  },
  {
    id: "wenote",
    name: "WeNote",
    kind: "Final year project",
    meta: "Team build",
    summary:
      "Shared docs, a whiteboard and voice on one page, with an AI that answers from what the team wrote.",
    specs: [
      ["My part", "Wireframes, the first Convex backend, agent key hashing, the workspace redesign"],
      ["Stack", "Next.js, Convex, Clerk, Tiptap, OpenRouter"],
    ],
    links: [{ label: "Live app", href: "https://wenote-workspace.vercel.app" }],
    media: {
      type: "image",
      image: wenoteShot,
      alt: "WeNote home page showing notes, a whiteboard and an AI question in one workspace",
    },
  },
];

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
    stack: "Next.js, search and filters",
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
    stack: "Next.js, custom CMS",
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
];

export const about = {
  statement:
    "I take projects from the first wireframe to the deployed site: the data model, the backend, the pages, and the admin tools the client uses after launch. Outside client work I build my own things, and I publish the numbers, even when they are bad.",
  education: "BS Software Engineering, University of Central Punjab",
  stack: [
    { group: "Web", items: "Next.js, React 19, TypeScript, Tailwind CSS" },
    { group: "Data", items: "Convex, Supabase, Postgres, MongoDB, Node.js, FastAPI" },
    { group: "Also", items: "Rust and wgpu, Python for ML, React Native and Android" },
  ],
};
