"use client";
import Form from "@/components/Form/Form";
import logo from "@/img/logo1.png";
import img1 from "@/img/photo.png";
import Image from "next/image";


export default function Signin() {
  return (
    <>
    <div className="min-h-screen">
      <div className="grid grid-cols-2 items-center ">
        <div className="col-span-2 lg:col-span-1 bg-[#F5F9FC] min-h-screen flex items-center justify-center flex-col ">
          <div className=" mb-[40px] ">
            <Image src={ logo} className="w-[298px] h-auto "/>
          </div>
          <Form/>
        </div>
        <div className="Signin2 col-span-2 lg:col-span-1 flex justify-center items-center  p-0 m-0" >
            <div className="">
              <Image src={img1} className="w-[600px] h-auto object-cover mb-[40px]"/>
            </div>
        </div>
      </div>
    </div>
    </>
  )
}
