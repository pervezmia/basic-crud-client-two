import Image from 'next/image';
import React from 'react';

const Banner = () => {
    return (
        <div>
            <Image className=' object-cover w-full h-100' src={"https://images.pexels.com/photos/5717949/pexels-photo-5717949.jpeg"} alt='banner' width={500} height={400}></Image>
        </div>
    );
};

export default Banner;