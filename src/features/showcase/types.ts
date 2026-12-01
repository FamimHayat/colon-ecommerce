export type ShowcaseCategory = "Outerwear" | "Tailoring" | "Modular";

export interface ShowcaseItem {
  id: string;
  code: string;
  title: string;
  category: ShowcaseCategory;
  season: string;
  material: string;
  summary: string;
  details: string;
  priceLabel: string;
}
