export const getAllProducts = async () => {
  const res = await fetch("http://localhost:7000/products");
  const data = await res.json();
  return data;
};

export const getSingleProductData = async (id) => {
  const res = await fetch(`http://localhost:7000/products/${id}`);
  const data = await res.json();
  return data
};
