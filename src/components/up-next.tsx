"use client";

import useSushiBeltStore from "@/store/belt-store";
import FoodVisualisation from "./food-visualisation";

const UpNext = () => {
  const { waitingQueue } = useSushiBeltStore();

  if (waitingQueue.length === 0) {
    return (
      <div className="flex flex-row items-center gap-2">
        <h1 className="font-outfit text-cream text-1xl font-black">Up Next:</h1>
        <p className="text-cream text-sm">No dishes waiting in the queue.</p>
      </div>
    );
  }

  const food = waitingQueue[0].getFood();

  return (
    <div className="flex flex-row items-center gap-2">
      <h1 className="font-outfit text-cream text-1xl font-black">Up Next:</h1>
      <FoodVisualisation food={food} onRemoveFoodItem={() => {}} inline />
      {waitingQueue.length > 1 && (
        <p className="text-cream text-lg font-semibold">{`+ ${waitingQueue.length - 1}`}</p>
      )}
    </div>
  );
};

export default UpNext;
