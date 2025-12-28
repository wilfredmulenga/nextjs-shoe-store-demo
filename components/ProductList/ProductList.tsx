import ProductItem from "@/components/productItem";
import products from "@/store-items";

export default function ProductList() {
  return (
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
  );
}
