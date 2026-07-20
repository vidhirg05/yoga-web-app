import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

export const PaymentSummary = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { itemId, price, tax, total, className } = location.state || {};

  const handleCheckout = () => {
    Swal.fire({
      title: "Do you want to proceed with the payment?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Yes, Pay",
      denyButtonText: `Cancel`
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire("Payment Successful!", "", "success");
        // You can then navigate or trigger API calls here
      } else if (result.isDenied) {
        Swal.fire("Payment Cancelled", "", "info");
      }
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md">
        <h2 className="text-2xl font-semibold mb-6 text-center">Payment Summary</h2>

        {className && (
          <div className="mb-4 text-center text-lg font-medium">{className}</div>
        )}

        <div className="flex justify-between mb-3 text-lg">
          <span>Subtotal</span>
          <span>${price}</span>
        </div>
        <div className="flex justify-between mb-3 text-lg">
          <span>Taxes</span>
          <span>${tax}</span>
        </div>
        <div className="flex justify-between mb-3 text-lg">
          <span>Extra Fees</span>
          <span>$0</span>
        </div>
        <hr className="my-4" />
        <div className="flex justify-between mb-4 text-xl font-bold">
          <span>Total</span>
          <span>${total}</span>
        </div>
        <button
          onClick={handleCheckout}
          className="bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg w-full text-lg font-semibold"
        >
          Checkout
        </button>
      </div>
    </div>
  );
};
