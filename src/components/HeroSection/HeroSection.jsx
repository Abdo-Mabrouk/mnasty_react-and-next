"use client"
import Image from "next/image";
import Ima from "@/img/photo.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {  faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function HeroSection() {

  return (
    <>
    <div className="HeroSection min-h-screen">
      <div className="conHeroSection">
        <div className="container grid grid-cols-2  min-h-screen items-center">
          <div className=" col-span-2 lg:col-span-1  space-y-[48px]">
            <h1 className=" text-4xl lg:text-[80px] font-bold text-brand w-fit relative z-[2] before:absolute before:top-1/2 before:-translate-y-1/2 before:-end-3 before:w-full before:h-1/3 before:bg-gradient-to-r before:from-gray-400 before:to-white/0 before:rounded-sm before:-z-10">
            مـنـصـتى <span className="text-brand-green">التعليمية</span>
            </h1>
            <p className=" text-lg lg:text-[24px] font-[500] max-w-[625px]">المنصة الرقمية للتدريب والتعليم الالكترونى لعموم منسوبى وزارة الداخلية , تُعنى المنصة بالوظائف الرئيسية والفرعية للتدريب والإدارة العلمية للتدريب الاكترونى</p>
            <button className="btn flex items-center gap-5 mx-auto lg:mx-0 ">
              <p>اقرأ المزيد</p>
              <FontAwesomeIcon icon={faArrowLeft} />
            </button>
          </div>
          <div className=" col-span-2 lg:col-span-1  space-y-[48px] lg:flex justify-center hidden">
            <Image src={Ima} className="w-[600px] h-auto"/>
          </div>
      </div>
      </div>
    </div>

    </>
  )
}
