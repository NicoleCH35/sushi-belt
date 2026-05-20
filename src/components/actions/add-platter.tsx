"use client";

import { Button } from "@/components/ui/button";
import Platter from "@/lib/models/Platter";
import useSushiBeltStore from "@/store/belt-store";
import { Plus } from "lucide-react";

const AddPlatter = () => {
  const { addPlate } = useSushiBeltStore();
  const handleAddPlatter = () => {
    addPlate(Platter.random());
  };
  return (
    <Button variant="ghost" onClick={handleAddPlatter}>
      <Plus /> Platter
    </Button>
  );
};

export default AddPlatter;
