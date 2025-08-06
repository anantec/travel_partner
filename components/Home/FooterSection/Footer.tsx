import Link from 'next/link'
import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const Footer = () => {
    return (
        <div
            className="pt-16 pb-16"
        >
            <div
                className="w-[80%] mx-auto items-start grid-cols-1 sm:grid-cols-2 grid md:grid-cols-2 lg:grid-cols-4 gap-10"
            >
                {/* 1st part of the footer */}
                <div
                    className="space-y-5"
                >
                    <h1
                        className="text-lg font-bold"
                    >
                        Company
                    </h1>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        About Us
                    </p>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Careers
                    </p>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Blog
                    </p>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Gift Cards
                    </p>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Magazine
                    </p>
                </div>

                {/* 2nd part of the footer */}
                <div
                    className="space-y-5"
                >
                    <h1
                        className="text-lg font-bold"
                    >
                        Support
                    </h1>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Contact Us
                    </p>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Legal Notice
                    </p>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Privacy Policy
                    </p>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Terms & Condition
                    </p>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Sitemap
                    </p>
                </div>

                {/* 3rd part of the footer */}
                <div
                    className="space-y-5"
                >
                    <h1
                        className="text-lg font-bold"
                    >
                        Other Services
                    </h1>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Rent a Car
                    </p>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Activity Finder
                    </p>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Tour List
                    </p>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Flight finder
                    </p>
                    <p
                        className="text-gray-800 font-medium cursor-pointer text-sm hover:text-blue-950"
                    >
                        Travel Agents
                    </p>
                </div>

                {/* 4th part of the footer */}
                <div>
                    <h1
                        className="text-lg font-bold"
                    >
                        Contact Us
                    </h1>
                    <div
                        className="mt-6"
                    >
                        <h1
                            className="text-sm text-gray-600"
                        >Our Mobile Number</h1>
                        <h1
                            className="text-base font-bold mt-1 text-blue-950"
                        >+91 4365987465</h1>
                    </div>
                    <div
                        className="mt-6"
                    >
                        <h1
                            className="text-sm text-gray-600"
                        >Mail Us At</h1>
                        <h1
                            className="text-base font-bold mt-1 text-blue-950"
                        >partner@travel.com</h1>
                    </div>
                </div>
            </div>

            {/* bottom section */}
            <div
                className="mt-8 w-[80%] mx-auto border-t pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm"
            >
                <p
                    className="text-center md:text-left"
                >This is a demo website I'll publish another one!!!</p>
                <div className="flex items-center space-x-4 mt-4 md:mt-0">
                    <span>Socials</span>
                    <Link
                        href="#"
                        className="text-gray-500 hover:text-gray-800"
                    >
                        <FaXTwitter />
                    </Link>
                    <Link
                        href="#"
                        className="text-gray-500 hover:text-gray-800"
                    >
                        <FaFacebook />
                    </Link>
                    <Link
                        href="#"
                        className="text-gray-500 hover:text-gray-800"
                    >
                        <FaInstagram />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Footer