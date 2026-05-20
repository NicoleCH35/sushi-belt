"use client";

import useSushiBeltStore from "@/store/belt-store";
import { RefreshCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const PlateCounts = () => {
  const [countPlates, setCountPlates] = useState(0);
  const [uniqueFoods, setUniqueFoods] = useState(0);

  const { getNumPlatesOnBelt, getNumUniqueFoodItemsOnBelt } =
    useSushiBeltStore();

  const handlePlateCounts = () => {
    setCountPlates(getNumPlatesOnBelt());
    setUniqueFoods(getNumUniqueFoodItemsOnBelt());
  };

  return (
    <div className="text-cream flex w-full flex-col items-center justify-center gap-2 p-4">
      <h1 className="font-outfit text-2xl font-black">Currently on the belt</h1>
      <div className="bg-dark-navy flex w-full flex-col gap-4 rounded-md p-4">
        <div className="flex flex-row items-center justify-center gap-4">
          <div className="flex flex-col items-center gap-1 px-2">
            <div className="text-4xl font-black">{countPlates}</div>
            <div className="font-outfit text-md">Total Plates</div>
          </div>
          <div className="flex flex-col items-center gap-1 px-2">
            <div className="text-4xl font-black">{uniqueFoods}</div>
            <div className="font-outfit text-md">Unique Foods</div>
          </div>
        </div>
        <Button
          variant="default"
          className="w-full"
          onClick={handlePlateCounts}
        >
          <RefreshCcw className="stroke-cream" /> Refresh
        </Button>
      </div>
    </div>
  );
};

export default PlateCounts;
