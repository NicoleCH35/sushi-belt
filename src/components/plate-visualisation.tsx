"use client";

import { COLOR_MAP, SHAPE_MAP, SIZE_MAP } from "@/lib/constants/plate";
import Plate from "@/lib/models/Plate";
import Platter from "@/lib/models/Platter";
import useSushiBeltStore from "@/store/belt-store";
import { motion } from "framer-motion";
import FoodVisualisation from "./food-visualisation";

type PlateVisualisationProps = {
  plateId: string;
  plate: Plate;
};

const PlateVisualisation = ({ plateId, plate }: PlateVisualisationProps) => {
  const { removeFoodItemFromPlate } = useSushiBeltStore();

  const { size, color } = plate;
  const shape = plate instanceof Platter ? plate.shape : "round";

  const width = SIZE_MAP[size];
  const height = SIZE_MAP[size];
  const backgroundColor = COLOR_MAP[color];
  const clipPath = SHAPE_MAP[shape];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, x: 200 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
      className="flex items-center justify-center"
    >
      <div className="relative" style={{ width, height }}>
        <div
          className="absolute inset-0"
          style={{ backgroundColor, clipPath }}
        />
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          <FoodVisualisation
            food={plate.getFood()}
            onRemoveFoodItem={(item) => removeFoodItemFromPlate(plateId, item)}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default PlateVisualisation;
