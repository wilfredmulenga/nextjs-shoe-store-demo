import currency from "currency.js";
import Image from "next/image";
import Link from "next/link";
type Props = {
  id: number;
  image: string;
  price: number;
  title: string;
};

const ProductItem: React.FC<Props> = ({ id, image, price, title }) => {
  return (
    <div className="w-72 cursor-pointer border border-solid border-[#242424] rounded-md">
      <Link href={`products/${id}`}>
        <Image
          loading="eager"
          className="rounded-t-lg"
          src={image}
          width={300}
          height={400}
          alt="image"
        />
        <div className="flex-col justify-center border-[#242424] rounded-b-md bg-black items-center p-3.5 gap-2.5">
          <p className="truncate font-bold">{title}</p>
          <p className="font-bold">{currency(price).format()}</p>
        </div>
      </Link>
    </div>
  );
};

export default ProductItem;
