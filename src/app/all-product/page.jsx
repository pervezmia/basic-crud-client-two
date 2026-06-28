import PopularProducts from '@/component/PopularProducts';
import React from 'react';

const getAllProducts = () => {
    return (
        <div className='max-w-7xl mx-auto'>
            <PopularProducts></PopularProducts>
        </div>
    );
};

export default getAllProducts;