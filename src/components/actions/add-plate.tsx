"use client";

import { Button } from "@/components/ui/button";
import Plate from "@/lib/models/Plate";
import useSushiBeltStore from "@/store/belt-store";
import { Plus } from "lucide-react";

const AddPlate = () => {
  const { addPlate } = useSushiBeltStore();
  const handleAddPlate = () => {
    addPlate(Plate.random());
  };
  return (
    <Button variant="ghost" onClick={handleAddPlate}>
      <Plus /> Plate
    </Button>
  );
};

export default AddPlate;
