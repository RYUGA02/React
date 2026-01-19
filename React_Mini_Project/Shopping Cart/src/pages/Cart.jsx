import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useState, useEffect } from "react";

const Cart = () => {
  const { cart } = useSelector((state) => state);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    setTotalAmount(cart.reduce((acc, curr) => acc + curr.price, 0));
  }, [cart]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      {cart.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="md:col-span-2 flex flex-col gap-6">
            {cart.map((item, index) => (
              <CartItem key={item.id} item={item} itemIndex={index} />
            ))}
          </div>

          {/* Summary */}
          <div className="border rounded-lg p-6 h-fit">
            <h2 className="text-xl font-bold text-green-600">YOUR CART</h2>
            <p className="text-2xl font-extrabold text-green-700 mt-1">
              SUMMARY
            </p>

            <p className="mt-4 text-gray-700">
              Total Items: <span className="font-semibold">{cart.length}</span>
            </p>

            <p className="mt-2 text-lg font-bold">
              Total Amount:{" "}
              <span className="text-green-600">${totalAmount.toFixed(2)}</span>
            </p>

            <button className="mt-6 w-full bg-green-600 text-white py-3 rounded-md font-semibold hover:bg-green-700 transition">
              Checkout Now
            </button>
          </div>
        </div>
      ) : (
        <div className="min-h-[70vh] flex flex-col justify-center items-center">
          <h1 className="text-3xl font-bold mb-4">Cart Empty</h1>
          <NavLink to="/">
            <button className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition">
              Shop Now!
            </button>
          </NavLink>
        </div>
      )}
    </div>
  );
};

export default Cart;
