import { Button } from "@/components/ui/button";
import { PlateSize } from "@/lib/types/plate";
import React from "react";

type SizeOptionProps = {
  current: PlateSize;
  setCurrent: (value: PlateSize) => void;
  label: React.ReactNode;
  option: PlateSize;
};

const SizeOption = ({
  current,
  setCurrent,
  label,
  option,
}: SizeOptionProps) => {
  return (
    <Button
      variant={current === option ? "defaultCoral" : "outline"}
      onClick={() => setCurrent(option)}
    >
      {label}
    </Button>
  );
};

export default SizeOption;
