import UpNext from "@/components/up-next";
import Image from "next/image";

const Header = () => {
  return (
    <div className="flex size-full flex-row items-center justify-between px-4">
      <div className="flex flex-row items-center gap-3">
        <Image
          src="/icons/maki_salmon.png"
          alt="Maki Salmon"
          width={50}
          height={50}
          className="bg-coral rounded-full p-2"
        />
        <div className="flex flex-col gap-1">
          <h1 className="font-outfit text-cream text-3xl font-black">
            Spirited A-Waygu
          </h1>
          <p className="text-cream text-sm">
            A cozy little conveyor-belt sushi restaurant.
          </p>
        </div>
      </div>
      <UpNext />
    </div>
  );
};

export default Header;
