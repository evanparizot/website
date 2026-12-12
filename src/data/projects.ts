// Projects shown on /projects. Images live in public/images/projects/.
// Carried over from the old site; add new ones at the top.

export type Project = {
  title: string;
  description: string;
  image?: string;
  tags: string[];
  links: { name: string; url: string }[];
};

export const projects: Project[] = [
  {
    title: "Homelab",
    description:
      "A four-node Turing Pi k3s cluster run with GitOps: ArgoCD, Longhorn, cert-manager, " +
      "Prometheus and Grafana. It's also what serves this site.",
    tags: ["software", "infrastructure"],
    links: [{ name: "GitHub", url: "https://github.com/evanparizot/homelab" }],
  },
  {
    title: "Wordclock",
    description: "A clock that tells the time in words. Prototype in progress.",
    image: "/images/projects/wordclock.png",
    tags: ["electronics", "software"],
    links: [{ name: "GitHub", url: "https://github.com/evanparizot/wordclock" }],
  },
  {
    title: "Catan",
    description: "A custom laser-cut Settlers of Catan board.",
    image: "/images/projects/catan.jpg",
    tags: ["laser cutting", "software"],
    links: [
      { name: "GitHub", url: "https://github.com/evanparizot/catan" },
      { name: "Photos", url: "https://imgur.com/a/GNPO1" },
    ],
  },
  {
    title: "Topographic Map",
    description: "A laser-cut topographic map of Austin, Texas, built from public GIS data.",
    image: "/images/projects/austinmap.jpg",
    tags: ["laser cutting"],
    links: [{ name: "Photos", url: "https://imgur.com/a/pkqeI0n" }],
  },
  {
    title: "Custom PC",
    description: "A hardline water-cooled computer.",
    image: "/images/projects/computer.jpg",
    tags: ["hardware"],
    links: [{ name: "Photos", url: "https://imgur.com/a/PeQ0E" }],
  },
  {
    title: "JBL Speakers",
    description: "Restored vintage JBL L26 Century speakers.",
    image: "/images/projects/speakers.jpg",
    tags: ["restoration"],
    links: [{ name: "Photos", url: "https://imgur.com/a/pdVpFP3" }],
  },
  {
    title: "Cutting Board",
    description: "A 3D end-grain cutting board in cherry, walnut and maple.",
    image: "/images/projects/cuttingboard.jpg",
    tags: ["woodworking"],
    links: [{ name: "Photos", url: "https://imgur.com/a/9ZtARZi" }],
  },
  {
    title: "Toolboxes",
    description: "Japanese-style toolboxes in walnut, maple and cherry.",
    image: "/images/projects/toolboxes.jpg",
    tags: ["woodworking"],
    links: [{ name: "Photos", url: "https://imgur.com/a/yiolIla" }],
  },
  {
    title: "Piano Coat Rack",
    description: "A 'piano' coat rack in solid maple.",
    image: "/images/projects/pianocoat.jpg",
    tags: ["woodworking"],
    links: [{ name: "Photos", url: "https://imgur.com/gallery/gaKtPGn" }],
  },
  {
    title: "Plant Stands",
    description: "Simple cherry plant stands with mortise and tenon joints.",
    image: "/images/projects/plantstands.jpg",
    tags: ["woodworking"],
    links: [{ name: "Photos", url: "https://imgur.com/a/DSSKPzK" }],
  },
  {
    title: "Picture Frames",
    description: "Custom frames for artwork by Tim Doyle.",
    image: "/images/projects/frames.jpg",
    tags: ["woodworking"],
    links: [{ name: "Photos", url: "https://imgur.com/a/RiOC68B" }],
  },
];
