import {
  Cog,
  Disc3,
  Layers,
  Flame,
  Settings,
  Link2,
  Crosshair,
  Wrench,
} from "lucide-react";

export const BUSINESS = {
  name: "OM ENGINEERING WORKS",
  shortName: "OM Engineering",
  owner: "Ramesh Saini",
  phone: "9518848861",
  phoneIntl: "+919518848861",
  email: "omengineering8861@gmail.com",
  gst: "06AQGPC6259B1Z7",
  udyam: "UDYAN-HR-180000316",
  address: "Plot No. 335, HSIIDC Rai, Sonipat, Haryana – 131029",
  mapEmbed:
    "https://www.google.com/maps?q=HSIIDC+Rai,+Sonipat,+Haryana+131029&output=embed",
};

export const OWNERS = [
  { name: "Ravendra Saharawat", phone: "8979004502", phoneIntl: "+918979004502" },
  { name: "Ramesh Saini", phone: "9518848861", phoneIntl: "+919518848861" },
];

export const SERVICES = [
  {
    icon: Disc3,
    name: "Lathe Machine Work",
    desc: "Precision turning, facing and threading on heavy-duty lathes for shafts, bushes and custom components.",
  },
  {
    icon: Layers,
    name: "Slotter Machine Work",
    desc: "Accurate keyway cutting, slotting and internal machining for gears, pulleys and machine parts.",
  },
  {
    icon: Cog,
    name: "Milling Machine Work",
    desc: "Surface milling, slot milling and contour machining with tight dimensional tolerances.",
  },
  {
    icon: Flame,
    name: "Fabrication Work",
    desc: "Custom steel fabrication, welding and structural assemblies built to your drawings.",
  },
  {
    icon: Settings,
    name: "Gear Manufacturing",
    desc: "Spur gears, helical gears and custom gear cutting for industrial machinery and gearboxes.",
  },
  {
    icon: Link2,
    name: "Chain Sprocket Manufacturing",
    desc: "Durable chain sprockets machined to standard and custom pitch specifications.",
  },
  {
    icon: Crosshair,
    name: "CNC Turning",
    desc: "High precision CNC machining for industrial components with repeatable accuracy.",
  },
  {
    icon: Wrench,
    name: "General Mechanical Engineering Works",
    desc: "Complete job-work, machine repair, reconditioning and custom mechanical solutions.",
  },
];

export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1740209475472-aa7d280f7452?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwxfHxDTkMlMjBtYWNoaW5pbmclMjBpbmR1c3RyaWFsfGVufDB8fHx8MTc4NTkyMDc2OXww&ixlib=rb-4.1.0&q=85",
  sparks: "https://images.unsplash.com/photo-1711418235334-8895331a6cf9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwzfHxDTkMlMjBtYWNoaW5pbmclMjBpbmR1c3RyaWFsfGVufDB8fHx8MTc4NTkyMDc2OXww&ixlib=rb-4.1.0&q=85",
  gears: "https://images.unsplash.com/photo-1593062037896-764e9f52029e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODF8MHwxfHNlYXJjaHwxfHxnZWFycyUyMG1hbnVmYWN0dXJpbmclMjBzdGVlbHxlbnwwfHx8fDE3ODU5MjA3Njl8MA&ixlib=rb-4.1.0&q=85",
  welding: "https://images.unsplash.com/photo-1698664683348-f9f35b809821?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHw0fHx3ZWxkaW5nJTIwZmFicmljYXRpb24lMjBzcGFya3N8ZW58MHx8fHwxNzg1OTIwNzY5fDA&ixlib=rb-4.1.0&q=85",
  steel: "https://images.unsplash.com/photo-1455165814004-1126a7199f9b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHx3ZWxkaW5nJTIwZmFicmljYXRpb24lMjBzcGFya3N8ZW58MHx8fHwxNzg1OTIwNzY5fDA&ixlib=rb-4.1.0&q=85",
};

export const PRODUCTS = [
  {
    name: "Industrial Rollers",
    image: "/products/industrial-rollers.jpeg",
    desc: "Heavy-duty steel rollers machined for conveyors, presses and material-handling lines.",
    specs: ["Mild steel / EN8 / stainless options", "Dia 25–200 mm, lengths up to 3 m", "Turned, ground & polished finish"],
  },
  {
    name: "Conveyor Rollers",
    image: "/products/conveyor-rollers.jpeg",
    desc: "Precision-balanced rollers with fitted bearing housings for smooth, long-life conveyor lines.",
    specs: ["Sealed bearing housings both ends", "Galvanized or painted finish", "Custom dia, length & shaft ends"],
  },
  {
    name: "Precision Shafts",
    image: "/products/precision-shafts.jpeg",
    desc: "Ground and turned shafts held to tight tolerances for motors, gearboxes and machinery.",
    specs: ["EN8 / EN24 / alloy steels", "h7/h8 fits with fine surface finish", "Keyways, threads & steps to drawing"],
  },
  {
    name: "Industrial Gears",
    image: "/products/industrial-gears.jpeg",
    desc: "Spur and helical gears cut to module for gearboxes, crushers and heavy machinery.",
    specs: ["Module 1–12, custom tooth counts", "Hardened & ground options", "Matched pairs and sets available"],
  },
  {
    name: "Sprockets",
    image: "/products/sprockets.jpeg",
    desc: "Chain sprockets machined to standard and custom pitch for reliable power transmission.",
    specs: ["Simplex, duplex & triplex", '½"–2" pitch, any tooth count', "Induction-hardened teeth option"],
  },
  {
    name: "Custom Machined Components",
    image: "/products/custom-machined-components.jpeg",
    desc: "One-off and batch components machined exactly to your drawing or physical sample.",
    specs: ["Turning, milling, slotting & drilling", "Reverse engineering from samples", "Single piece to full batch runs"],
  },
  {
    name: "Gear Components",
    image: "/products/gear-components.jpeg",
    desc: "Gear blanks, hubs and sub-assemblies finished and ready for installation.",
    specs: ["Bored, keyed & tapped to spec", "Balanced and QC checked", "Supplied with matching pinions"],
  },
  {
    name: "Cylindrical / Sleeved Components",
    image: "/products/cylindrical-components.jpeg",
    desc: "Bushes, sleeves and hollow cylindrical parts with accurate bores and clean finishes.",
    specs: ["Accurate honed bores", "Press-fit & running-fit tolerances", "Flanged and stepped designs"],
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Products", href: "#products" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];
