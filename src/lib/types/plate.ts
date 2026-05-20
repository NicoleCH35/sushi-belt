import { PLATE_COLORS, PLATE_SHAPES, PLATE_SIZES } from "@/lib/constants/plate";

type PlateSize = (typeof PLATE_SIZES)[number];
type PlateColor = (typeof PLATE_COLORS)[number];
type PlateShape = (typeof PLATE_SHAPES)[number];

export type { PlateColor, PlateShape, PlateSize };
