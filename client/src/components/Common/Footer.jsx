import React from 'react';
import { IoLogoInstagram } from 'react-icons/io';
import { RiTwitterXLine } from 'react-icons/ri';
import { TbBrandMeta } from 'react-icons/tb';
import { FiPhoneCall } from 'react-icons/fi'
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="border-t py-12">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 lg:px-0">
                <div>
                    <h3 className='text-lg text-gray-800 mb-4'>Newsletter</h3>
                    <p className="text-gray-500 mb-4">
                        Be the first to hear about new products, exclusive events, and online offers.
                    </p>
                    <p className='font-medium text-sm text-gray-600 mb-6'>
                        Sign up and get 10% off your first orders.
                    </p>
                    {/* Newsletter form */}
                    <form className='flex'>
                        <input
                            className='p-3 w-full text-sm border-t border-l border-b border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all duration-300'
                            required
                            type="email"
                            placeholder='Enter your Email'
                        />
                        <button type='submit' className='bg-black text-white px-6 py-3 text-sm rounded-r-md hover:bg-gray-800 transition-all'>Subscribe</button>
                    </form>
                </div>

                {/* Shop Links */}
                <div>
                    <h3 className='text-lg text-gray-800 mb-4'>
                        <Link className='font-bold bg-gradient-to-r from-green-700 to-blue-700 bg-clip-text text-transparent' to="/collections/all">Shop</Link>
                    </h3>
                    <ul className='space-y-2 text-gray-600'>
                        <li>
                            <Link to='/collections/all?gender=Men' className='hover:text-gray-500 transition-colors'>Men's Top Wear</Link>
                        </li>
                        <li>
                            <Link to='/collections/all?gender=Women' className='hover:text-gray-500 transition-colors'>Women's Top Wear</Link>
                        </li>
                        <li>
                            <Link to='/collections/all?category=Bottom Wear' className='hover:text-gray-500 transition-colors'>Men's Bottom Wear</Link>
                        </li>
                        <li>
                            <Link to='/collections/all?category=Bottom Wear' className='hover:text-gray-500 transition-colors'>Woman's Bottom Wear</Link>
                        </li>
                    </ul>
                </div>

                {/* Support Links */}
                <div>
                    {/* <h3 className='text-lg text-gray-800 mb-4'>
                        Shop
                    </h3> */}
                    <ul className='space-y-2 text-gray-600'>
                        <li>
                            <Link to='#' className='hover:text-gray-500 transition-colors'>Contact Us</Link>
                        </li>
                        <li>
                            <Link to='#' className='hover:text-gray-500 transition-colors'>About Us</Link>
                        </li>
                        <li>
                            <Link to='#' className='hover:text-gray-500 transition-colors'>FAQs</Link>
                        </li>
                        <li>
                            <Link to='#' className='hover:text-gray-500 transition-colors'>Features</Link>
                        </li>
                        <Link className='hover:text-gray-500 transition-colors' to="/collections/all">Shop</Link>
                    </ul>
                </div>

                {/* Follow us */}
                <div>
                    <h3 className="text-lg text-gray-800 mb-4">Follow Us</h3>
                    <div className='flex items-center space-x-4 mb-6'>
                        <a href="#" target='_blank' rel='noopener noreferrer' className='hover:text-gray-300'>
                            <TbBrandMeta className='h-5 w-5' />
                        </a>
                        <a href="#" target='_blank' rel='noopener noreferrer' className='hover:text-gray-300'>
                            <IoLogoInstagram className='h-5 w-5' />
                        </a>
                        <a href="#" target='_blank' rel='noopener noreferrer' className='hover:text-gray-300'>
                            <RiTwitterXLine className='h-5 w-5' />
                        </a>
                    </div>
                    <p className='text-gray-500'>Call Us</p>
                    <p className='flex flex-row items-center'>
                        <FiPhoneCall className='inline-block mr-2' />
                        0123-456-789
                    </p>
                </div>
            </div>
            {/* Copyright */}
            <div className="container mx-auto mt-12 px-4 lg:px-0 border-t border-gray-200 pt-6">
                <p className='text-gray-500 text-sm tracking-tighter text-center'>
                    &copy; {new Date().getFullYear()} Shop. All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
