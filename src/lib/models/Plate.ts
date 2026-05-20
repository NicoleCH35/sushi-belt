import { PLATE_COLORS, PLATE_SIZES } from "@/lib/constants/plate";
import { SUSHI_FOOD_LIST } from "@/lib/constants/sushi";
import { PlateColor, PlateSize } from "@/lib/types/plate";
import { SushiFood } from "@/lib/types/sushi";
import { randomFrom } from "@/lib/utils";

class Plate {
  public readonly size: PlateSize;
  public readonly color: PlateColor;
  protected food: Set<SushiFood>;

  constructor(size: PlateSize, color: PlateColor, food: SushiFood[]) {
    this.size = size;
    this.color = color;
    this.food = new Set(food);
  }

  public getFood(): ReadonlySet<SushiFood> {
    return this.food;
  }

  public removeFoodItem(item: SushiFood): boolean {
    return this.food.delete(item);
  }

  static random(): Plate {
    return new Plate(randomFrom(PLATE_SIZES), randomFrom(PLATE_COLORS), [
      randomFrom(SUSHI_FOOD_LIST),
    ]);
  }
}

export default Plate;
