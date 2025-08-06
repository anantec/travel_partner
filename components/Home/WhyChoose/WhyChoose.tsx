import SectionHeading from '@/components/Helper/SectionHeading'
import React from 'react'
import CartWhyChoose from './CartWhyChoose'

const WhyChoose = () => {
    return (
        <div
            className="pt-16 pb-24"
        >
            {/* section heading */}
            <SectionHeading heading='Why choose Use?' paragraph='We are best in the bizz' />
            <div
                className="grid w-[80%] mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 items-center mt-20"
            >
                {/* why choose cart */}
                <div
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-center"
                >
                    <CartWhyChoose
                        image="/images/c1.svg"
                        title="Best Price Guarantee"
                        para="we choose best for you"
                    />
                </div>
                <div
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-center"
                    data-aos-delay="150"
                >
                    <CartWhyChoose
                        image="/images/c2.svg"
                        title="Easy and Quick"
                        para="As easy as buying chips"
                    />
                </div>
                <div
                    data-aos="fade-up"
                    data-aos-anchor-placement="top-center"
                    data-aos-delay="300"
                >
                    <CartWhyChoose
                        image="/images/c3.svg"
                        title="Customer Care 24/7"
                        para="you are not customer you are family"
                    />
                </div>
            </div>
        </div>
    )
}

export default WhyChoose