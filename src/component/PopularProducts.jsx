import { getAllProducts } from "@/lib/product/data";
import React from "react";
import ProductCard from "./ProductCard";

const PopularProducts = async () => {
  const productData = await getAllProducts();
  // console.log(productData);
  return (
    <div>
      <h2 className="text-red-300 text-center font-bold text-3xl">Popular products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 md:gap-10 p-5">
        {productData.map((product) => (
          <ProductCard key={product._id} product={product}></ProductCard>
        ))}
      </div>
    </div>
  );
};

export default PopularProducts;
