import React from "react";
import { Avatar, Button, Card } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";

const ProductCard = ({ product }) => {
  // console.log(product);
  const { name, image, category, brand, description, _id } = product;
  console.log(name);
  return (
    <div>
      <Card className="h-full flex flex-col overflow-hidden">
        <div className="w-full h-44 relative aspect-square">
          <Image src={image} alt={name} fill className="object-cover"></Image>
        </div>
        <Card.Header>
          <Card.Title>{name}</Card.Title>

          <div className="flex justify-between items-center gap-3 text-black">
            <span>{brand}</span>
            <span>{category}</span>
          </div>
          <Card.Description>{description}...</Card.Description>
        </Card.Header>
        <Card.Footer>
          {/* <Link href={"/products/productId"}> */}
          <Link href={`/products/${_id}`}>
            <Button>View Details</Button>
          </Link>
        </Card.Footer>
      </Card>
    </div>
  );
};

export default ProductCard;
