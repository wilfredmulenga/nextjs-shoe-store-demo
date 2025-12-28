import Navbar from "@/components/Navbar/Navbar";

import GenderFilter from "@/components/GenderFilter/GenderFilter";
import BrandFilter from "@/components/BrandFilter/BrandFilter";
import ProductList from "@/components/ProductList/ProductList";

export default function Home() {
  return (
    <div className="min-h-screen justify-center font-sans bg-black">
      <Navbar />
      <main className="flex flex-row justify-between p-16">
        <div className="flex flex-col gap-4">
          <GenderFilter />
          <BrandFilter />
        </div>
        <ProductList />
      </main>
    </div>
  );
}
