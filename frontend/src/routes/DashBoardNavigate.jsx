import React from 'react'
import { useUsers } from '../hooks/useUsers'
import { Navigate } from 'react-router-dom';
import { HashLoader } from 'react-spinners';

export const DashBoardNavigate = () => {
    const {currentUser,isLoading} = useUsers();
    const role = currentUser?.role;
    if(isLoading){
        return <div>Loading...</div>
    }
    
    if(role === 'admin') return <Navigate to="/dashboard/admin-home" replace/>
    if(role === 'instructor') return <Navigate to="/dashboard/instructor-cp" replace/>
    if(role === 'user') return <Navigate to="/dashboard/student-cp" replace/>
}
