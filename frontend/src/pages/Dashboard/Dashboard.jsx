import React from 'react'
import { useUsers } from '../../hooks/useUsers'
import {HashLoader } from "react-spinners";
import { DashBoardNavigate } from '../../routes/DashBoardNavigate';

export const Dashboard = () => {
    const {currentUser,isLoading} = useUsers();
    const role = currentUser?.role;

    if(isLoading){
        return <div className='flex justify-center items-center h-screen'>
            <HashLoader color ="#36d7b7" size={50}/>
        </div>
    }
  return (
    <DashBoardNavigate/>
  )
}
