"use client";

import PlateVisualisation from "@/components/plate-visualisation";
import useSushiBeltStore from "@/store/belt-store";
import { AnimatePresence, motion } from "framer-motion";

const SushiBeltVisualisation = () => {
  const activeBelt = useSushiBeltStore(({ beltAndQueue }) => beltAndQueue[0]);

  return (
    <div className="relative size-full">
      <AnimatePresence>
        {Object.keys(activeBelt).length === 0 && (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute top-5 z-20 flex w-full justify-center"
          >
            <p className="text-dark-navy font-outfit text-2xl font-black">
              The belt is empty... Add some plates!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute bottom-2 left-0 z-20 w-full">
        <div className="flex flex-row items-end justify-start gap-2 px-4 pb-8">
          <AnimatePresence>
            {Object.entries(activeBelt).map(([id, plate]) => (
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
