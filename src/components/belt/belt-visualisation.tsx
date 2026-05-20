"use client";

import PlateVisualisation from "@/components/plate-visualisation";
import useSushiBeltStore from "@/store/belt-store";
import { AnimatePresence } from "framer-motion";

const SushiBeltVisualisation = () => {
  const { activeBelt } = useSushiBeltStore();

  return (
    <div className="relative size-full">
      <div className="absolute bottom-2 left-0 z-20 w-full">
        <div className="flex flex-row items-end justify-start gap-2 px-4 pb-8">
          <AnimatePresence>
            {activeBelt.map(({ id, plate }) => (
              <PlateVisualisation key={id} plateId={id} plate={plate} />
            ))}
          </AnimatePresence>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 z-10 w-full">
        <div className="h-20 w-full bg-gray-500"></div>
        <div className="h-6 w-full bg-gray-700"></div>
      </div>
    </div>
  );
};

export default SushiBeltVisualisation;
