import { SUSHI_CONFIG } from "@/lib/constants/sushi";
import { SushiFood } from "@/lib/types/sushi";
import Image from "next/image";

type FoodVisualisationProps = {
  food: ReadonlySet<SushiFood>;
  onRemoveFoodItem: (item: SushiFood) => void;
  inline?: boolean;
};

const FoodVisualisation = ({
  food,
  onRemoveFoodItem,
  inline = false,
}: FoodVisualisationProps) => {
  return (
    <div
      className={
        inline
          ? "flex flex-row items-center gap-2"
          : "grid grid-cols-2 justify-items-center"
      }
    >
      {Array.from(food, (item) => (
        <div
          key={item}
          className="hover:bg-cream/50 rounded-md [&:last-child:nth-child(odd)]:col-span-2"
          onClick={() => {
            onRemoveFoodItem(item);
          }}
        >
          <Image
            src={SUSHI_CONFIG[item].icon}
            alt={SUSHI_CONFIG[item].label}
            width={50}
            height={50}
          />
        </div>
      ))}
    </div>
  );
};

export default FoodVisualisation;
