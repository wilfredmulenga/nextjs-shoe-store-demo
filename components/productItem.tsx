import Image from "next/image";
import { items } from "../store-items";
type Props = {
  title: string;
  description: string;
  price: number;
};

const ProductItem: React.FC<Props> = ({ title, description, price }) => {
  return (
    <div className="grid grid-cols-2">
      <Image src={items[0].image} width={400} height={500} alt="image" />
      <div className="flex justify-center items-center">
        <p>{title}</p>
        <p>{description}</p>
        <p>{price}</p>
      </div>
    </div>
  );
};

export default ProductItem;
