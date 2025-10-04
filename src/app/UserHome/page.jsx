"use client"
import Navbar2 from "@/components/Navbar2/Navbar2";
import Title from "@/components/Title/Title";
import down from "@/img/HomeCourses1.png"
import Image from "next/image"
import imgCard1 from "@/img/HomeCourses1.png";
import imgCard2 from "@/img/HomeCourses2.png";
import imgCard3 from "@/img/HomeCourses3.png";
import imgCard4 from "@/img/HomeCourses4.png";
import imgCard5 from "@/img/HomeCourses5.png";
import imgicon from "@/img/icon/medal-star.png";
import Link from "next/link";


export default function UserHome() {
  return (
    <>
        <Navbar2/>
        <div className="UserHome1  pt-30 pb-10">
            <div className=" container">
            <div className="grid grid-cols-2 gap-[260px] items-center">
                <div className="col-span-2 lg:col-span-1 space-y-[32px]">
                    <div className="flex items-center gap-3">
                        <Image src={down} width={40} height={40} className=" rounded-[8px] "/>
                        <p className="text-[14px] text-[#121A15]">اسم مقدم الدورة التدريبية</p>
                    </div>
                    <div className="space-y-[32px]">
                        <Title text={"اسم الدورة التدريبة بالكامل"}/>
                        <p className="text-[24px]">اسم الفديو بالكامل - رقم الفصل</p>
                    </div>
                    <Link href="/LecturesList">
                    <button className="btn"> متابعة التدريب</button>
                    </Link>
                </div>
                <div className="col-span-2 lg:col-span-1 bg-white rounded-[16px] overflow-hidden space-y-[32px]">
                    <Image src={down} className="w-full h-auto"/>
                    <div className="px-[24px] space-y-[32px] pb-[32px]">
                        <p className="text-[20px] font-bold">اسم الدورة التدريبة بالكامل - المستوى ان وجد</p>
                        <div className="flex items-center gap-2">
                            <div className="w-full h-[24px] rounded-[16px] bg-[#F2F2F2]">
                                <span className="w-[70%] h-full block bg-brand rounded-[16px]"></span>
                            </div>
                            <p className="text-[33px] text-brand">72%</p>
                        </div>
                    </div>

                </div>
            </div>

        </div>
        </div>
            <div className=" container py-[56px] bg-[#F5F9FC]  ">
            <div className="">
                <Title text={" الدورات الحالية"}/>
            </div>
            <div className="grid grid-cols-6 gap-[20px] pt-[32px]   ">
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course " className="space-y-[32px]">
                        <Image src={imgCard1} className="w-full h-auto"/>
                        <div className="text px-[20px] space-y-[32px]">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard1} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> فرج بن علي خزندار</p>
                            </div>
                            <h2 className="text-[18px] font-bold ">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                            <div className="flex items-center gap-2">
                                <div className="w-full h-[24px] rounded-[16px] bg-[#F2F2F2]">
                                    <span className="w-[70%] h-full block bg-[#CCC] rounded-[16px]"></span>
                                </div>
                                <p className="text-[33px] text-brand">72%</p>
                            </div>
                        </div>
                    </Link>
                    
                </div>
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course " className="space-y-[32px]">
                        <Image src={imgCard2} className="w-full h-auto"/>
                        <div className="text px-[20px] space-y-[32px]">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard2} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> فرج بن علي خزندار</p>
                            </div>
                            <h2 className="text-[18px] font-bold ">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                            <div className="flex items-center gap-2">
                                <div className="w-full h-[24px] rounded-[16px] bg-[#F2F2F2]">
                                    <span className="w-[70%] h-full block bg-[#CCC] rounded-[16px]"></span>
                                </div>
                                <p className="text-[33px] text-brand">72%</p>
                            </div>
                        </div>
                    </Link>
                    
                </div>
            </div>
            <div className="grid grid-cols-6 gap-[20px] pt-[32px]   ">
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course " className="space-y-[32px]">
                        <Image src={imgCard2} className="w-full h-auto"/>
                        <div className="text px-[20px] space-y-[32px]">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard2} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> فرج بن علي خزندار</p>
                            </div>
                            <h2 className="text-[18px] font-bold ">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                            <div className="flex items-center gap-2">
                                <button className="btn w-full bg-[#F5F9FC] border-[#F5F9FC] text-black hover:text-white hover:bg-black hover:border-black">تقييم الدورة</button>
                                <button className="btn w-full bg-white text-brand border-brand  hover:bg-brand hover:text-white flex items-center justify-center gap-2 ">  <span><Image src={imgicon} width={24} height={24} /></span>الشهادة </button>
                            </div>
                        </div>
                    </Link>   
                </div>
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course " className="space-y-[32px]">
                        <Image src={imgCard3} className="w-full h-auto"/>
                        <div className="text px-[20px] space-y-[32px]">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard3} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> فرج بن علي خزندار</p>
                            </div>
                            <h2 className="text-[18px] font-bold ">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                            <div className="flex items-center gap-2">
                                <button className="btn w-full bg-[#F5F9FC] border-[#F5F9FC] text-black hover:text-white hover:bg-black hover:border-black">تقييم الدورة</button>
                                <button className="btn w-full bg-white text-brand border-brand  hover:bg-brand hover:text-white flex items-center justify-center gap-2 ">  <span><Image src={imgicon} width={24} height={24} /></span>الشهادة </button>
                            </div>
                        </div>
                    </Link>   
                </div>
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course " className="space-y-[32px]">
                        <Image src={imgCard1} className="w-full h-auto"/>
                        <div className="text px-[20px] space-y-[32px]">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard1} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> فرج بن علي خزندار</p>
                            </div>
                            <h2 className="text-[18px] font-bold ">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                            <div className="flex items-center gap-2">
                                <button className="btn w-full bg-[#F5F9FC] border-[#F5F9FC] text-black hover:text-white hover:bg-black hover:border-black">تقييم الدورة</button>
                                <button className="btn w-full bg-white text-brand border-brand  hover:bg-brand hover:text-white flex items-center justify-center gap-2 ">  <span><Image src={imgicon} width={24} height={24} /></span>الشهادة </button>
                            </div>
                        </div>
                    </Link>   
                </div>
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course " className="space-y-[32px]">
                        <Image src={imgCard4} className="w-full h-auto"/>
                        <div className="text px-[20px] space-y-[32px]">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard4} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> فرج بن علي خزندار</p>
                            </div>
                            <h2 className="text-[18px] font-bold ">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                            <div className="flex items-center gap-2">
                                <button className="btn w-full bg-[#F5F9FC] border-[#F5F9FC] text-black hover:text-white hover:bg-black hover:border-black">تقييم الدورة</button>
                                <button className="btn w-full bg-white text-brand border-brand  hover:bg-brand hover:text-white flex items-center justify-center gap-2 ">  <span><Image src={imgicon} width={24} height={24} /></span>الشهادة </button>
                            </div>
                        </div>
                    </Link>   
                </div>
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course " className="space-y-[32px]">
                        <Image src={imgCard5} className="w-full h-auto"/>
                        <div className="text px-[20px] space-y-[32px]">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard5} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> فرج بن علي خزندار</p>
                            </div>
                            <h2 className="text-[18px] font-bold ">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                            <div className="flex items-center gap-2">
                                <button className="btn w-full bg-[#F5F9FC] border-[#F5F9FC] text-black hover:text-white hover:bg-black hover:border-black">تقييم الدورة</button>
                                <button className="btn w-full bg-white text-brand border-brand  hover:bg-brand hover:text-white flex items-center justify-center gap-2 ">  <span><Image src={imgicon} width={24} height={24} /></span>الشهادة </button>
                            </div>
                        </div>
                    </Link>   
                </div>
            </div>
        </div>
    </>
  )
}
