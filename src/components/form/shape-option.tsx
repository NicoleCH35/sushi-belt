import { Button } from "@/components/ui/button";
import { PlateShape } from "@/lib/types/plate";
import React from "react";

type ShapeOptionProps = {
  current: PlateShape | undefined;
  setCurrent: (value: PlateShape) => void;
  label: React.ReactNode;
  option: PlateShape;
};

const ShapeOption = ({
  current,
  setCurrent,
  label,
  option,
}: ShapeOptionProps) => {
  return (
    <Button
      variant={current === option ? "defaultCoral" : "outline"}
      onClick={() => setCurrent(option)}
    >
      {label}
    </Button>
  );
};

export default ShapeOption;
