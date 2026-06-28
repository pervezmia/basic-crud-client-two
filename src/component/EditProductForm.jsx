"use client"
import { updateProduct } from "@/lib/product/action";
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

const EditProductForm = ({product}) => {
    const {name, image, category, brand, description, stock, rating, price, _id} = product;
    const router = useRouter();
    const handleUpdate = async (formData) => {
        const data = await updateProduct(_id, formData);
        // console.log(data);

        if(data.modifiedCount > 0){
            router.push("/products");
        }
    }
    return (
        <div className="flex w-full items-center justify-center ">
              <Form
                action={handleUpdate}
                className="flex  flex-col w-96 gap-4 rounded-xl bg-gray-600 p-4"
              >
                <TextField isRequired defaultValue={name} name="title" type="text">
                  <Label>Product Name</Label>
                  <Input placeholder="Enter Your Product Name" />
                  <FieldError />
                </TextField>
                <TextField isRequired defaultValue={brand} name="brand" type="text">
                  <Label>Product Brand Name</Label>
                  <Input placeholder="Enter Your Product Brand Name" />
                  <FieldError />
                </TextField>
                <TextField isRequired defaultValue={price} name="price" type="number">
                  <Label>Product Price</Label>
                  <Input placeholder="Enter Your Product Price" />
                  <FieldError />
                </TextField>
                <TextField isRequired defaultValue={stock} name="stock" type="number">
                  <Label>Product Stock</Label>
                  <Input placeholder="Enter Your Product Stock" />
                  <FieldError />
                </TextField>
                <TextField isRequired defaultValue={image} name="image" type="url">
                  <Label>Product Image</Label>
                  <Input placeholder="Enter Your Product Image URL" />
                  <FieldError />
                </TextField>
                <TextField isRequired defaultValue={category} name="category" type="text">
                  <Label>Product Category</Label>
                  <Input placeholder="Enter Your Product Category" />
                  <FieldError />
                </TextField>
                <TextField isRequired defaultValue={description} name="description" type="text">
                  <Label>Product Description</Label>
                  <Input placeholder="Enter Your Product Description" />
                  <FieldError />
                </TextField>
        
                <div className="flex gap-2">
                  <Button type="submit">Update Product</Button>
                  <Button type="reset" variant="secondary">
                    Reset
                  </Button>
                </div>
              </Form>
            </div>
    );
};

export default EditProductForm;