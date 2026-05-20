import { SushiFood } from "@/lib/types/sushi";

export const SUSHI_FOOD_LIST = [
  "nigiri_salmon",
  "nigiri_tuna",
  "nigiri_egg",
  "uramaki_avocado",
  "uramaki_salmon",
  "maki_salmon",
  "maki_tobiko",
  "side_edamame",
  "side_prawn_tempura",
  "soup_ramen",
] as const;

export const SUSHI_CONFIG: Record<SushiFood, { icon: string; label: string }> =
  {
    nigiri_salmon: { icon: "/icons/nigiri_salmon.png", label: "Salmon Nigiri" },
    nigiri_tuna: { icon: "/icons/nigiri_tuna.png", label: "Tuna Nigiri" },
    nigiri_egg: { icon: "/icons/nigiri_egg.png", label: "Egg Nigiri" },
    uramaki_avocado: {
      icon: "/icons/uramaki_avocado.png",
      label: "Avocado Uramaki",
    },
    uramaki_salmon: {
      icon: "/icons/uramaki_salmon.png",
      label: "Salmon Uramaki",
    },
    maki_salmon: { icon: "/icons/maki_salmon.png", label: "Salmon Maki" },
    maki_tobiko: { icon: "/icons/maki_tobiko.png", label: "Tobiko Maki" },
    side_edamame: { icon: "/icons/side_edamame.png", label: "Edamame" },
    side_prawn_tempura: {
      icon: "/icons/side_prawn_tempura.png",
      label: "Prawn Tempura",
    },
    soup_ramen: {
      icon: "/icons/soup_ramen.png",
      label: "Ramen",
    },
  };
