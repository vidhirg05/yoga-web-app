import React, { useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import { useUsers } from '../../hooks/useUsers';
import useAxiosFetch from '../../hooks/useAxiosFetch';
import { useAxiosSecure } from '../../hooks/useAxiosSecure';

import { DialogActions } from '@mui/material';
import {BiTime} from "react-icons/bi"
import { FaLanguage, FaLevelUpAlt,FaUser,FaUsers,FaFacebook,
    FaTwitter,FaInstagram,FaYoutube
 } from 'react-icons/fa';
import {GiClassicalKnowledge} from "react-icons/gi"
import { MdBookOnline } from 'react-icons/md';
import bannerImg1 from "../../assets/home/banner-1.jpg";

export const SingleClass = () => {
    const course = useLoaderData();
    //console.log(course)
    const {currentUser} = useUsers();
    //console.log(currentUser?.role);
    const role = currentUser?.role;

    const [enrolledClasses,setEnrolledClasses]=useState([]);
    const axiosFetch=useAxiosFetch();
    const axiosSecure=useAxiosSecure();
    

     const handleSelect = async (id) => {
        if (!currentUser) {
          return alert("Please LogIn First");
        }
      
        try {
          const [enrolledRes, cartRes] = await Promise.all([
            axiosSecure.get(`/enrolled-classes/${currentUser.email}`),
            axiosSecure.get(`/cart-item/${id}?email=${currentUser.email}`)
          ]);
      
          const enrolled = enrolledRes.data || [];
          const cartItem = cartRes.data;
      
          if (cartItem?.classId === id) {
            return alert("Already Selected!");
          } else if (enrolled.find(item => item.Classes._id === id)) {
            return alert("Already Enrolled!");
          } else {
            const data = {
              classId: id,
              userMail: currentUser.email,
              date: new Date()
            };
      
            
              axiosSecure.post('/add-to-cart', data).then(res => {
                alert("Added to cart");
                console.log(res.data); // ✅ This logs the acknowledgment
                return res;
              }),
              {
                pending: 'Selecting...',
                success: 'Selected Successfully!',
                error: {
                  render({ data }) {
                    return `Error: ${data.message}`;
                  }
                }
              }
            
          }
        } catch (error) {
          console.error(error);
          toast.error("Something went wrong");
        }
      };


    return (
        <div className="font-gilroy font-medium text-gray-800 dark:text-white w-[90%] mx-auto mt-10">
    
          {/* Header / Breadcrumb */}
          <div className="bg-blue-300 py-20 mt-20 bg-cover bg-center bg-no-repeat rounded-lg">
            <div className="container text-center">
              <h2 className="text-3xl font-bold text-white">Course Details</h2>
            </div>
          </div>
    
          {/* Course Layout */}
          <div className="mt-12">
            <div className="container grid lg:grid-cols-12 gap-10">

              {/* Left Side */}
              <div className="lg:col-span-8 col-span-12">
                <div className="single-course-details">
                  <div className="h-[350px] lg:h-[470px] mb-6">
                    <img
                      src={course?.image}
                      alt={course?.name}
                      className="rounded-md object-cover w-full h-full"
                    />
                  </div>
    
                  <h2 className="text-2xl font-semibold mb-4">{course?.name}</h2>
    
                  {/* Instructor & Metadata */}
                  <div className="sm:flex items-center gap-8 mt-4 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-3">
                      <img
                        src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                        alt="Trainer"
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <span>
                        Trainer: <span className="text-black dark:text-white font-medium">{course?.instructorName}</span>
                      </span>
                    </div>
    
                    <div>
                      Last Update:{" "}
                      <span className="text-black dark:text-white ml-1">
                        {new Date(course?.submitted).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
    
                  {/* Tabs */}
                  <div className="mt-10">
                    <div className="flex flex-wrap gap-6 text-lg font-medium border-b pb-2">
                      <button className="text-blue-600 border-b-2 border-blue-600">Overview</button>
                      <button>Curriculum</button>
                      <button>Instructor</button>
                      <button>Reviews</button>
                    </div>
    
                    {/* Overview Content */}
                    <div className="mt-6">
                      <h3 className="text-xl font-semibold mb-3">Course Description</h3>
                      <p className="text-gray-700 dark:text-gray-300 mb-6">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor id quis mollitia perspiciatis unde, est sed molestiae ullam praesentium quia iste a temporibus provident reprehenderit dolorum facilis! Ut, similique eius.
                      </p>
    
                      {/* What You'll Learn */}
                      <div className="bg-gray-100 dark:bg-indigo-500 rounded-md p-6 mb-8 space-y-4">
                        <h4 className="text-lg font-semibold">What will you learn?</h4>
                        <ul className="grid sm:grid-cols-2 gap-4">
                          {Array(4).fill("Learn how perspective works and how to incorporate your art").map((text, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <img src="/correct-mark.png" alt="" className="w-5 h-5 mt-1" />
                              <span>{text}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
    
                      {/* Requirements or Tools */}
                      <div className="mt-6">
                        <h4 className="text-xl font-semibold mb-4">Requirements / Tools</h4>
                        <div className="grid lg:grid-cols-3 sm:grid-cols-2 gap-4">
                          {["Computer / Mobile", "Paper & Pencil", "Internet Connect"].map((item, idx) => (
                            <div key={idx} className="bg-white rounded shadow-md p-4 flex items-center gap-3">
                              <img src="/logo.png" alt="" className="w-8 h-8" />
                              <span className="text-gray-800">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
    
                    {/* Curriculum */}
                    <div className="mt-12">
                      <h3 className="text-xl font-semibold mb-4">Lesson Plan</h3>
                      <p className="text-gray-700 dark:text-gray-300 mb-4">
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Numquam iure sed quisquam voluptatem...
                      </p>
    
                      <div className="bg-gray-100 dark:bg-indigo-500 rounded-md p-6 mb-6">
                        <h4 className="text-lg font-semibold">This course is for beginners</h4>
                      </div>
    
                      <div>
                        <h4 className="text-lg font-semibold mb-2">What will you learn?</h4>
                        <p className="text-gray-700 dark:text-gray-300">
                          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil quas molestiae...
                        </p>
                      </div>
                    </div>
    
                  </div>
                </div>
              </div>
    
              {/* Right Side (Optional sidebar, enroll button, etc.) */}
              <div className="lg:col-span-4 col-span-12">

                {/* Right Sidebar */}
<div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
  {/* Course Thumbnail */}
  <div className="relative mb-4">
    <img
      src={course?.image}
      alt={course?.name}
      className="w-full h-48 object-cover rounded-md"
    />
    {/* Play button overlay (optional) */}
    <div className="absolute inset-0 flex items-center justify-center">
      <button className="bg-white bg-opacity-80 p-2 rounded-full shadow">
        <svg className="w-6 h-6 text-gray-700" fill="currentColor" viewBox="0 0 20 20">
          <path d="M6 4l10 6-10 6V4z" />
        </svg>
      </button>
    </div>
  </div>

  {/* Price and Enroll Button */}
  <p className="text-xl font-bold text-gray-900 dark:text-white mb-4">${course?.price || "50"}</p>
  <button  onClick={() => handleSelect(course._id)} title={role==='admin' || role==='instructor' ? 'Instructor / Admin cannot be able to select' ? course.availableSeats<1 : 'No seats available' : 'You can select this classes'} disabled={role==='admin' || role==='instructor' || course.availableSeats<1}
  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded mb-6 font-semibold">
    Enroll Now
  </button>

  {/* Info List */}
  <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
    <li className="flex justify-between border-b pb-1">
      <span className="font-medium flex items-center gap-2">
        <FaUser /> Instructor
      </span>
      <span>{course?.instructorName}</span>
    </li>
    <li className="flex justify-between border-b pb-1">
      <span className="font-medium flex items-center gap-2">
        <MdBookOnline /> Lectures
      </span>
      <span>{course?.lectures || 23}</span>
    </li>
    <li className="flex justify-between border-b pb-1">
      <span className="font-medium flex items-center gap-2">
        <BiTime /> Duration
      </span>
      <span>{course?.duration || "2Hr 36Minutes"}</span>
    </li>
    <li className="flex justify-between border-b pb-1">
      <span className="font-medium flex items-center gap-2">
        <FaUsers /> Enrolled
      </span>
      <span>{course?.totalEnrolled}</span>
    </li>

    <li className="flex justify-between border-b pb-1">
      <span className="font-medium flex items-center gap-2">
        <FaUsers /> Available Seats
      </span>
      <span>{course?.availableSeats}</span>
    </li>

    <li className="flex justify-between border-b pb-1">
      <span className="font-medium flex items-center gap-2">
        <FaLevelUpAlt /> Course level
      </span>
      <span>{course?.level || "Intermediate"}</span>
    </li>
    <li className="flex justify-between">
      <span className="font-medium flex items-center gap-2">
        <FaLanguage /> Language
      </span>
      <span>{course?.language || "English"}</span>
    </li>
  </ul>
</div>
{/* Share On */}
<div className="mt-6">
  <p className="font-semibold text-gray-900 dark:text-white mb-2">Share On:</p>
  <div className="flex gap-3">
    <a href="#" className="text-blue-600 hover:text-blue-800"><FaFacebook /></a>
    <a href="#" className="text-blue-400 hover:text-blue-600"><FaTwitter /></a>
    <a href="#" className="text-pink-600 hover:text-pink-800"><FaInstagram /></a>
    <a href="#" className="text-red-600 hover:text-red-800"><FaYoutube /></a>
  </div>
</div>

{/* Related Courses 
<div className="mt-8">
  <p className="font-semibold text-gray-900 dark:text-white mb-4">Related Courses</p>
  <div className="space-y-4">
    {[1, 2, 3].map((item, idx) => (
      <div key={idx} className="flex items-center gap-3 border-b pb-2">
        <img
          src="/path/to/related-course.jpg" // Replace with actual image or dynamic course image
          alt="Related Course"
          className="w-14 h-14 object-cover rounded"
        />
        <div>
          <p className="text-sm font-medium text-gray-800 dark:text-gray-100">Greatest Passion In...</p>
          <p className="text-blue-600 text-sm font-semibold">$38.00</p>
        </div>
      </div>
    ))}
  </div>
</div>*/}

              </div>
            </div>
          </div>
        </div>
      );
    };