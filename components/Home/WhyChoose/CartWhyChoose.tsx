import Image from 'next/image';
import React from 'react'

type prop = {
    image: string;
    title: string;
    para: string;
}

const CartWhyChoose = ({ image, title, para }: prop) => {
    return (
        <div>
            {/* Images */}
            <Image
                src={image}
                alt="this is an image"
                height={70}
                width={70}
                className="mx-auto"
            />
            {/* content */}
            <h1
                className="mt-6 text-center text-gray-900 font-medium text-lg"
            >
                {title}
            </h1>
            <p
                className="mt-2 text-center text-xs font-medium text-gray-700"
            >
                {para}
            </p>
        </div>
    )
}

export default CartWhyChoose