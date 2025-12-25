import Image from "next/image";
type Props = {
  title: string;
  image: string;
  price: number;
};

const ProductItem: React.FC<Props> = ({ image, price, title }) => {
  return (
    <div className="w-72 cursor-pointer border border-solid border-[#242424] rounded-md">
      <Image
        className="rounded-t-lg"
        src={image}
        width={300}
        height={400}
        alt="image"
      />
      <div className="flex-col justify-center border-[#242424] rounded-b-md bg-black items-center p-3.5 gap-2.5">
        <p className="truncate font-bold">{title}</p>
        <p className="font-bold">{price}</p>
      </div>
    </div>
  );
};

export default ProductItem;
