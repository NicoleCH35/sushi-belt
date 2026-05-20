import AddPlate from "@/components/actions/add-plate";
import AddPlatter from "@/components/actions/add-platter";
import ClearBelt from "@/components/actions/clear-belt";
import ClearQueue from "@/components/actions/clear-queue";
import ToggleTimers from "@/components/actions/toggle-timers";
import BeltAction from "@/components/belt/belt-action";
import CreatePlateForm from "@/components/form/create-plate-form";

const SushiBeltActions = () => {
  return (
    <div className="flex flex-row justify-between gap-4 p-4">
      <div className="size-full">
        <h1 className="font-outfit text-cream pb-2 text-2xl font-black">
          Create a Plate
        </h1>
        <CreatePlateForm />
      </div>
      <div className="flex flex-col gap-2">
        <h1 className="font-outfit text-cream text-2xl font-black">
          Quick Actions
        </h1>
        <BeltAction header="Quick Add">
          <AddPlate />
          <AddPlatter />
        </BeltAction>

        <BeltAction header="Reset">
          <ClearBelt />
          <ClearQueue />
        </BeltAction>

        <BeltAction header="Toggle Timers">
          <ToggleTimers />
        </BeltAction>
      </div>
    </div>
  );
};

export default SushiBeltActions;
