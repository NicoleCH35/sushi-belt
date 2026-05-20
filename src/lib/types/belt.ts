import Plate from "@/lib/models/Plate";
import { SushiFood } from "@/lib/types/sushi";

type BeltEntry = Record<string, Plate>;

type SushiBeltState = {
  beltAndQueue: [BeltEntry, BeltEntry];
  maxBeltSize: number;
  isPreparing: boolean;
  prepDuration: number;

  addPlate: (entry: Plate) => void;
  prepareAndAddPlate: (plate: Plate) => Promise<void>;

  removePlate: (plateId: string) => void;
  removeOldestPlate: () => void;
  removeRandomPlate: () => void;

  removeFoodItemFromPlate: (plateId: string, food: SushiFood) => void;

  clearActiveBelt: () => void;
  clearWaitingQueue: () => void;

  getActiveBelt: () => BeltEntry;
  getWaitingQueue: () => BeltEntry;
  getNumPlatesOnBelt: () => number;
  getNumUniqueFoodItemsOnBelt: () => number;
};

export type { BeltEntry, SushiBeltState };
