import React, { useEffect,useState } from 'react';
import useAxiosFetch from '../../../hooks/useAxiosFetch';
import { Cards } from './Cards';


const PopularClasses = () => {
    const axiosFetch=useAxiosFetch();
    const [classes,setClasses] = useState([]);
    useEffect(()=>{
        const fetchClasses=async() =>{
            const response= await axiosFetch.get('/classes');
            setClasses(response.data);
        }

        fetchClasses();
    },[axiosFetch]);


  return (
    
    <div className='md:w-[80%] mx-auto my-36'>
      <div className='mb-16'>
        <h1 className='text-5xl font-bold text-center'>Our Popular Classes</h1>
      </div>


      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 p-6'>
        {
            classes.slice(0,6).map((item,index) => (<Cards key={index} item={item}/>))
        }
      </div>



      
    </div>
  );
};

export default PopularClasses;
