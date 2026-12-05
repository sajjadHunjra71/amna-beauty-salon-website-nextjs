/** Homepage chapters: the single source for the header menu, the chapter rail and the colour journey. */
export const chapters = [
  { id: "kit", label: "The kit", bg: "#14040f" },
  { id: "makeup", label: "Makeup", bg: "#24071a" },
  { id: "skin", label: "Skin & hair", bg: "#f4eee6" },
  { id: "nails", label: "Nails", bg: "#ecd6cc" },
  { id: "bridal", label: "Bridal", bg: "#3b0a1f" },
  { id: "lookbook", label: "Lookbook", bg: "#14040f" },
  { id: "book", label: "Book", bg: "#f4eee6" },
] as const;

export type ChapterId = (typeof chapters)[number]["id"];

type Listener = (id: ChapterId) => void;
let current: ChapterId = "kit";
const listeners = new Set<Listener>();

export const chapterStore = {
  get: () => current,
  set(id: ChapterId) {
    if (id === current) return;
    current = id;
    listeners.forEach((l) => l(id));
  },
  subscribe(l: Listener) {
    listeners.add(l);
    return () => void listeners.delete(l);
  },
};
