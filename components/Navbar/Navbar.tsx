import Image from "next/image";
import Dropdown from "../Dropdown/Dropdown";

const logoImage = "/logo.svg";

export default function Navbar() {
  return (
    <div className="w-full flex p-4 justify-between">
      <div className="flex">
        <Image src={logoImage} alt="Logo" width={40} height={40} />
      </div>
      <div>
        <h3>SHOES ONLINE</h3>
        {/* TODO: could add search bar here */}
      </div>
      <div className="flex">
        <Dropdown />
      </div>
    </div>
  );
}
