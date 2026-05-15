import Plate from "@/lib/models/Plate";
import { PlateColor, PlateShape, PlateSize } from "@/lib/types/plate";
import { SushiFood } from "@/lib/types/sushi";

class Platter extends Plate {
  shape: PlateShape;

  constructor(
    size: PlateSize,
    color: PlateColor,
    shape: PlateShape,
    food: SushiFood,
  ) {
    super(size, color, food);
    this.shape = shape;
  }
}

export default Platter;
