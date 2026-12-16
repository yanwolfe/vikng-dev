import type { ReactNode } from "react";
import {
  Bot,
  Shield,
  Gamepad2,
  Wallet,
  Boxes,
  InfinityIcon,
  Cloud,
  Box,
  GitBranch,
  Server,
  Activity,
  Globe,
  Code2,
  Terminal,
  Waves,
  Network,
  Users,
} from "lucide-react";
import {
  SiReact,
  SiAmazon,
  SiAmazonapigateway,
  SiAwslambda,
  SiGooglecloud,
  SiDocker,
  SiTerraform,
  SiGodotengine,
  SiAndroid,
  SiEthereum,
  SiCloudflare,
  SiGithubactions,
  SiGoogleads,
  SiPosthog,
  SiSolidity,
  SiNextdotjs,
  SiWhatsapp,
  SiPython,
  SiTypescript,
  SiGoogleplay,
  SiAudacity,
  SiRust,
  SiBevy,
  SiHomebrew,
  SiAnthropic,
  SiOpenai,
  SiSteam,
} from "react-icons/si";
import { MacosIcon } from "@/components/icons/macos-icon";
import { SwiftIcon } from "@/components/icons/swift-icon";
import { TanstackIcon } from "@/components/icons/tanstack-icon";
import { XcodeIcon } from "@/components/icons/xcode-icon";
import { CloudflareWorkersIcon } from "@/components/icons/cloudflare-workers-icon";

export type ProjectImage = {
  src: string;
  alt: string;
  theme: "light" | "dark" | "any";
};

type TechItem = {
  label: string;
  icon: ReactNode;
};

type MonoSvgIconProps = {
  src: string;
  label: string;
};

const MonoSvgIcon = ({ src, label }: MonoSvgIconProps) => (
  <span
    className="inline-flex size-5 text-current"
    role="img"
    aria-label={label}
    style={{
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskSize: "contain",
      maskSize: "contain",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      backgroundColor: "currentColor",
    }}
  />
);

export type Project = {
  title: string;
  href: string;
  opensourceHref?: string;
  description: string;
  status: "in production" | "in development" | "sunset";
  imageFit?: "cover" | "contain";
  selfPreview?: boolean;
  techHighlights: TechItem[];
  allTechnologies: TechItem[];
  roles: string[];
  achievements: string[];
  images?: ProjectImage[];
  icon: ReactNode;
};

export const projects: Project[] = [
  {
    title: "Threatlight",
    href: "https://threatlight.com",
    description: "Targeted Detection and Response",
    status: "in production",
    techHighlights: [
      { label: "AI agents", icon: <Bot className="size-5" /> },
      { label: "Cloud Infrastructure", icon: <Cloud className="size-5" /> },
      { label: "CI/CD", icon: <GitBranch className="size-5" /> },
    ],
    allTechnologies: [
      { label: "AI agents", icon: <Bot className="size-5" /> },
      { label: "Cloud Infrastructure", icon: <Cloud className="size-5" /> },
      { label: "Containers", icon: <Box className="size-5" /> },
      { label: "CI/CD", icon: <GitBranch className="size-5" /> },
      { label: "Virtual Machines", icon: <Server className="size-5" /> },
      { label: "Monitoring & observability", icon: <Activity className="size-5" /> },
      { label: "Networking", icon: <Globe className="size-5" /> },
      { label: "Web application", icon: <Code2 className="size-5" /> },
      { label: "Backend services", icon: <Terminal className="size-5" /> },
    ],
    roles: [
      "AI agent engineering",
      "Full-stack product development",
      "Cloud platform engineering",
      "Pentests & incident response",
    ],
    achievements: [
      "Built and shipped the AI SOC analyst that investigates our alerts",
      "Co-designing the Rust platform that replaces our endpoint tooling",
      "Built the MDR web app and its cloud infrastructure as code",
      "Monitoring thousands of endpoints in production",
    ],
    images: [{ src: "/projects/threatlight.png", alt: "Threatlight product interface", theme: "any" }],
    icon: <Shield className="size-4" />,
  },
  {
    title: "Flowcost",
    href: "https://github.com/yanwolfe/flowcost",
    opensourceHref: "https://github.com/yanwolfe/flowcost",
    description: "Expense Tracker for Digital Nomads",
    status: "sunset",
    techHighlights: [
      { label: "CloudFlare", icon: <SiCloudflare className="size-5" /> },
      { label: "WhatsApp Business", icon: <SiWhatsapp className="size-4" /> },
      { label: "Google Ads", icon: <SiGoogleads className="size-5" /> },
    ],
    allTechnologies: [
      { label: "PostHog", icon: <SiPosthog className="size-5" /> },
      { label: "WhatsApp Business", icon: <SiWhatsapp className="size-4" /> },
      { label: "TypeScript", icon: <SiTypescript className="size-5" /> },
      { label: "Tanstack Start", icon: <TanstackIcon className="size-5" /> },
      { label: "Google Ads", icon: <SiGoogleads className="size-5" /> },
      { label: "Cloudflare Workers", icon: <CloudflareWorkersIcon className="size-5" /> },
    ],
    roles: [
      "End to end development",
      "Landing page with SSR",
      "Develop web application",
      "Develop WhatsApp AI assistant",
    ],
    achievements: [
      "Ship solo project with google ads campaign",
      "Write-capable AI assistant in WhatsApp",
    ],
    images: [
      { src: "/projects/flowcost-light.png", alt: "Flowcost light theme interface", theme: "light" },
      { src: "/projects/flowcost-dark.png", alt: "Flowcost dark theme interface", theme: "dark" },
    ],
    icon: <Wallet className="size-4" />,
  },
  {
    title: "Sluice",
    href: "https://sluice.vikng.dev",
    opensourceHref: "https://github.com/yanwolfe/sluice",
    description: "Pools AI coding subscriptions behind one local address",
    status: "in production",
    imageFit: "contain",
    techHighlights: [
      { label: "Swift", icon: <SwiftIcon className="size-5" /> },
      { label: "MacOS", icon: <MacosIcon className="size-5" /> },
      { label: "Local proxy", icon: <Network className="size-5" /> },
    ],
    allTechnologies: [
      { label: "Swift", icon: <SwiftIcon className="size-5" /> },
      { label: "MacOS", icon: <MacosIcon className="size-5" /> },
      { label: "Local proxy", icon: <Network className="size-5" /> },
      { label: "Claude Code", icon: <SiAnthropic className="size-5" /> },
      { label: "Codex", icon: <SiOpenai className="size-5" /> },
      { label: "Homebrew", icon: <SiHomebrew className="size-5" /> },
      { label: "Cloudflare Workers", icon: <CloudflareWorkersIcon className="size-5" /> },
    ],
    roles: [
      "End to end development",
      "Menu bar app and command line tool",
      "Signed, notarized releases through Homebrew",
    ],
    achievements: [
      "One local address for Claude Code and Codex",
      "Routes each request to the account that can answer it",
    ],
    images: [{ src: "/projects/sluice.png", alt: "Sluice macOS app icon", theme: "any" }],
    icon: <Waves className="size-4" />,
  },
  {
    title: "AutoQuit",
    href: "/autoquit",
    opensourceHref: "https://github.com/yanwolfe/AutoQuit",
    description: "MacOS cleanup utility",
    status: "in production",
    imageFit: "contain",
    techHighlights: [
      { label: "Swift", icon: <SwiftIcon className="size-5" /> },
      { label: "Xcode", icon: <XcodeIcon className="size-5" /> },
      { label: "MacOS", icon: <MacosIcon className="size-5" /> },
    ],
    allTechnologies: [],
    roles: [],
    achievements: [],
    images: [
      { src: "/projects/autoquit.png", alt: "AutoQuit macOS app icon", theme: "any" },
    ],
    icon: <MacosIcon className="size-4" />,
  },
  {
    title: "Overmatch",
    href: "https://github.com/yanwolfe/overmatch",
    opensourceHref: "https://github.com/yanwolfe/overmatch",
    description: "Realistic 3D Multiplayer Tank Game",
    status: "in development",
    techHighlights: [
      { label: "Rust", icon: <SiRust className="size-5" /> },
      { label: "Bevy", icon: <SiBevy className="size-5" /> },
      { label: "Multiplayer", icon: <Users className="size-5" /> },
    ],
    allTechnologies: [
      { label: "Rust", icon: <SiRust className="size-5" /> },
      { label: "Bevy", icon: <SiBevy className="size-5" /> },
      { label: "Multiplayer", icon: <Users className="size-5" /> },
      { label: "Dedicated servers", icon: <Server className="size-5" /> },
      { label: "AWS", icon: <SiAmazon className="size-5" /> },
      { label: "Cloudflare Workers", icon: <CloudflareWorkersIcon className="size-5" /> },
      { label: "Steam", icon: <SiSteam className="size-5" /> },
    ],
    roles: [
      "End to end development",
      "Physics, ballistics and damage simulation",
      "Authoritative server netcode",
    ],
    achievements: [
      "Destructible buildings and module-level tank damage",
      "Dedicated authoritative servers for 30-tank battles",
    ],
    images: [{ src: "/projects/overmatch.jpg", alt: "Three tanks firing in Overmatch", theme: "any" }],
    icon: <Gamepad2 className="size-4" />,
  },
  {
    title: "Ironfront",
    description: "Android Tank Game",
    status: "sunset",
    href: "https://github.com/yanwolfe/ironfront",
    opensourceHref: "https://github.com/yanwolfe/ironfront",
    techHighlights: [
      { label: "Godot", icon: <SiGodotengine className="size-5" /> },
      { label: "Android", icon: <SiAndroid className="size-5" /> },
    ],
    allTechnologies: [
      { label: "Godot", icon: <SiGodotengine className="size-5" /> },
      { label: "GDScript", icon: <SiGodotengine className="size-5" /> },
      { label: "Android", icon: <SiAndroid className="size-5" /> },
      { label: "Google Play", icon: <SiGoogleplay className="size-5" /> },
      { label: "Audacity", icon: <SiAudacity className="size-5" /> },
      { label: "Aseprite", icon: <MonoSvgIcon src="/external_logos/aseprite.svg" label="Aseprite" /> },
      { label: "GCP", icon: <SiGooglecloud className="size-5" /> },
    ],
    roles: ["End to end development", "Mobile Play Store release", "Hand crafted pixel art"],
    achievements: ["Realistic physics and body interactions", "Created custom, adaptive audio"],
    images: [
      { src: "/projects/ironfront-light.png", alt: "Ironfront light theme gameplay", theme: "light" },
      { src: "/projects/ironfront-dark.png", alt: "Ironfront dark theme gameplay", theme: "dark" },
    ],
    icon: <Gamepad2 className="size-4" />,
  },
  {
    title: "Grix Finance",
    href: "https://grix.finance",
    description: "Web3 Options Aggregator",
    status: "sunset",
    techHighlights: [
      { label: "React", icon: <SiReact className="size-5" /> },
      { label: "AWS", icon: <SiAmazon className="size-5" /> },
      { label: "Web3", icon: <SiEthereum className="size-5" /> },
    ],
    allTechnologies: [
      { label: "React", icon: <SiReact className="size-5" /> },
      { label: "AWS", icon: <SiAmazon className="size-5" /> },
      { label: "Lambda", icon: <SiAwslambda className="size-5" /> },
      { label: "API Gateway", icon: <SiAmazonapigateway className="size-5" /> },
      { label: "TypeScript", icon: <SiTypescript className="size-5" /> },
      { label: "Web3", icon: <SiEthereum className="size-5" /> },
      { label: "Smart contracts", icon: <SiSolidity className="size-5" /> },
    ],
    roles: ["AI trade bot design", "REST API development", "Web UI development"],
    achievements: [
      "Reduced app load times by up to 80%",
      "Reduced AWS bill by 30%",
      "Created customizable trade bots",
    ],
    images: [
      { src: "/projects/grix-light.png", alt: "Grix finance trading dashboard", theme: "light" },
      { src: "/projects/grix-dark.png", alt: "Grix finance trading dashboard", theme: "dark" },
    ],
    icon: <Boxes className="size-4" />,
  },
  {
    title: "wolfe.life",
    href: "/",
    description: "this",
    status: "in production",
    selfPreview: true,
    techHighlights: [
      { label: "Next.js", icon: <SiNextdotjs className="size-5" /> },
      { label: "TypeScript", icon: <SiTypescript className="size-5" /> },
      { label: "Cloudflare", icon: <SiCloudflare className="size-5" /> },
    ],
    allTechnologies: [],
    roles: [],
    achievements: [],
    icon: <InfinityIcon className="size-4" />,
  },
];
