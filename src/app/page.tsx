import SushiBeltActions from "@/components/belt/belt-actions";
import SushiBeltVisualisation from "@/components/belt/belt-visualisation";
import Header from "@/components/header";
import PlateCounts from "@/components/plate-counts";

export default function Home() {
  return (
    <div className="bg-neutral text-primary grid h-screen grid-cols-4 grid-rows-[2fr_6fr_4.5fr]">
      <div className="bg-dark-navy col-span-4 w-full">
        <Header />
      </div>
      <div className="bg-cream col-span-4 w-full">
        <SushiBeltVisualisation />
      </div>
      <div className="bg-dark-navy col-span-3 w-full">
        <SushiBeltActions />
      </div>
      <div className="bg-light-navy col-span-1 w-full">
        <PlateCounts />
      </div>
    </div>
  );
}
