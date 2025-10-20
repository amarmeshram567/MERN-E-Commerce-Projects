import React from 'react';
import { RiDeleteBin2Line } from 'react-icons/ri';
import { useDispatch } from 'react-redux';
import { removeFromCart, updateCartItemQuantity } from '../../redux/slices/cartSlice';
import { toast } from 'sonner';

const CartContents = ({ cart, userId, guestId }) => {

    // console.log(cart);


    const dispatch = useDispatch();

    // Handle adding or subtracting quantity
    const handleAddToCart = (productId, delta, quantity, size, color) => {
        const newQuantity = quantity + delta;
        if (newQuantity >= 1) {
            dispatch(updateCartItemQuantity({
                productId,
                quantity: newQuantity,
                size,
                color,
                guestId,
                userId
            }));
        }
    }

    const handleRemoveFromCart = (productId, size, color) => {
        dispatch(removeFromCart({ productId, size, color, guestId, userId }));
        toast.success('Product removed from cart');
    }



    return (
        <div>
            {
                cart?.products?.map((product, index) => (
                    <div key={index} className='flex items-start justify-between py-4 border-b'>
                        <div className='flex items-start'>
                            <img className='w-20 h-24 object-cover mr-4 rounded-lg' src={product.image} alt={product.name} />
                            <div>
                                <h3>{product.name}</h3>
                                <p className='text-sm text-gray-500'>Size: {product.size} | Color: {product.color}</p>
                                <div className='flex items-center mt-2'>
                                    <button onClick={() => handleAddToCart(product.productId, -1, product.quantity, product.size, product.color)} className='border border-gray-400 rounded px-3 py-1 text-xl font-medium'>-</button>
                                    <span className='mx-4'>{product.quantity}</span>
                                    <button onClick={() => handleAddToCart(product.productId, 1, product.quantity, product.size, product.color)} className='border border-gray-400 rounded px-3 py-1 text-xl font-medium'>+</button>
                                </div>
                            </div>
                        </div>
                        <div>
                            <p className='text-sm text-gray-500'>${product.price.toLocaleString()}</p>
                            <button onClick={() => handleRemoveFromCart(product.productId, product.size, product.color)}>
                                <RiDeleteBin2Line className='h-6 w-6 text-red-600 mt-2' />
                            </button>
                        </div>
                    </div>
                ))
            }
        </div>
    );
}

export default CartContents;
