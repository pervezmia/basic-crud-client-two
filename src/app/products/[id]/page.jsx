import { getSingleProductData } from "@/lib/product/data";
import { Button, Card } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const productDetails = async ({ params }) => {
  const pageParams = await params;
  const { id } = pageParams;
  //   console.log(id);
  const data = await getSingleProductData(id);
  const { name, category, price, stock, rating, brand, description, image } =
    data;
  // console.log();

  return (
    <div className="p-5">
      <h2 className="text-center font-bold text-xl mb-5">
        This is products details page.
      </h2>
      <Card className="max-w-7xl mx-auto ">
        <div className="md:flex ">
          <div className="flex-1">
            <div className="flex items-center justify-center">
              <Image
                src={image}
                alt={name}
                width={400}
                height={400}
                className="rounded-xl"
              ></Image>
            </div>
          </div>
          <div className="flex-1 space-y-4 my-auto p-10">
            <h1 className="text-black font-bold text-2xl">{name}</h1>

            <div className="flex justify-between items-center">
              <h3 className="text-black font-semibold">{category}</h3>
              <Link href={"/"}><Button variant="tertiary" className="bg-violet-500 text-white">Back Home</Button></Link>
            </div>

            <div className="flex justify-between items-center text-black">
              <span>Brand: {brand}</span>
              <span>Stock: {stock}</span>
              <span>Rating: {rating}</span>
            </div>
            <p className="text-black">{description}</p>
            <div className="flex justify-between items-center text-black">
              <span className="text-purple-500 font-bold">Price: ${price}</span>
              <Button>Shop Now</Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default productDetails;
