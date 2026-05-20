"use client";

import { Button } from "@/components/ui/button";
import useSushiBeltStore from "@/store/belt-store";
import { Trash2 } from "lucide-react";

const ClearQueue = () => {
  const { clearWaitingQueue } = useSushiBeltStore();
  return (
    <Button variant="ghost" onClick={clearWaitingQueue}>
      <Trash2 /> Clear Queue
    </Button>
  );
};

export default ClearQueue;
