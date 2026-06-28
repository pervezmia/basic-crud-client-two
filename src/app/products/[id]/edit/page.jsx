import EditProductForm from '@/component/EditProductForm';
import { getSingleProductData } from '@/lib/product/data';
import React from 'react';

const EditProduct = async ({params}) => {
    const {id} = await params;
    // console.log(id);
    const product = await getSingleProductData(id);
    // console.log(product);
  


    return (
        <div>
            This is edit page.{product.name}
            <EditProductForm product={product}></EditProductForm>
        </div>
    );
};

export default EditProduct;