"use client";

import useSushiBeltStore from "@/store/belt-store";
import FoodVisualisation from "./food-visualisation";

const UpNext = () => {
  const waitingQueue = useSushiBeltStore(({ beltAndQueue }) => beltAndQueue[1]);

  const queueLength = Object.keys(waitingQueue).length;

  if (queueLength === 0) {
    return (
      <div className="flex flex-row items-center gap-2">
        <h1 className="font-outfit text-cream font-black">Up Next:</h1>
        <p className="text-cream text-sm">No dishes waiting in the queue.</p>
      </div>
    );
  }

  const food = waitingQueue[Object.keys(waitingQueue)[0]].getFood();

  return (
    <div className="flex flex-row items-center gap-2">
      <h1 className="font-outfit text-cream font-black">Up Next:</h1>
      <FoodVisualisation food={food} onRemoveFoodItem={() => {}} inline />
      {queueLength > 1 && (
        <p className="text-cream text-lg font-semibold">{`+ ${queueLength - 1}`}</p>
      )}
    </div>
  );
};

export default UpNext;
