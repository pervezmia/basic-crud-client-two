"use client";

import { addProduct } from "@/lib/product/action";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import { useRouter } from "next/navigation";

const AddProductForm = () => {
  const router = useRouter();
  const handleSubmit = async (formData) => {
    const data = await addProduct(formData);
    console.log(data);
    if (data) {
      router.push("/products");
    }

    
  };
  return (
    <div className="flex w-full items-center justify-center ">
      <Form
        action={handleSubmit}
        className="flex  flex-col w-96 gap-4 rounded-xl bg-gray-600 p-4"
      >
        <TextField isRequired name="title" type="text">
          <Label>Product Name</Label>
          <Input placeholder="Enter Your Product Name" />
          <FieldError />
        </TextField>
        <TextField isRequired name="brand" type="text">
          <Label>Product Brand Name</Label>
          <Input placeholder="Enter Your Product Brand Name" />
          <FieldError />
        </TextField>
        <TextField isRequired name="price" type="number">
          <Label>Product Price</Label>
          <Input placeholder="Enter Your Product Price" />
          <FieldError />
        </TextField>
        <TextField isRequired name="stock" type="number">
          <Label>Product Stock</Label>
          <Input placeholder="Enter Your Product Stock" />
          <FieldError />
        </TextField>
        <TextField isRequired name="image" type="url">
          <Label>Product Image</Label>
          <Input placeholder="Enter Your Product Image" />
          <FieldError />
        </TextField>
        <TextField isRequired name="category" type="text">
          <Label>Product Category</Label>
          <Input placeholder="Enter Your Product Category" />
          <FieldError />
        </TextField>
        <TextField isRequired name="description" type="text">
          <Label>Product Description</Label>
          <Input placeholder="Enter Your Product Description" />
          <FieldError />
        </TextField>

        <div className="flex gap-2">
          <Button type="submit">Submit</Button>
          <Button type="reset" variant="secondary">
            Reset
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default AddProductForm;
