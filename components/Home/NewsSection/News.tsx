import SectionHeading from '@/components/Helper/SectionHeading'
import React from 'react'
import CartNews from './CartNews'

const News = () => {
    return (
        <div
            className="pt-16 pb-16"
        >
            <SectionHeading
                heading=" Travel news exclusively for you"
                paragraph="Exciting and amazing news only for you"
            />
            <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 items-center mt-20">
                <div
                    data-aos="fade-left"
                    data-aos-anchor-placement="top-center"
                >
                    <CartNews
                        image="/images/n1.jpg"
                        title="Top 10 place to visit"
                        date="15 November 2024"
                    />
                </div>
                <div
                    data-aos="fade-left"
                    data-aos-anchor-placement="top-center"
                    data-aos-delay="100"
                >
                    <CartNews
                        image="/images/n2.jpg"
                        title="Top 10 place to visit in India"
                        date="25 November 2024"
                    />
                </div>
                <div
                    data-aos="fade-left"
                    data-aos-anchor-placement="top-center"
                    data-aos-delay="200"
                >
                    <CartNews
                        image="/images/n3.jpg"
                        title="Top 10 place to visit America"
                        date="01 December 2024"
                    />
                </div>
                 <div
                    data-aos="fade-left"
                    data-aos-anchor-placement="top-center"
                    data-aos-delay="300"
                >
                    <CartNews
                        image="/images/n4.jpg"
                        title="Top 10 place to visit Austria"
                        date="15 December 2024"
                    />
                </div>
            </div>

        </div>
    )
}

export default News