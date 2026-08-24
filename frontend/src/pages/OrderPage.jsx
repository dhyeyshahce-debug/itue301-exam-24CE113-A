import React, { useState } from 'react';

const OrderPage = () => {
  // Form input field state bindings
  const [selectedRestaurant, setSelectedRestaurant] = useState('Burger Hub');
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState('');
  // State storing submitted order values for live UI display
  const [orderSummary, setOrderSummary] = useState(null);

  // Form submit handler updating state
  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderSummary({ selectedRestaurant, itemName, quantity, address });
  };

  return (
    <div className="max-w-xl mx-auto my-12 p-8 bg-white border border-slate-200 rounded-2xl shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Create New Order</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Select Restaurant</label>
          <select 
            value={selectedRestaurant} 
            onChange={(e) => setSelectedRestaurant(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
          >
            <option value="Burger Hub">Burger Hub</option>
            <option value="Pizza Palace">Pizza Palace</option>
            <option value="Sushi Central">Sushi Central</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Item Name</label>
          <input
            type="text"
            placeholder="e.g., Special Burger"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            required
            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Quantity</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            required
            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Delivery Address</label>
          <textarea
            placeholder="Enter full delivery address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            rows="3"
            className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button 
          type="submit" 
          className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg shadow transition-colors"
        >
          Confirm Order
        </button>
      </form>

      {/* Render updated state on page dynamically */}
      {orderSummary && (
        <div className="mt-8 p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2">
          <h3 className="font-bold text-emerald-900 border-b border-emerald-200 pb-2">Order Summary Recorded</h3>
          <p className="text-sm text-emerald-800"><strong>Restaurant:</strong> {orderSummary.selectedRestaurant}</p>
          <p className="text-sm text-emerald-800"><strong>Item:</strong> {orderSummary.itemName} (x{orderSummary.quantity})</p>
          <p className="text-sm text-emerald-800"><strong>Delivery Address:</strong> {orderSummary.address}</p>
        </div>
      )}
    </div>
  );
};

export default OrderPage;