import { CreditCard, ShoppingBag, X } from 'lucide-react'; // Bitta qatorda import qilish qulay

const CardSeidbar = ( {isCartOpen, onclose}) => {
  return (
    <>
      {/* Background Overlay */}
      <div className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-all duration-300 ${isCartOpen ?  "opacity-100" : "opacity-0 pointer-events-none"}`}></div>

      {/* Sidebar Content */}
      <div className={`fixed top-0 right-0 w-96 h-full bg-white shadow-xl z-50 transform transition-transform duration-300 flex flex-col ${isCartOpen ?  "translate-x-0" : "translate-x-full"}`}>
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShoppingBag className="w-6 h-6" />
            <span>Shopping Cart</span>
          </h2>
          <button className="text-gray-500 hover:text-gray-700 transition-colors duration-200 focus:outline-none" onClick={onclose}>
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Card Items Area */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="text-center py-12">
            <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-600 text-lg font-medium mb-1">Your cart is empty</p>
            <p className="text-gray-400 text-sm">Add some items to your cart</p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-bold text-gray-900">Total</span>
            <span className="text-lg font-bold text-gray-900">Total Price</span>
          </div>
        {/* Footer qismi - Tugmalar */}
        <div className="border-t border-gray-200 p-6 bg-white">
         

          <div className="space-y-3">
            {/* Proceed to Checkout tugmasi */}
            <button className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium flex items-center justify-center space-x-2 hover:bg-gray-800 transition-all duration-200 hover:scale-[1.02] cursor-pointer">
              <CreditCard className="w-5 h-5" />
              <span>Proceed to Checkout</span>
            </button>

            {/* Clear Cart tugmasi */}
            <button className="w-full bg-gray-200 text-gray-600 py-3 rounded-lg font-medium flex items-center justify-center space-x-2 hover:bg-gray-300 transition-all duration-200 hover:scale-[1.02] cursor-pointer">
              <span>Clear Cart</span>
            </button>
          </div>
        </div>
        </div>

      </div>
    </>
  );
};

export default CardSeidbar;