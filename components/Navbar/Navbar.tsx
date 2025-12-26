import Image from "next/image";
import Dropdown from "../Dropdown/Dropdown";
import Link from "next/link";

const logoImage = "/logo.svg";

export default function Navbar() {
  return (
    <div className="w-full flex p-4 justify-between">
      <div className="flex">
        <Link href="/">
          <Image src={logoImage} alt="Logo" width={40} height={40} />
        </Link>
      </div>
      <div className="flex items-center">
        <h3>SHOES ONLINE</h3>
        {/* TODO: could add search bar here */}
      </div>
      <div className="flex">
        <Dropdown />
      </div>
    </div>
  );
}
