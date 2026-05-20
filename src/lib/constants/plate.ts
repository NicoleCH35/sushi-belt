export const PLATE_SIZES = ["small", "medium", "large"] as const;
export const PLATE_COLORS = ["black", "gray", "orange", "white"] as const;
export const PLATE_SHAPES = ["round", "square", "oval", "triangle"] as const;

export const MAX_FOODS_PER_PLATE = 4;

export const SIZE_MAP = {
  small: "80px",
  medium: "100px",
  large: "120px",
} as const;

export const COLOR_MAP = {
  black: "#2D3142",
  gray: "#4F5D75",
  orange: "#EF8354",
  white: "#BFC0C0",
} as const;

export const SHAPE_MAP = {
  round: "circle()",
  square: "inset(0 round 4px)",
  oval: "ellipse(35% 50% at 50% 50%)",
  triangle: "polygon(50% 0%, 0% 100%, 100% 100%)",
} as const;
