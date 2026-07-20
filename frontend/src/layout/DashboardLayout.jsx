import React, { useState } from 'react'
import { useAuth } from '../hooks/useAuth';
import { useUsers } from '../hooks/useUsers';
import { BiHomeAlt, BiLogInCircle,BiSelectMultiple } from 'react-icons/bi';
import { FaUsers,FaHome } from 'react-icons/fa';
import { IoSchoolSharp } from 'react-icons/io5';
import { IoMdDoneAll } from 'react-icons/io';
import { BsFillPostcardFill } from 'react-icons/bs';
import { SiGoogleclassroom, SiInstructure } from 'react-icons/si';
import { TbBrandAppleArcade } from 'react-icons/tb';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import Swal from "sweetalert2";
import { MdExplore, MdPayments, MdPendingActions } from 'react-icons/md';
import Scroll from '../hooks/useScroll';
import { HashLoader } from 'react-spinners';


const adminNavItems = [


    {to:"/dashboard/admin-home", icon : <BiHomeAlt className='text-2xl'/>, label : "Dashboard Home"},
    {to:"/dashboard/manage-users", icon : <FaUsers className='text-2xl'/>, label : "Manage USers"},
    {to:"/dashboard/manage-class", icon : <BsFillPostcardFill className='text-2xl'/>, label : "Manage Class"},
    {to:"/dashboard/manage-applications", icon : <TbBrandAppleArcade className='text-2xl'/>, label : "Applications"},
]

const instructorNavItems=[


    {to:"/dashboard/instuctor-cp", icon : <FaHome className='text-2xl'/>, label : "Home"},
    {to:"/dashboard/add-users", icon : <MdExplore className='text-2xl'/>, label : "Add a class"},
    {to:"/dashboard/my-classes", icon : <IoSchoolSharp className='text-2xl'/>, label : "My Classes"},
    {to:"/dashboard/my-pending", icon : <MdPendingActions className='text-2xl'/>, label : "Pending Courses"},
    {to:"/dashboard/my-approved", icon : <IoMdDoneAll className='text-2xl'/>, label : "Approved Classes"},
]

const students = [



    {to:"/dashboard/student-cp", icon : <BiHomeAlt className='text-2xl'/>, label : "Dashboard"},
   // {to:"/dashboard/enrolled-class", icon : <SiGoogleclassroom className='text-2xl'/>, label : "My Enroll"},
    {to:"/dashboard/my-selected", icon : <BiSelectMultiple className='text-2xl'/>, label : "My Selected"},
    {to:"/dashboard/my-payments", icon : <MdPayments className='text-2xl'/>, label : "Payment History"},
   // {to:"/dashboard/apply-instructor", icon : <SiInstructure className='text-2xl'/>, label : "Apply for Instructor"},

]

export const DashboardLayout = () => {
    const[open,setOpen] = useState(true);
    const {isLoading, logout} = useAuth();
    const {currentUser} = useUsers();
    const navigate= useNavigate();
    const role = currentUser?.role;

    const handleLogOut=() =>{
        //event.preventDefault();
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, logout me!"
          }).then((result) => {
            if (result.isConfirmed) {
                logout().then(Swal.fire({
                    title: "Done!",
                    text: "You are Logged Out.",
                    icon: "success"
                  })).catch((error)=> console.log(error))
            }
            navigate("/")
          });
    }

    //const role= "user";

    if(isLoading){
        return <div className='flex justify-center items-center h-screen'>
            <HashLoader color ="#36d7b7" size={50}/>
        </div>
    }
  return (
    <div className='flex'>
        <div className={`${open ? "w-72 overflow-y-auto" : "w-[90px] overflow-auto"} bg-purple-200 h-screen p-5 md:block hidden relative duration-300`}> 

            <div className='flex gap-x items-center'>
                
                <img onClick={() => setOpen(!open)}src="/yoga-logo.png" alt="" className={`cursor-pointer h-[40px] duration-500 ${open && "rotate-[360deg]"}`}/>
                <h1 onClick={() => setOpen(!open)} className={`text-dark-primary cursor-pointer font-bold origin-left text-xl duration-200 ${!open && "scale-0"}`}>PulseYoga</h1>
            </div>

            {/* nav links */}

            {/* admin dashboard */}
            {
                role=== "admin" && <ul className='pt-6'>

                    
                    {
                        role === "admin" && adminNavItems.map((menuItem,index) => (
                            <li key={index} className='mb-2'>
                                <NavLink to={menuItem.to} 
                                className={({isActive}) =>
                                    `flex ${isActive ? "bg-red-500 text-white" : "text-[#413F44]"} duration-150 rounded-md p-2 cursor-pointer hover:bg-secondary hover:text-white font-bold text-sm items-center gap-x-4 `}>{menuItem.icon}
                                    <span className={`${!open && "hidden"} origin-left duration-200`}>{menuItem.label}</span>
                                </NavLink>
                            </li>
                        ))  
                    }
                            <li>
                                <button  onClick={()=> handleLogOut()}
                                className={
                                    `flex duration-150 rounded-md p-2 cursor-pointer hover:bg-secondary hover:text-white font-bold text-sm items-center gap-x-4 `}>
                                       <BiLogInCircle className='text-2xl'/>
                                       <span className={`${!open && "hidden"} origin-left duration-200`}>
                                        Logout
                                       </span>
                                </button>
                            </li>
                </ul>
            }

            {/* instructor dashboard */}
            {
                role=== "instructor" && <ul className='pt-6'>


                    
                    {
                        role === "instructor" && instructorNavItems.map((menuItem,index) => (
                            <li key={index} className='mb-2'>
                                <NavLink to={menuItem.to} 
                                className={({isActive}) =>
                                    `flex ${isActive ? "bg-red-500 text-white" : "text-[#413F44]"} duration-150 rounded-md p-2 cursor-pointer hover:bg-secondary hover:text-white font-bold text-sm items-center gap-x-4 `}>{menuItem.icon}
                                    <span className={`${!open && "hidden"} origin-left duration-200`}>{menuItem.label}</span>
                                </NavLink>
                            </li>
                        ))  
                    }
                            <li>
                                <button  onClick={()=> handleLogOut()}
                                className={
                                    `flex duration-150 rounded-md p-2 cursor-pointer hover:bg-secondary hover:text-white font-bold text-sm items-center gap-x-4 `}>
                                       <BiLogInCircle className='text-2xl'/>
                                       <span className={`${!open && "hidden"} origin-left duration-200`}>
                                        Logout
                                       </span>
                                </button>
                            </li>
                </ul>
            }


            {/* student dashboard */}
            {
                role=== "user" && <ul className='pt-6'>


                    
                    {
                        role === "user" && students.map((menuItem,index) => (
                            <li key={index} className='mb-2'>
                                <NavLink to={menuItem.to} 
                                className={({isActive}) =>
                                    `flex ${isActive ? "bg-red-500 text-white" : "text-[#413F44]"} duration-150 rounded-md p-2 cursor-pointer hover:bg-secondary hover:text-white font-bold text-sm items-center gap-x-4 `}>{menuItem.icon}
                                    <span className={`${!open && "hidden"} origin-left duration-200`}>{menuItem.label}</span>
                                </NavLink>
                            </li>
                        ))  
                    }
                            <li>
                                <button  onClick={()=> handleLogOut()}
                                className={
                                    `flex duration-150 rounded-md p-2 cursor-pointer hover:bg-secondary hover:text-white font-bold text-sm items-center gap-x-4 `}>
                                       <BiLogInCircle className='text-2xl'/>
                                       <span className={`${!open && "hidden"} origin-left duration-200`}>
                                        Logout
                                       </span>
                                </button>
                            </li>
                </ul>
            }

        </div>

        <div className='h-screen overflow-y-auto px-8 flex-1'>
            <Scroll/>
            <Outlet/>
        </div>
    </div>
  )
}
