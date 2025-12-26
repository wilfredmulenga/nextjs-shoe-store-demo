import products from "@/store-items";
import SingleProduct from "@/components/SingleProduct/SingleProduct";

type Props = {
  params: {
    id: string;
  };
};

async function ProductPage({ params }: Props) {
  const { id } = await params;
  const selectedProduct = products.find((item) => item.id === Number(id));

  return selectedProduct ? (
    <div className="flex flex-row justify-center">
      <SingleProduct product={selectedProduct} />
    </div>
  ) : (
    <div></div>
  );
}

export default ProductPage;
