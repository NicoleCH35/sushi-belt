import { MAX_BELT_SIZE } from "@/lib/constants/belt";
import { BeltEntry, SushiBeltState } from "@/lib/types/belt";
import { delay } from "@/lib/utils";
import { create } from "zustand";

function dequeueIntoBelt(
  belt: BeltEntry,
  queue: BeltEntry,
): [BeltEntry, BeltEntry] {
  const newQueue = { ...queue };
  const nextKey = Object.keys(newQueue)[0];
  const next = nextKey ? newQueue[nextKey] : undefined;
  if (nextKey) {
    delete newQueue[nextKey];
  }
  return [next ? { ...belt, [crypto.randomUUID()]: next } : belt, newQueue];
}

const useSushiBeltStore = create<SushiBeltState>((set, get) => ({
  beltAndQueue: [{}, {}],
  maxBeltSize: MAX_BELT_SIZE,
  isPreparing: false,
  prepDuration: 0,

  addPlate: (entry) =>
    set((state) => {
      const { beltAndQueue, maxBeltSize } = state;
      const [activeBelt, waitingQueue] = beltAndQueue;

      if (Object.keys(activeBelt).length >= maxBeltSize) {
        return {
          beltAndQueue: [
            activeBelt,
            { ...waitingQueue, [crypto.randomUUID()]: entry },
          ],
        };
      }
      return {
        beltAndQueue: [
          { ...activeBelt, [crypto.randomUUID()]: entry },
          waitingQueue,
        ],
      };
    }),

  prepareAndAddPlate: async (plate) => {
    const prepTimeMs = Math.random() * 2000 + 1000;
    set({ isPreparing: true, prepDuration: prepTimeMs });
    await delay(prepTimeMs);
    get().addPlate(plate);
    set({ isPreparing: false });
  },

  removePlate: (plateId) =>
    set((state) => {
      const [activeBelt, waitingQueue] = state.beltAndQueue;

      if (!(plateId in activeBelt)) return {};

      const newActiveBelt = { ...activeBelt };
      delete newActiveBelt[plateId];

      return { beltAndQueue: dequeueIntoBelt(newActiveBelt, waitingQueue) };
    }),

  removeOldestPlate: () =>
    set((state) => {
      const [activeBelt, waitingQueue] = state.beltAndQueue;

      if (Object.keys(activeBelt).length === 0) return {};

      const newActiveBelt = { ...activeBelt };
      const oldestKey = Object.keys(newActiveBelt)[0];
      if (oldestKey) {
        delete newActiveBelt[oldestKey];
      }

      return { beltAndQueue: dequeueIntoBelt(newActiveBelt, waitingQueue) };
    }),

  removeRandomPlate: () => {
    set((state) => {
      const [activeBelt, waitingQueue] = state.beltAndQueue;

      if (Object.keys(activeBelt).length === 0) return {};

      const newActiveBelt = { ...activeBelt };
      const keys = Object.keys(newActiveBelt);
      const randomIndex = Math.floor(Math.random() * keys.length);
      const randomKey = keys[randomIndex];
      if (randomKey) {
        delete newActiveBelt[randomKey];
      }

      return { beltAndQueue: dequeueIntoBelt(newActiveBelt, waitingQueue) };
    });
  },

  removeFoodItemFromPlate: (plateId, food) => {
    set((state) => {
      const [activeBelt, waitingQueue] = state.beltAndQueue;
      if (!(plateId in activeBelt)) return {};

      const plate = activeBelt[plateId];
      plate.removeFoodItem(food);

      if (plate.getFood().size === 0) {
        const newActiveBelt = { ...activeBelt };
        delete newActiveBelt[plateId];
        return { beltAndQueue: dequeueIntoBelt(newActiveBelt, waitingQueue) };
      }

      return { beltAndQueue: [{ ...activeBelt }, waitingQueue] };
    });
  },

  clearActiveBelt: () =>
    set((state) => {
      const [, waitingQueue] = state.beltAndQueue;
      return { beltAndQueue: [{}, waitingQueue] };
    }),
  clearWaitingQueue: () =>
    set((state) => {
      const [activeBelt] = state.beltAndQueue;
      return { beltAndQueue: [activeBelt, {}] };
    }),

  getActiveBelt: () => get().beltAndQueue[0],
  getWaitingQueue: () => get().beltAndQueue[1],

  getNumPlatesOnBelt: () => {
    const activeBelt = get().beltAndQueue[0];
    return Object.keys(activeBelt).length;
  },

  getNumUniqueFoodItemsOnBelt: () => {
    const activeBelt = get().beltAndQueue[0];
    const foodItems = new Set<string>();

    Object.values(activeBelt).forEach((plate) => {
      plate.getFood().forEach((food) => foodItems.add(food));
    });

    return foodItems.size;
  },
}));

export default useSushiBeltStore;
