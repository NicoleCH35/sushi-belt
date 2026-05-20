"use client";

import { Button } from "@/components/ui/button";
import useSushiBeltStore from "@/store/belt-store";
import { Trash2 } from "lucide-react";

const ClearBelt = () => {
  const { clearActiveBelt } = useSushiBeltStore();
  return (
    <Button variant="ghost" onClick={clearActiveBelt}>
      <Trash2 /> Clear Belt
    </Button>
  );
};

export default ClearBelt;
