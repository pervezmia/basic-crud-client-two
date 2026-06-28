import { getAllProducts } from '@/lib/product/data';
import React from 'react';
import ProductCard from './ProductCard';

const TopProducts = async () => {
    const data = await getAllProducts();
    // console.log(data);
    const topData = data.slice(0,4);
    console.log(topData);
    return (
        <div>
            <h1>Top Products</h1>
            <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5'>

            {topData.map(product => <ProductCard key={product._id} product={product}></ProductCard>)}
            </div>
            
        </div>
    );
};

export default TopProducts;