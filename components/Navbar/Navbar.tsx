import Image from "next/image";
import Link from "next/link";
import Dropdown from "../Dropdown/Dropdown";

const logoImage = "/logo.svg";

export default function Navbar() {
  return (
    <div className="w-full flex p-4 justify-between">
      <div className="flex">
        <Image src={logoImage} alt="Logo" width={40} height={40} />
      </div>
      <div className="flex items-center gap-12">
        <Link href="/women">WOMEN</Link>
        <Link href="/men">MEN</Link>
        <Link href="/kids">KIDS</Link>
        <Link href="/baby">BABY</Link>
      </div>
      <div className="flex">
        <Dropdown />
      </div>
    </div>
  );
}
