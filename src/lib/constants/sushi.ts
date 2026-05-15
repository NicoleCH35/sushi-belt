import { SushiFood } from "@/lib/types/sushi";

export const SUSHI_CONFIG: Record<SushiFood, { icon: string; label: string }> =
  {
    nigiri_salmon: { icon: "🍣", label: "Salmon Nigiri" },
    nigiri_tuna: { icon: "🍣", label: "Tuna Nigiri" },
    nigiri_egg: { icon: "🍣", label: "Egg Nigiri" },
    uramaki_avocado: { icon: "🍣", label: "Avocado Uramaki" },
    uramaki_salmon: { icon: "🍣", label: "Salmon Uramaki" },
    maki_salmon: { icon: "🍣", label: "Salmon Maki" },
    maki_tobiko: { icon: "🍣", label: "Tobiko Maki" },
    side_edamame: { icon: "🍣", label: "Edamame" },
    side_prawn_tempura: { icon: "🍤", label: "Prawn Tempura" },
    soup_ramen: { icon: "🍜", label: "Ramen" },
  };
