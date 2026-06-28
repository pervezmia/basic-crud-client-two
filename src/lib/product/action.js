"use server";
import { revalidatePath } from "next/cache";

export const addProduct = async (formdata) => {
  const newProduct = Object.fromEntries(formdata.entries());
  console.log(newProduct);
  const modifiedData = {
    name: newProduct.title,
    price: parseFloat(newProduct.price),
    stock: parseFloat(newProduct.stock),
    description: newProduct.description,
    image: newProduct.image,
    brand: newProduct.brand,
    category: newProduct.category,    
  };
  console.log(modifiedData);
  
  const res = await fetch("http://localhost:7000/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(modifiedData),
  });
  const data = await res.json();
  console.log(res.ok);
  if (!res.ok) {
    return;
  }
  revalidatePath("/products");
  return data;
};

export const deleteProduct = async (id) => {
  const res = await fetch (`http://localhost:7000/products/${id}`, {
    method: "DELETE"
  });
  const data = await res.json();
  if(!res.ok) return;
  revalidatePath("/products");
  return data;
};

export const updateProduct = async (id, formdata) => {
  console.log(id);
  const updatedProduct = Object.fromEntries(formdata.entries());
  console.log(updatedProduct);
  const modifiedData = {
    name: updatedProduct.title,
    price: parseFloat(updatedProduct.price),
    stock: parseFloat(updatedProduct.stock),
    description: updatedProduct.description,
    image: updatedProduct.image,
    brand: updatedProduct.brand,
    category: updatedProduct.category,    
  };
  const res = await fetch (`http://localhost:7000/products/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(modifiedData)

  })
  const data = await res.json();

  if(!res.ok) return;

  revalidatePath("/products");
  return data;

}