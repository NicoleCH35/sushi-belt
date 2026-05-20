import { Button } from "@/components/ui/button";
import { COLOR_MAP } from "@/lib/constants/plate";
import { PlateColor } from "@/lib/types/plate";

type ColorOptionProps = {
  isActive: boolean;
  setCurrent: (value: PlateColor) => void;
  option: PlateColor;
};

const ColorOption = ({ isActive, setCurrent, option }: ColorOptionProps) => {
  return (
    <Button
      variant={isActive ? "defaultCoral" : "outline"}
      onClick={() => setCurrent(option)}
    >
      <div
        className="border-dark-navy size-4 rounded-full border"
        style={{ backgroundColor: COLOR_MAP[option] }}
      />
    </Button>
  );
};

export default ColorOption;
