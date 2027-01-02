import { site } from "./site";

/** Everything the Showroom page says. Edit here, not in the components. */
export const showroom = {
  meta: {
    title: `The Showroom | Interactive website pieces by ${site.studio}`,
    description: `Working website pieces you can touch: an inspection lamp, a house that lifts apart, a lamp that dims the page. Each one designed and coded by ${site.studio}.`,
  },
  hero: {
    kicker: "The Showroom",
    title: ["Go on.", "Touch it."],
    lead: (n: string) => `${n} pieces I designed and coded for real screens. Move the lamp, lift the roof, ring the bell. Then tell me which one belongs on your site.`,
    cta: "Get a fixed quote",
    more: "Keep looking",
    polish: "Polish the whole car",
    reset: "Bring the scratches back",
    paints: [
      { name: "Deep green", rgb: [0.004, 0.06, 0.05], css: "#0b5a4b" },
      { name: "Black", rgb: [0.0035, 0.0038, 0.0045], css: "#101214" },
      { name: "Wine red", rgb: [0.1, 0.003, 0.01], css: "#7a0f20" },
      { name: "Night blue", rgb: [0.006, 0.028, 0.12], css: "#183a80" },
      { name: "Bone white", rgb: [0.62, 0.6, 0.55], css: "#dcd8cc" },
    ],
  },
  trades: { title: "Made for one trade", lead: "Each of these sells one kind of business. Yours would be drawn for you." },
  switches: { title: "Switches worth flipping", lead: "A slider is a slider, until someone wants to slide it twice." },
  counter: { title: "Things on the counter", lead: "Small objects that do one thing, and do it well." },
  end: {
    title: "Found your favorite?",
    lead: "Press the wax. It sets your pick into the quote form, and you get one fixed price in writing.",
    pick: "The piece I want",
    none: "Not sure yet, help me choose",
    stamp: "Stamp it",
    note: (piece: string) => `I liked ${piece} in the Showroom. I want something like it for my business. `,
  },
  roofLayers: ["Roof covering", "Underlay", "Deck and framing", "Air ducts", "Rooms", "Pipes", "Pool and pad"],
  shades: ["Deep amber, near A4", "Warm honey, near A3.5", "Warm ivory, near A3", "Natural ivory, near A2", "Light natural, near A1", "Soft white, near B1", "Bright white, near BL1"],
  shadeColors: ["#d9bd90", "#dfc79f", "#e5d2b2", "#ecdfc6", "#f2e9d8", "#f8f2e7", "#fefcf8"],
  lights: [["morning", "Morning"], ["clinic", "Clinic"], ["evening", "Evening"]],
  sound: ["Sound off", "Sound on"],
  demo: "The car shop, roofer, dental studio and remodeler behind these pieces are demo brands. The smile is a study in porcelain, not a patient result.",
};

export const pieces = {
  lamp: { name: "The Inspection Lamp", note: "Move the light, find the scratches, polish them out.", fit: "For detailers and body shops" },
  roof: { name: "The Lift-off Roof", note: "Slide to lift the house apart. Tap a layer to single it out.", fit: "For roofers and home services" },
  shade: { name: "The Shade Guide", note: "Pick a white, then see it in a different light.", fit: "For dentists and med spas" },
  remodel: { name: "The Remodel", note: "Drag the old kitchen out of the way.", fit: "For remodelers and cabinet makers" },
  ghost: { name: "The Linen Ghost", note: "Slide it. The whole room follows.", fit: "Any setting from low to high" },
  mushroom: { name: "The Mushroom Switch", note: "Tap it. It wobbles, then glows.", fit: "On and off" },
  cloud: { name: "The Rain Cloud", note: "Slide the cloud. It rains, and a garden grows.", fit: "Savings, growth and progress" },
  golf: { name: "The Short Putt", note: "Tap to putt, or drag the ball to the cup.", fit: "Clubs, bookings and goals" },
  stars: { name: "The Crystal Rating", note: "Tap a star to set the score.", fit: "Reviews and feedback" },
  player: { name: "Now Playing", note: "Press play. The artwork moves with the music.", fit: "Music, podcasts and venues" },
  bell: { name: "The Desk Bell", note: "Ring it.", fit: "Hotels and front desks" },
  opal: { name: "The Opal Lamp", note: "Switch it on.", fit: "Furniture and lighting" },
  cloche: { name: "The Silver Cloche", note: "Lift the lid.", fit: "Restaurants and bakeries" },
  stool: { name: "The Oak Stool", note: "Drag to spin it.", fit: "Makers and woodshops" },
  seal: { name: "The Wax Seal", note: "Press the wax.", fit: "Sign, send and agree" },
} as const;

export type PieceId = keyof typeof pieces;

const WORDS: Record<number, string> = { 14: "Fourteen", 15: "Fifteen", 16: "Sixteen", 17: "Seventeen" };
export const pieceCount = WORDS[Object.keys(pieces).length] ?? String(Object.keys(pieces).length);
