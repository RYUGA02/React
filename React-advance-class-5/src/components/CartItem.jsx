import { FcDeleteDatabase } from "react-icons/fc";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { remove } from "../redux/Slices/CartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  function removeFromCart() {
    dispatch(remove(item.id));
    toast.success("Item Removed from Cart");
  }

  return (
    <div className="flex gap-6 border-b pb-6">
      {/* Image */}
      <img
        src={item.image}
        alt={item.title}
        className="w-32 h-36 object-contain"
      />

      {/* Content */}
      <div className="flex flex-col flex-1 gap-2">
        <h2 className="text-lg font-semibold">{item.title}</h2>

        <p className="text-sm text-gray-600 line-clamp-2">
          {item.description}
        </p>

        <div className="flex justify-between items-center mt-3">
          <p className="text-lg font-bold text-green-600">${item.price}</p>

          <div
            onClick={removeFromCart}
            className="w-10 h-10 flex items-center justify-center bg-red-100 rounded-full cursor-pointer hover:bg-red-200 transition"
          >
            <FcDeleteDatabase size={22} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
