import Navbar from "@/components/Navbar/Navbar";
import ProductItem from "@/components/productItem";

export default function Home() {
  return (
    <div className="min-h-screen justify-center bg-zinc-50 font-sans dark:bg-black">
      <Navbar />
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <ProductItem title="test" description="test" price={12} />
      </main>
    </div>
  );
}
