import React,{useEffect,useState} from 'react';
import useAxiosFetch from '../../hooks/useAxiosFetch';
import img from '../../assets/home/girl.jpg';


export const Instructors = () => {
  const [instructors,setInstructors]=useState([]);
      const axiosFetch=useAxiosFetch();
      useEffect(() => {
          axiosFetch.get('/instructors').then((data) => {
              setInstructors(data.data)
          }).catch((err)=>{console.log(err)})
      },[]);
  
      console.log(instructors);


  return (


    <div className='md:w-[80%] mx-auto my-36'>
              <div className='mb-16'>
                <h1 className='text-5xl font-bold text-center'>Instructors</h1>
              </div>
        
        
              {
                instructors ? <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center w-[90%] mx-auto mb-28 ">
      {
        instructors?.slice(0, 2).map((instructor, i) => (
          <div key={i} className="flex flex-col items-center dark:text-white hover:translate-y-2 duration-200 cursor-pointer shadow-md py-8 px-10 rounded-md">
            <div className="flex flex-col gap-6 md:gap-8">
              <img 
                className="rounded-full border-4 border-gray-300 h-50 w-48 mx-auto" 
                src={instructor.photoUrl || `${img}`} alt="" 
              />
              <div className="flex flex-col text-center">
                <p className="font-medium text-lg dark:text-white text-gray-800">{instructor?.instructor?.name}</p>
                <p className="text-gray-500 whitespace-nowrap">Instructor</p>
                <p className="text-gray-500 mb-4 whitespace-nowrap">Address :  {instructor?.address}</p>
                <p className="text-gray-500 mb-4 whitespace-nowrap">Email :  {instructor?.email}</p>
              </div>
            </div>
          </div>
        ))
      }
    </div>
    
                </> : <><p>No Instructor Available</p></>
              }
            </div>
  )
}
