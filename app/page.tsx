import Navbar from "@/components/Navbar/Navbar";
import ProductItem from "@/components/productItem";
import products from "@/store-items";
import GenderFilter from "@/components/GenderFilter/GenderFilter";
import BrandFilter from "@/components/BrandFilter/BrandFilter";

export default function Home() {
  return (
    <div className="min-h-screen justify-center font-sans bg-black">
      <Navbar />
      <main className="flex flex-row justify-between p-16">
        <div className="flex flex-col gap-4">
          <GenderFilter />
          <BrandFilter />
        </div>
        <div className="grid grid-cols-3 gap-x-4 gap-y-6">
          {products.map((item, index) => (
            <ProductItem
              id={item.id}
              key={index}
              image={item.image}
              price={item.price}
              title={item.title}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
