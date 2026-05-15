import { PlateColor, PlateSize } from "@/lib/types/plate";
import { SushiFood } from "../types/sushi";

class Plate {
  size: PlateSize;
  color: PlateColor;
  food: Set<SushiFood>;

  constructor(size: PlateSize, color: PlateColor, food: SushiFood) {
    this.size = size;
    this.color = color;
    this.food = new Set([food]);
  }
}

export default Plate;
