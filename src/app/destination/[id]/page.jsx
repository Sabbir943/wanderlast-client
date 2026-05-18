import { Button } from "@heroui/react";
import Image from "next/image";
import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { MdModeEdit } from "react-icons/md";
import EditDestin from "@/component/EditDestin";
import { DeleteModal } from "@/component/DeleteModal";
import BookingCard from "@/component/BookingCard";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const DetailsPage = async ({ params }) => {
  const { id } =await params;
  const {token}=await auth.api.getToken({
    headers:await headers()
  })
  

  const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/destination/${id}`,{
    headers:{
      authorization:`Bearer ${token}`
    }
  });

  const data = await res.json();
    if (!data) {
    return <h1>No Destination Found</h1>;
  }

  return (
    <div className="w-11/12 md:w-8/12 mx-auto py-10">

     <div className="flex justify-end items-center gap-2 my-3">

      <EditDestin data={data} />
      <DeleteModal data={data}/>
     </div>
      <Image
        src={data.imageUrl}
        height={500}
        width={1000}
        alt={data.destinationName}
        className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
      />

      {/* TITLE SECTION */}
      <div className="flex justify-between">
        <div >

      <div className="mt-6">
        <h2 className="flex items-center gap-2 text-gray-600">
          <FaMapMarkerAlt className="text-red-500" />
          {data.country}
        </h2>

        <h1 className="text-3xl md:text-4xl font-bold mt-2">
          {data.destinationName}
        </h1>

        <div className="flex flex-wrap items-center gap-6 mt-4 text-gray-700 font-semibold">
          <p className="text-xl text-blue-600">${data.priceUSD}</p>

          <p className="flex items-center gap-2">
            <SlCalender />
            {data.duration}
          </p>
        </div>
      </div>

      {/* DESCRIPTION */}
      <div className="mt-8">
        <h3 className="text-xl font-bold mb-3">Overview</h3>
        <p className="text-gray-600 leading-relaxed w-1/2">
          {data.description}
        </p>
      </div>

    
      </div>
       <BookingCard data={data}/>
      </div>
      

       

      {/* HIGHLIGHT SECTION (FIXED & RELEVANT) */}
      <section className="mt-12 border rounded-2xl p-6 md:p-10 bg-gray-50">
        <span className="text-blue-600 font-semibold uppercase tracking-wider">
          Why Visit This Place
        </span>

        <h2 className="text-2xl md:text-3xl font-bold mt-3">
          Experience the Best of {data.country}
        </h2>

        <div className="mt-8 space-y-6">

          <div className="flex gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-blue-100 text-blue-600 rounded-xl">
              ✓
            </div>
            <div>
              <h4 className="font-semibold">Beautiful Locations</h4>
              <p className="text-gray-600 text-sm">
                Explore stunning natural and cultural attractions.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-green-100 text-green-600 rounded-xl">
              ★
            </div>
            <div>
              <h4 className="font-semibold">Memorable Experience</h4>
              <p className="text-gray-600 text-sm">
                Enjoy unforgettable travel moments with comfort.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-purple-100 text-purple-600 rounded-xl">
              ⚡
            </div>
            <div>
              <h4 className="font-semibold">Easy Booking</h4>
              <p className="text-gray-600 text-sm">
                Simple and fast reservation process.
              </p>
            </div>
          </div>

        </div>

        <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
          Book Now
        </button>
      </section>

    </div>
  );
};

export default DetailsPage;