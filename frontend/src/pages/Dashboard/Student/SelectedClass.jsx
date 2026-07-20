import React, { useEffect, useState } from 'react'
import { useUsers } from '../../../hooks/useUsers'
import { useNavigate } from 'react-router-dom';
import { useAxiosSecure } from '../../../hooks/useAxiosSecure';
import Swal from 'sweetalert2';

export const SelectedClass = () => {
  const { currentUser } = useUsers();
  const [loading, setLoading] = useState(true); // fixed this line
  const [classes, setClasses] = useState([]);
  const [page, setPage] = useState(1);
  const itemPerPage = 5;
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  useEffect(() => {
    if (!currentUser?.email) return;

    axiosSecure.get(`/cart-item/${currentUser?.email}`)

    
      .then((res) => {
        console.log(classes); // After axiosSecure.get(...)
        setClasses(res.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [currentUser]);

  

  const handleDelete=(id) =>{

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then((result) => {
        if (result.isConfirmed) {
            axiosSecure.delete(`/delete-cart-item/${id}`).then((response) =>{
                console.log(response)
                if(response.data.deletedCount > 0){
                Swal.fire({
                    title: "Deleted!",
                    text: "Class has been deleted.",
                    icon: "success"
                  });   
                  const newClasses = classes.filter((item) =>item._id !== id);
                  setClasses(newClasses);
                }

        }).catch((error) => console.log(error))
          
        }
      });
  }

  const handlePay = (id) => {
  const item = classes.find((item) => item._id === id);
  const price = parseFloat(item?.classInfo?.price || 0);
  const taxRate = 0.01;
  const tax = price * taxRate;
  const total = price + tax;

  navigate('/dashboard/my-payments', {
    state: {
      itemId: item._id,
      price: price.toFixed(2),
      tax: tax.toFixed(2),
      total: total.toFixed(2),
      className: item.classInfo?.name,
    },
  });
};

  
  

  if (loading) {
    return <div>Loading...</div>
  }

  const paginatedData = classes.slice((page - 1) * itemPerPage, page * itemPerPage);

  return (
    <div>
      <div className='my-6 text-center'>
        <h1 className='text-4xl font-bold'>My Selected Class</h1>
      </div>

      <div className='py-8'>
        <div className='container mx-auto px-4'>
          <h2 className='text-2xl font-semibold mb-4'>Shopping cart :</h2>
          <div className='flex flex-col md:flex-row gap-4'>
            {/* Left side */}
            <div className='md:w-3/4'>

              <div className='bg-white rounded-lg shadow-md p-6 mb-4'>
                <table className='w-full'>
                  <thead>
                    <tr>
                      <th className='text-left font-semibold'>#</th>
                      <th className='text-left font-semibold'>Product</th>
                      <th className='text-left font-semibold'>Price</th>
                      <th className='text-left font-semibold'>Date</th>
                      <th className='text-left font-semibold'>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      Array.isArray(paginatedData) && paginatedData.length > 0 ? (
                        paginatedData.map((item, idx) => {
                        console.log("Rendering item:", item); // 👈 Add this to check classInfo
                          const letIdx = (page - 1) * itemPerPage + idx + 1;
                          const classData = item.classInfo;

                          return (
                            <tr key={item._id}>
                              <td className='py-4'>{letIdx}</td>
                              <td className='py-4'>
                                <div className='flex items-center'>
                                  <img src={classData?.image} alt={classData?.name} className='h-16 w-16 mr-4' />
                                  <span>{classData?.name}</span>
                                </div>
                              </td>
                              <td className='py-4'>${classData?.price || 'N/A'}</td>
                              <td className='py-4'>{new Date(item.createdAt || Date.now()).toLocaleDateString()}</td>
                              <td className='py-4 flex pt-8 gap-2'>
                                <button onClick={() => handleDelete(item._id)} className='bg-red-500 text-white px-3 py-1 cursor-pointer rounded-3xl hover:bg-red-600 font-bold'>
                                  Delete
                                </button>

                                <button onClick={() => handlePay(item._id)} className='bg-green-500 text-white px-3 py-1 rounded-3xl font-bold flex items-center hover:bg-green-600'>
                                  Pay
                                </button>
                              </td>

                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan='5' className='text-center text-2xl font-bold'>No Classes Found</td>
                        </tr>
                      )
                    }
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right side 
            <div className='md:w-1/5 fixed right-3'>
            <div className='bg-white rounded-lg shadow-md p-6'>
                <h2 className='text-lg font-semibold mb-4'>Summary</h2>
                <div className='flex justify-between mb-2'>
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className='flex justify-between mb-2'>
                    <span>Taxes</span>
                    <span>${totalTax.toFixed(2)}</span>
                </div>
                <div className='flex justify-between mb-2'>
                    <span>Extra Fees</span>
                    <span>
                        $0
                    </span>
                </div>
                <hr className='my-2'/>

                <div className='flex justify-betweenmb-2'>
                    <span className='font-semibold'>Total</span>
                    <span className='font-semibold'>${price.toFixed(2)}</span>
                </div>
                <button disabled={price<=0} onClick={() => navigate('/dashboard/user/payment', {state : {price :price,itemId : null}})} className='bg-secondary text-white py-2 px-4 rounded-lg mt-4 w-full'>
                    Checkout
                </button>
            </div>
            </div>*/}
          </div>
        </div>
      </div>
    </div>
  );
} 