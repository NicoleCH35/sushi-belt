import { MAX_BELT_SIZE } from "@/lib/constants/belt";
import Plate from "@/lib/models/Plate";
import { BeltEntry, SushiBeltState } from "@/lib/types/belt";
import { create } from "zustand";

function dequeueIntoBelt(
  belt: BeltEntry[],
  queue: Plate[],
): { activeBelt: BeltEntry[]; waitingQueue: Plate[] } {
  const newQueue = [...queue];
  const next = newQueue.shift();
  return {
    activeBelt: next
      ? [...belt, { id: crypto.randomUUID(), plate: next }]
      : belt,
    waitingQueue: newQueue,
  };
}

const useSushiBeltStore = create<SushiBeltState>((set, get) => ({
  activeBelt: [],
  waitingQueue: [],
  maxBeltSize: MAX_BELT_SIZE,

  addPlate: (entry) =>
    set((state) => {
      const { activeBelt, waitingQueue, maxBeltSize } = state;

      if (activeBelt.length >= maxBeltSize) {
        return { waitingQueue: [...waitingQueue, entry] };
      }
      return {
        activeBelt: [...activeBelt, { id: crypto.randomUUID(), plate: entry }],
      };
    }),

  removePlate: (index) =>
    set((state) => {
      const { activeBelt, waitingQueue } = state;

      if (index < 0 || index >= activeBelt.length) return {};

      const newActiveBelt = [...activeBelt];
      newActiveBelt.splice(index, 1);

      return dequeueIntoBelt(newActiveBelt, waitingQueue);
    }),

  removeOldestPlate: () =>
    set((state) => {
      const { activeBelt, waitingQueue } = state;

      if (activeBelt.length === 0) return {};

      const newActiveBelt = [...activeBelt];
      newActiveBelt.shift();

      return dequeueIntoBelt(newActiveBelt, waitingQueue);
    }),

  removeRandomPlate: () => {
    set((state) => {
      const { activeBelt, waitingQueue } = state;

      if (activeBelt.length === 0) return {};

      const newActiveBelt = [...activeBelt];
      const randomIndex = Math.floor(Math.random() * newActiveBelt.length);
      newActiveBelt.splice(randomIndex, 1);

      return dequeueIntoBelt(newActiveBelt, waitingQueue);
    });
  },

  removeFoodItemFromPlate: (plateId, food) => {
    set((state) => {
      const entryIndex = state.activeBelt.findIndex(
        (entry) => entry.id === plateId,
      );

      if (entryIndex === -1) return {};

      const plate = state.activeBelt[entryIndex].plate;
      plate.removeFoodItem(food);

      if (plate.getFood().size === 0) {
        const newActiveBelt = [...state.activeBelt];
        newActiveBelt.splice(entryIndex, 1);
        return dequeueIntoBelt(newActiveBelt, state.waitingQueue);
      }

      return { activeBelt: [...state.activeBelt] };
    });
  },

  clearActiveBelt: () => set({ activeBelt: [] }),
  clearWaitingQueue: () => set({ waitingQueue: [] }),

  getActiveBelt: () => get().activeBelt,
  getWaitingQueue: () => get().waitingQueue,

  getNumPlatesOnBelt: () => {
    const { activeBelt } = get();
    return activeBelt.length;
  },

  getNumUniqueFoodItemsOnBelt: () => {
    const { activeBelt } = get();
    const foodItems = new Set<string>();

    activeBelt.forEach(({ plate }) => {
      plate.getFood().forEach((food) => foodItems.add(food));
    });

    return foodItems.size;
  },
}));

export default useSushiBeltStore;
