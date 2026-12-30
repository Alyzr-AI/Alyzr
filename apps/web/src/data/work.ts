/*
  "Our work": one wide film with a voice, then an endless row of ads. Files live in public/assets.
  The ads are concepts for example brands, so their labels must keep saying so until real client work replaces them.
*/

export const workFilm = {
  title: "Inside the Alyzr studio",
  kind: "Claymation film with sound, made for Alyzr",
  src: "/assets/work/our-film.mp4",
  poster: "/assets/work/our-film.webp",
};

/** Width and height are the picture's own. With `video`, the picture is its first frame. */
export type WorkAd = { id: string; title: string; kind: string; src: string; width: number; height: number; alt: string; video?: string };

const concept = "Concept ad, example brand";

export const workAds: WorkAd[] = [
  { id: "popcrunch", title: "PopCrunch", kind: concept, src: "/assets/ads/popcrunch.webp", width: 756, height: 1344, alt: "A red claw machine full of popcorn buckets. The words say: Grab your share of the crunch." },
  { id: "atlas", title: "Atlas", kind: concept, src: "/assets/ads/atlas.webp", width: 864, height: 1152, alt: "A lost poster on a street pole for a chocolate protein bar. The words say: Lost: my mid-day slump." },
  { id: "aurelia", title: "Aurelia Botanicals", kind: concept, src: "/assets/ads/aurelia.webp", width: 756, height: 1344, alt: "A serum bottle inside an open briefcase. The words say: Your daily ritual for instant radiance." },
  { id: "os", title: "How an operating system works", kind: "Explainer video", src: "/assets/reels/how-os-works.jpg", width: 720, height: 1280, alt: "An explainer video with a cartoon presenter and a laptop.", video: "/assets/reels/how-os-works.mp4" },
  { id: "pasture", title: "From pasture to plate", kind: concept, src: "/assets/ads/pasture.webp", width: 895, height: 1120, alt: "A roast chicken on a wooden table in front of a green farm. The words say: From pasture to plate." },
  { id: "solene", title: "Solène", kind: concept, src: "/assets/ads/solene.webp", width: 895, height: 1120, alt: "A skincare bottle on a stone in shallow water. The words say: Pure radiance, bottled." },
];
