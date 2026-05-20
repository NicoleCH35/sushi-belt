import {
  MAX_FOODS_PER_PLATE,
  PLATE_COLORS,
  PLATE_SHAPES,
} from "@/lib/constants/plate";
import { SUSHI_FOOD_LIST } from "@/lib/constants/sushi";
import Plate from "@/lib/models/Plate";
import { PlateColor, PlateShape, PlateSize } from "@/lib/types/plate";
import { SushiFood } from "@/lib/types/sushi";
import { randomFrom } from "@/lib/utils";

class Platter extends Plate {
  public readonly shape: PlateShape;

  constructor(
    size: PlateSize,
    color: PlateColor,
    food: SushiFood[],
    shape: PlateShape,
  ) {
    super(size, color, food);
    this.shape = shape;
  }

  static random(): Platter {
    const count = Math.floor(Math.random() * MAX_FOODS_PER_PLATE) + 1;
    const shuffledFood = [...SUSHI_FOOD_LIST].sort(() => 0.5 - Math.random());
    const selectedFood = shuffledFood.slice(0, count);

    return new Platter(
      "large",
      randomFrom(PLATE_COLORS),
      selectedFood,
      randomFrom(PLATE_SHAPES),
    );
  }
}

export default Platter;
