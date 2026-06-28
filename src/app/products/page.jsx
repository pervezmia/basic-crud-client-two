import { ProductTable } from '@/component/ProductTable';
import { getAllProducts } from '@/lib/product/data';
import React from 'react';

const ProductsPage = async () => {
    const productData = await getAllProducts();
    return (
        <div>
            <h3 className='text-center my-5'>Products is {productData.length}</h3>
            <ProductTable products = {productData}></ProductTable>
        </div> 
    );
};

export default ProductsPage;