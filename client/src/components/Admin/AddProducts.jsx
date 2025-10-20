import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addProduct } from '../../redux/slices/productSlice';
import axios from 'axios';

const AddProducts = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { products, loading, error } = useSelector(state => state.products)
    // console.log(products);



    const [productData, setProductData] = useState({
        name: "",
        description: "",
        price: 0,
        countInStock: 0,
        sku: "",
        category: "",
        brand: "",
        sizes: [],
        colors: [],
        collections: "",
        material: "",
        gender: "",
        images: [],

    })

    /* 
    {
    "name": "Classic Denim Jeans",
    "description": "A timeless denim jacket perfect for any season. Confortable fit ad durabale material",
    "price": 59.99,
    "discountPrice": 49.99,
    "countInStock": 200,
    "category": "Apparel",
    "brand": "Urbannear",
    "sizes": ["XS", "S", "M", "L", "XL"],
    "colors": ["Blue", "Red", "Green", "Black"],
    "collections": "Spring Collection",
    "material": "Denim",
    "gender": "Unisex",
    "images": [
        {
        "url": "https://picsum.photos/seed/denim2/500/500",
        "altText": "Front view of the denim jacket"
        },
        {
            "url": "https://picsum.photos/seed/denim1/500/500",
            "altText": "Front view of the denim jacket"
        }
    ],
    "isFeatured": true,
    "isPublished": true,
    "tags": ["denim", "jacket", "casual", "spring"],
    "dimensions": {
        "length": 12,
        "width": 8,
        "height": 1
    },
    "weight": 1.5,
    "sku": "CLTH122565"
}
    */

    const [uploading, setUploading] = useState(false); // image upload state


    useEffect(() => {
        if (products) {
            setProductData(products)
        }
    }, [products])


    const handleChange = (e) => {
        const { name, value } = e.target;
        setProductData((prevData) => ({ ...prevData, [name]: value }))
    }

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        const formData = new FormData();
        formData.append("image", file)

        try {
            setUploading(true)
            const { data } = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/upload`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });
            setProductData((prevData) => ({
                ...prevData,
                images: [...prevData.images, { url: data.imageUrl, altText: data.altText }],
            }))
            setUploading(false)
        } catch (error) {
            console.error(error);
            setUploading(false)
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(addProduct({ productData }));
        navigate('/admin/products')

    }

    if (loading) {
        return <div>Loading...</div>
    }
    if (error) {
        return <div>Error: {error}</div>
    }


    return (
        <div className='max-w-5xl mx-auto p-6 shadow-md rounded-md'>
            <h2 className="text-3xl font-bold mb-6">Add a New Product</h2>
            <form onSubmit={handleSubmit}>
                {/* Name */}
                <div className="mb-6">
                    <label className='block font-semibold mb-2'>Product Name</label>
                    <input type="text" name='name' value={productData.name} onChange={handleChange} className='w-full p-2 border border-gray-300 rounded-md' required />
                </div>
                {/* Description */}
                <div className="mb-6">
                    <label className='block font-semibold mb-2'>Description</label>
                    <textarea
                        name="description"
                        value={productData.description}
                        onChange={handleChange}
                        className='w-full border border-gray-300 rounded-md p-2'
                        rows={4}
                        required
                    />
                </div>

                {/* Price */}
                <div className="mb-6">
                    <label className='block font-semibold mb-2'>Price</label>
                    <input type="number" name='price' value={productData.price} onChange={handleChange} className='w-full p-2 border border-gray-300 rounded-md' />
                </div>

                {/* Count In Stock */}
                <div className="mb-6">
                    <label className='block font-semibold mb-2'>Count In Stock</label>
                    <input type="number" name='countInStock' value={productData.countInStock} onChange={handleChange} className='w-full p-2 border border-gray-300 rounded-md' />
                </div>

                {/* Sku */}
                <div className="mb-6">
                    <label className='block font-semibold mb-2'>SKU</label>
                    <input type="text" name='sku' value={productData.sku} onChange={handleChange} className='w-full p-2 border border-gray-300 rounded-md' />
                </div>

                {/* Sizes */}
                <div className="mb-6">
                    <label className='block font-semibold mb-2'>Sizes (comma-separated)</label>
                    <input type="text" name='sizes' value={Array.isArray(productData.sizes) ? productData.sizes.join(", ") : ""} onChange={(e) => setProductData({ ...productData, sizes: e.target.value.split(",").map((size) => size.trim()) })} className='w-full p-2 border border-gray-300 rounded-md' />
                </div>

                {/* colors */}
                <div className="mb-6">
                    <label className='block font-semibold mb-2'>Colors (comma-separated)</label>
                    <input type="text" name='colors' value={Array.isArray(productData.colors) ? productData.colors.join(", ") : ""} onChange={(e) => setProductData({ ...productData, colors: e.target.value.split(",").map((color) => color.trim()) })} className='w-full p-2 border border-gray-300 rounded-md' />
                </div>

                {/* Image Upload */}
                <div className="mb-6">
                    <label className='block font-semibold mb-2'>Upload Image</label>
                    <input type="file" onChange={handleImageUpload} className='shadow w-2xs appearance-none border border-gray-300 rounded-md py-2 px-3 text-gray-700 leading-tight hover:bg-gray-200 hover:text-black' />

                    {uploading && <p>Uploading image...</p>}

                    <div className="flex gap-4 mt-4">
                        {Array.isArray(productData.images) && productData.images.map((image, index) => (
                            <div key={index}>
                                <img src={image.url} alt={image.altText || "Product Image"} className='w-20 h-20 object-cover rounded-md shadow-md' />
                            </div>
                        ))}
                    </div>
                </div>

                <button type='submit' className='w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition-colors'>
                    Add Product
                </button>

            </form>
        </div>
    );
}

export default AddProducts;
