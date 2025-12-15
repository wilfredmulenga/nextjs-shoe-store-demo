import Image from "next/image";
import { items } from "../store-items";
type Props = {
  title: string;
  description: string;
  price: number;
};

const ProductItem: React.FC<Props> = ({ title, description, price }) => {
  return (
    <div className="flex-row">
      <Image src={items[0].image} fill alt="image" />
      <div>
        <p>{title}</p>
        <p>{description}</p>
        <p>{price}</p>
      </div>
    </div>
  );
};

export default ProductItem;
