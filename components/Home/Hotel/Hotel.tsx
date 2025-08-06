import SectionHeading from '@/components/Helper/SectionHeading'
import React from 'react'
import HotelCard from './HotelCard'
import { hotelsData } from '@/Data/data'

const Hotel = () => {
    return (
        <div
            className="pt-20 pb-20"
        >
            {/* headong section */}
            <SectionHeading heading="Recommended Hotels" paragraph="Premium quality stay" />

            <div
                className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 items-center mt-16"
            >
                {/* hotel data */}
                {hotelsData.map((data, index) => {
                    return (
                        <div
                            data-aos="fade-right"
                            data-aos-anchor-placement="top-center"
                            data-aos-delay={`${index * 100}`}
                            key={data.id}
                        >
                            <HotelCard hotel={data} />
                        </div>
                    );
                })}
            </div>
        </div>
    )
}

export default Hotel