"use client";
import Title from "../Title/Title";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import img1 from "@/img/HomePart31.png";
import img2 from "@/img/HomePart32.png";
import img3 from "@/img/HomePart33.png";
import img4 from "@/img/HomePart34.png";
import img5 from "@/img/HomePart35.png";
import img6 from "@/img/HomePart36.png";
import Image from "next/image";
export default function HomePart3() {
  return (
    <>
    <div className=" my-15 space-y-[72px]">
        <div className=" container space-y-[32px]">
            <Title text={"منصتى موثوقة من قبل الجهات الحكومية المختلفة"}/>
            <p className="text-[20px] text-[#979998] ">نفخر بثقة الجهات الحكومية السعودية من خلال تدريب الموظفين وصقل مهارتهم وتطويرها بما يتناسب مع احتياجات الاسواق الحديثة</p>
        </div>
        <div className="px-[32px]">
            <Swiper slidesPerView={6} spaceBetween={30} pagination={{clickable: true,}} modules={[Pagination]}  breakpoints={{
    0: {
      slidesPerView: 2, // الموبايل (شاشات صغيرة)
    },
    640: {
      slidesPerView: 3, // التابلت (من أول 640px)
    },
    1024: {
      slidesPerView: 6, // الديسكتوب (من أول 1024px)
    },
  }} className="mySwiper">
                <SwiperSlide>
                    <Image src={img1} width={150} height={150} className="grayscale hover:grayscale-0  "/> 
                </SwiperSlide>
                <SwiperSlide>
                    <Image src={img2} width={150} height={150} className="grayscale hover:grayscale-0  "/> 
                </SwiperSlide>
                <SwiperSlide>
                    <Image src={img3} width={150} height={150} className="grayscale hover:grayscale-0  "/> 
                </SwiperSlide>
                <SwiperSlide>
                    <Image src={img4} width={150} height={150} className="grayscale hover:grayscale-0  "/> 
                </SwiperSlide>
                <SwiperSlide>
                    <Image src={img5} width={150} height={150} className="grayscale hover:grayscale-0  "/> 
                </SwiperSlide>
                <SwiperSlide>
                    <Image src={img6} width={150} height={150} className="grayscale hover:grayscale-0  "/> 
                </SwiperSlide>
                <SwiperSlide>
                    <Image src={img1} width={150} height={150} className="grayscale hover:grayscale-0  "/> 
                </SwiperSlide>
                <SwiperSlide>
                    <Image src={img2} width={150} height={150} className="grayscale hover:grayscale-0  "/> 
                </SwiperSlide>
                <SwiperSlide>
                    <Image src={img3} width={150} height={150} className="grayscale hover:grayscale-0  "/> 
                </SwiperSlide>
                <SwiperSlide>
                    <Image src={img4} width={150} height={150} className="grayscale hover:grayscale-0  "/> 
                </SwiperSlide>
                <SwiperSlide>
                    <Image src={img5} width={150} height={150} className="grayscale hover:grayscale-0  "/> 
                </SwiperSlide>
                <SwiperSlide>
                    <Image src={img6} width={150} height={150} className="grayscale hover:grayscale-0  "/> 
                </SwiperSlide>

            </Swiper>
        </div>
    </div>
    
    </>
  )
}
