import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { removeFromCart, addToCart, clearCart } from '../store/cartSlice';
import type { CartProduct } from '../store/cartSlice';

const CartPage = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items ?? []);
  const dispatch = useDispatch();
  const navigate = useNavigate();


  const calculateTotal = () => {
    return (cartItems || []).reduce((total, item) => total + (item.price ?? 0) * (item.quantity ?? 0), 0).toFixed(2);
  };

  const handleIncrement = (item: CartProduct) => {
    dispatch(addToCart({ ...item, quantity: 1 }));
  };

  const handleDecrement = (itemId: number) => {
    dispatch(removeFromCart(itemId));
  };

  const handleCheckout = () => {
    alert('Order placed!');
    dispatch(clearCart());
    navigate('/dashboard');
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-xl font-bold mb-4">You have {cartItems?.length ?? 0} products in your cart</h1>
      <div className="grid grid-cols-1 gap-4">
        {(cartItems || []).map((item: CartProduct) => {
          const imageSrc = item.thumbnail ?? item.images?.[0] ?? '/src/assets/hero.jpg';
          const title = item.title ?? 'Untitled product';
          const category = item.category ?? '-';
          const sku = item.sku ?? '-';
          const stockText = typeof item.stock === 'number' ? `In Stock (${item.stock} Pcs)` : (item.stock ?? '-');
          return (
            <div key={item.id} className="flex items-center bg-white p-4 rounded shadow">
              <img
                src={imageSrc}
                alt={title}
                className="w-20 h-20 object-cover rounded mr-4"
              />
              <div className="flex-1">
                <h2 className="text-lg font-semibold">{title}</h2>
                <p className="text-sm text-gray-600">Category: {category}</p>
                <p className="text-sm text-gray-600">SKU: {sku}</p>
                <p className="text-sm text-gray-600">{stockText}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold">₹{(item.price ?? 0).toFixed(2)}</p>
                <div className="flex items-center mt-2">
                  <button 
                    onClick={() => handleDecrement(item.id)}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    -
                  </button>
                  <span className="mx-2">{item.quantity}</span>
                  <button 
                    onClick={() => handleIncrement(item)}
                    className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 bg-white p-4 rounded shadow">
        <div className="flex justify-between items-center">
          <p className="text-lg font-bold">Sub Total: ₹{calculateTotal()}</p>
          <p className="text-sm text-gray-600">Excl. Tax and Delivery charge</p>
        </div>
        <div className="flex justify-end mt-4">
          <Link to="/dashboard">
            <button className="px-4 py-2 bg-gray-200 rounded mr-2">Continue Shopping</button>
          </Link>
          <button 
            onClick={handleCheckout}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};



export default CartPage;