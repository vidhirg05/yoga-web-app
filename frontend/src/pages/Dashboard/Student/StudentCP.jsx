import React from 'react'
import { useUsers } from '../../../hooks/useUsers'
import WelcomeImg from "../../../assets/dashboard/urban-welcome.svg";

export const StudentCP = () => {
    const {currentUser} = useUsers();
  return (
    <div className='h-screen flex justify-center items-center p-2'>
        <div >
            <div className='items-center ml-8'>
                <div >
                    <img onContextMenu={e =>e.preventDefault()} src={WelcomeImg} alt=""  className='h-[200px]' placeholder='blur'/>
                </div>
                <h1 className='text-4xl capitalize font-bold'>Hi, <span className='text-secondary items-stretch'>{currentUser?.name}!</span><br/>Welcome to your Dashboard</h1>
                <p className='text-center text-base py-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos est fugiat sit, aliquid, hic quae, quibusdam dolores </p>



            </div>
        </div>
    </div>
  )
}
