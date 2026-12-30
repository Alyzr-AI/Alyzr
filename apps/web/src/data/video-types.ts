/*
  Every kind of video, in the order they pass by. Files live in public/assets/types: a silent .mp4 and its picture, a .webp.
  Only use films that are ours or that we may show. Films for example brands keep their tag until real client work replaces them.
*/

/** Width and height are the picture's own. A type without a film yet has `say`: a few words on a coloured card. */
export type VideoType = { id: string; title: string; text: string; width: number; height: number; src?: string; video?: string; alt?: string; say?: string[]; tag?: string };

const film = (name: string) => ({ src: `/assets/types/${name}.webp`, video: `/assets/types/${name}.mp4` });
const concept = "Concept";

export const videoTypes: VideoType[] = [
  { id: "launch", title: "Launch videos", text: "Show the world what you built, on day one.", width: 540, height: 720, ...film("launch"), alt: "A small clay robot climbing out of a glowing laptop, with cogs flying around it.", tag: concept },
  { id: "brand", title: "Brand ads", text: "One picture people remember you by.", width: 861, height: 1184, src: "/assets/types/arcane.webp", alt: "A black and white fashion poster: a hand in a shiny black glove, and the name Arcane down the side.", tag: concept },
  { id: "showcase", title: "Product showcases", text: "Your product, from its best side.", width: 720, height: 720, ...film("showcase"), alt: "A rose gold watch with a blue dial on dark marble.", tag: concept },
  { id: "ugc", title: "UGC videos", text: "Ads that feel like a friend made them.", width: 9, height: 16, say: ["Okay,", "you have", "to try", "this."] },
  { id: "claymation", title: "Claymation", text: "Shaped by hand, moved one frame at a time.", width: 720, height: 720, ...film("claymation"), alt: "Two clay people talking over coffee in a kitchen.", tag: concept },
  { id: "reels", title: "Reels", text: "Short, vertical and made for the feed.", width: 478, height: 850, ...film("san-francisco"), alt: "A steep street in San Francisco in the evening sun, with the name of the city over it." },
  { id: "motion", title: "Motion graphics", text: "Shapes, words and numbers that move.", width: 576, height: 720, ...film("motion"), alt: "A diagram of a software product that turns into its logo.", tag: concept },
  { id: "explainer", title: "Explainers", text: "Make a hard idea easy to get.", width: 720, height: 1280, src: "/assets/reels/how-os-works.jpg", video: "/assets/reels/how-os-works.mp4", alt: "A cartoon presenter explaining how an operating system works." },
  { id: "mascot", title: "Mascot world", text: "A character of your own, and a world to put it in.", width: 576, height: 720, ...film("mascot"), alt: "A purple clay mascot dancing at the edge of a small clay town." },
  { id: "funding", title: "Funding announcements", text: "Share the news in a way people stop to watch.", width: 540, height: 960, ...film("funding"), alt: "Large words over parts of an app: Postly raises $4.2M seed.", tag: concept },
  { id: "product", title: "Product showcases", text: "Walk people through your app.", width: 720, height: 720, ...film("product"), alt: "Screens of a software dashboard sliding past.", tag: concept },
  { id: "clips", title: "Clips", text: "The best moments, cut from your longer videos.", width: 576, height: 720, ...film("clips"), alt: "A small clay robot fixing a row of computers.", tag: concept },
];
