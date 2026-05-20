"use client";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import Plate from "@/lib/models/Plate";
import Platter from "@/lib/models/Platter";
import { PlateColor, PlateShape, PlateSize } from "@/lib/types/plate";
import { SushiFood } from "@/lib/types/sushi";
import useSushiBeltStore from "@/store/belt-store";
import { Circle, Ellipse, Square, Triangle } from "lucide-react";
import { useState } from "react";
import ColorOption from "./color-option";
import FoodOptions from "./food-options";
import ShapeOption from "./shape-option";
import SizeOption from "./size-option";

const CreatePlateForm = () => {
  const [size, setSize] = useState<PlateSize>("small");
  const [color, setColor] = useState<PlateColor>("black");
  const [shape, setShape] = useState<PlateShape | undefined>(undefined);
  const [foodItems, setFoodItems] = useState<SushiFood[]>([]);

  const { addPlate } = useSushiBeltStore();

  const handleCreatePlate = () => {
    if (foodItems.length === 0) return;
    addPlate(
      shape
        ? new Platter(size, color, foodItems, shape)
        : new Plate(size, color, foodItems),
    );
    setSize("small");
    setColor("black");
    setShape(undefined);
    setFoodItems([]);
  };

  return (
    <div className="bg-light-navy flex size-full flex-col gap-4 rounded-md p-2">
      <div className="flex flex-row justify-between gap-4">
        <div className="flex flex-row items-center gap-2">
          <p className="text-coral text-sm font-normal">Size</p>
          <ButtonGroup>
            <SizeOption
              current={size}
              setCurrent={setSize}
              option="small"
              label="S"
            />
            <SizeOption
              current={size}
              setCurrent={setSize}
              option="medium"
              label="M"
            />
            <SizeOption
              current={size}
              setCurrent={setSize}
              option="large"
              label="L"
            />
          </ButtonGroup>
        </div>

        <div className="flex flex-row items-center gap-2">
          <p className="text-coral text-sm font-normal">Colour</p>
          <ButtonGroup>
            <ColorOption
              isActive={color === "black"}
              setCurrent={setColor}
              option="black"
            />
            <ColorOption
              isActive={color === "gray"}
              setCurrent={setColor}
              option="gray"
            />
            <ColorOption
              isActive={color === "orange"}
              setCurrent={setColor}
              option="orange"
            />
            <ColorOption
              isActive={color === "white"}
              setCurrent={setColor}
              option="white"
            />
          </ButtonGroup>
        </div>

        <div className="flex flex-row items-center gap-2">
          <p className="text-coral text-sm font-normal">Shape</p>
          <ButtonGroup>
            <ShapeOption
              current={shape ? shape : "round"}
              setCurrent={setShape}
              option="round"
              label={<Circle />}
            />
            <ShapeOption
              current={shape}
              setCurrent={setShape}
              option="square"
              label={<Square />}
            />
            <ShapeOption
              current={shape}
              setCurrent={setShape}
              option="oval"
              label={<Ellipse />}
            />
            <ShapeOption
              current={shape}
              setCurrent={setShape}
              option="triangle"
              label={<Triangle />}
            />
          </ButtonGroup>
        </div>
      </div>

      <div className="flex flex-row items-center gap-2">
        <p className="text-coral text-sm font-normal">Food</p>
        <FoodOptions current={foodItems} setCurrent={setFoodItems} />
      </div>

      <Button
        variant="default"
        className="w-full"
        onClick={handleCreatePlate}
        disabled={foodItems.length === 0}
      >
        Create Plate
      </Button>
    </div>
  );
};

export default CreatePlateForm;
