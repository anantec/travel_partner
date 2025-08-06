"use client"

import React, { useEffect, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa';

const ScrollTop = () => {

    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const toggelVisible = () => {
            if (window.scrollY > 300) {
                setVisible(true);
            } else {
                setVisible(false);
            }
        };

        window.addEventListener("scroll", toggelVisible);
        return () => window.removeEventListener("scroll", toggelVisible)
    }, []);


    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        })
    }

    return (
        <div
            className="fixed bottom-4 animate-pulse right-4"
        >
            {visible && <button
                onClick={scrollTop}
                className="bg-rose-700 text-white rounded-full w-12 h-12 flex items-center justify-center focus:outline-none cursor-pointer ">
                <FaArrowUp />
            </button>}
        </div>
    )
}

export default ScrollTop