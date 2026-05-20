"use client";

import { Button } from "@/components/ui/button";
import { useRandomTimer } from "@/lib/hooks/useRandomTimer";
import { useTimer } from "@/lib/hooks/useTimer";
import Plate from "@/lib/models/Plate";
import useSushiBeltStore from "@/store/belt-store";
import { Timer, TimerOff } from "lucide-react";

const ToggleTimers = () => {
  const { addPlate, removeOldestPlate, removeRandomPlate } =
    useSushiBeltStore();

  const handleAddPlate = () => {
    addPlate(Plate.random());
  };

  const { isRunning: removeOldestRunning, toggle: toggleRemoveOldest } =
    useTimer(removeOldestPlate, 10_000);
  const { isRunning: addPlateRunning, toggle: toggleAddPlate } = useTimer(
    handleAddPlate,
    4_000,
  );
  const { isRunning: removeRandomRunning, toggle: toggleRemoveRandom } =
    useRandomTimer(removeRandomPlate, 10_000, 20_000);

  return (
    <div className="flex w-full flex-row gap-4">
      <Button variant="ghost" onClick={toggleAddPlate}>
        {addPlateRunning ? <Timer /> : <TimerOff />} Add Plate
      </Button>
      <Button variant="ghost" onClick={toggleRemoveOldest}>
        {removeOldestRunning ? <Timer /> : <TimerOff />} Remove Oldest
      </Button>
      <Button variant="ghost" onClick={toggleRemoveRandom}>
        {removeRandomRunning ? <Timer /> : <TimerOff />} Remove Random
      </Button>
    </div>
  );
};

export default ToggleTimers;
