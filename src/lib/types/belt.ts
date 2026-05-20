import Plate from "@/lib/models/Plate";
import { SushiFood } from "@/lib/types/sushi";

type BeltEntry = { id: string; plate: Plate };

type SushiBeltState = {
  activeBelt: BeltEntry[];
  waitingQueue: Plate[];
  maxBeltSize: number;

  addPlate: (entry: Plate) => void;

  removePlate: (index: number) => void;
  removeOldestPlate: () => void;
  removeRandomPlate: () => void;

  removeFoodItemFromPlate: (plateId: string, food: SushiFood) => void;

  clearActiveBelt: () => void;
  clearWaitingQueue: () => void;

  getActiveBelt: () => BeltEntry[];
  getWaitingQueue: () => Plate[];
  getNumPlatesOnBelt: () => number;
  getNumUniqueFoodItemsOnBelt: () => number;
};

export type { BeltEntry, SushiBeltState };
