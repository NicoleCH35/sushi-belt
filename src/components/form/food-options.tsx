import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import { MAX_FOODS_PER_PLATE } from "@/lib/constants/plate";
import { SUSHI_CONFIG, SUSHI_FOOD_LIST } from "@/lib/constants/sushi";
import { SushiFood } from "@/lib/types/sushi";
import Image from "next/image";

type FoodOptionsProps = {
  current: SushiFood[];
  setCurrent: (value: SushiFood[]) => void;
};

const FoodOptions = ({ current, setCurrent }: FoodOptionsProps) => {
  const anchor = useComboboxAnchor();

  return (
    <Combobox
      multiple
      autoHighlight
      items={SUSHI_FOOD_LIST}
      value={current}
      defaultValue={[]}
      onValueChange={(values) => {
        if (values.length > MAX_FOODS_PER_PLATE) return;
        setCurrent(values as SushiFood[]);
      }}
    >
      <ComboboxChips
        ref={anchor}
        className="bg-dark-navy border-cream/15 z-100 w-full"
      >
        <ComboboxValue>
          {(values) => (
            <>
              {values.map((value: SushiFood) => (
                <ComboboxChip key={value} className={"text-cream"}>
                  <Image
                    src={SUSHI_CONFIG[value].icon}
                    alt={SUSHI_CONFIG[value].label}
                    width={25}
                    height={25}
                  />
                  {SUSHI_CONFIG[value].label}
                </ComboboxChip>
              ))}
              <ComboboxChipsInput />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item: SushiFood) => (
            <ComboboxItem key={item} value={item}>
              <Image
                src={SUSHI_CONFIG[item].icon}
                alt={SUSHI_CONFIG[item].label}
                width={20}
                height={20}
              />
              {SUSHI_CONFIG[item].label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
};

export default FoodOptions;
