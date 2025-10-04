import Navbar from "@/components/Navbar/Navbar";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Title from "@/components/Title/Title";
import imgCard1 from "@/img/HomeCourses1.png";
import imgCard2 from "@/img/HomeCourses2.png";
import imgCard3 from "@/img/HomeCourses3.png";
import imgCard4 from "@/img/HomeCourses4.png";
import imgCard5 from "@/img/HomeCourses5.png";
import imgCard6 from "@/img/HomeCourses6.png";
import imgicon from "@/img/icon/clock.png";
import Image from "next/image";
import Link from "next/link";


export default function AllCourse() {
  return (
    <>
    <Navbar/>
    <div className="Course flex items-center">
      <div className="Course2 container pt-50 pb-20">
        <div className="flex items-center gap-5">
          <div className="size-[52px]  bg-brand flex justify-center items-center rounded-xl">
          <FontAwesomeIcon icon={faChevronRight} className="text-[20px] text-white" />
          </div>
          <h2 className="text-[47px] font-bold text-white w-fit relative z-[2] before:absolute before:top-1/2 before:-translate-y-1/2 before:-end-3 before:w-full before:h-1/3 before:bg-gradient-to-r before:from-white/50 before:to-white/0 before:rounded-sm before:-z-10">جميع الدورات التدريبة</h2>
        </div>
      </div>
    </div>
    <div className=" bg-[#F5F9FC] py-10">
        <div className=" container ">
            <div className="flex items-center justify-between">
                <Title text={" تصنيف 1"}/>
            </div>
            <div className="grid grid-cols-6 gap-[20px] pt-[32px]   ">
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course">
                    <Image src={imgCard1} className="w-full h-auto"/>
                    <div className="text px-[24px] space-y-[24px]">
                        <h2 className="text-[20px] font-bold text-center pt-[32px]">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                        <div className="flex flex-col gap-3 lg:flex-row lg:gap-0 items-center justify-between">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard1} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> فرج بن علي خزندار</p>
                            </div>
                            <div className="flex items-center gap-[8px]">
                                <Image src={imgicon} width={20} height={20}/>
                                <p className="text-[14px] text-[#646665]">ساعتان و 15 دقيقة</p>
                                
                            </div>
                        </div>
                    </div>
                    </Link>
                    
                </div>
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course">
                    <Image src={imgCard2} className="w-full h-auto"/>
                    <div className="text px-[24px] space-y-[24px]">
                        <h2 className="text-[20px] font-bold text-center pt-[32px]">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                        <div className="flex flex-col gap-3 lg:flex-row lg:gap-0 items-center justify-between">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard2} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> عيسى هادي الخالدي</p>
                            </div>
                            <div className="flex items-center gap-[8px]">
                                <Image src={imgicon} width={20} height={20}/>
                                <p className="text-[14px] text-[#646665]">ساعتان و 15 دقيقة</p>
                                
                            </div>
                        </div>
                    </div>
                    </Link>

                </div>
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course">
                    <Image src={imgCard3} className="w-full h-auto"/>
                    <div className="text px-[24px] space-y-[24px]">
                        <h2 className="text-[20px] font-bold text-center pt-[32px]">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                        <div className="flex flex-col gap-3 lg:flex-row lg:gap-0 items-center justify-between">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard3} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> إياد صالح آل ماكر</p>
                            </div>
                            <div className="flex items-center gap-[8px]">
                                <Image src={imgicon} width={20} height={20}/>
                                <p className="text-[14px] text-[#646665]">ساعتان و 15 دقيقة</p>
                                
                            </div>
                        </div>
                    </div>
                    </Link>

                </div>
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                                        <Link href="/Course">
                                        <Image src={imgCard4} className="w-full h-auto"/>
                    <div className="text px-[24px] space-y-[24px]">
                        <h2 className="text-[20px] font-bold text-center pt-[32px]">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                        <div className="flex flex-col gap-3 lg:flex-row lg:gap-0 items-center justify-between">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard4} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> سعيد ال سعد الرشيد</p>
                            </div>
                            <div className="flex items-center gap-[8px]">
                                <Image src={imgicon} width={20} height={20}/>
                                <p className="text-[14px] text-[#646665]">ساعتان و 15 دقيقة</p>
                                
                            </div>
                        </div>
                    </div>
                                        </Link>

                </div>
            </div>
        </div>
    </div>
    <div className=" bg-[#F5F9FC] py-10">
        <div className=" container ">
            <div className="flex items-center justify-between">
                <Title text={" تصنيف 2"}/>
            </div>
            <div className="grid grid-cols-6 gap-[20px] pt-[32px]   ">
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course">
                    <Image src={imgCard1} className="w-full h-auto"/>
                    <div className="text px-[24px] space-y-[24px]">
                        <h2 className="text-[20px] font-bold text-center pt-[32px]">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                        <div className="flex flex-col gap-3 lg:flex-row lg:gap-0 items-center justify-between">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard1} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> فرج بن علي خزندار</p>
                            </div>
                            <div className="flex items-center gap-[8px]">
                                <Image src={imgicon} width={20} height={20}/>
                                <p className="text-[14px] text-[#646665]">ساعتان و 15 دقيقة</p>
                                
                            </div>
                        </div>
                    </div>
                    </Link>
                    
                </div>
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course">
                    <Image src={imgCard2} className="w-full h-auto"/>
                    <div className="text px-[24px] space-y-[24px]">
                        <h2 className="text-[20px] font-bold text-center pt-[32px]">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                        <div className="flex flex-col gap-3 lg:flex-row lg:gap-0 items-center justify-between">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard2} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> عيسى هادي الخالدي</p>
                            </div>
                            <div className="flex items-center gap-[8px]">
                                <Image src={imgicon} width={20} height={20}/>
                                <p className="text-[14px] text-[#646665]">ساعتان و 15 دقيقة</p>
                                
                            </div>
                        </div>
                    </div>
                    </Link>

                </div>
                <div className="col-span-6 md:col-span-3 lg:col-span-2 bg-white rounded-[16px] overflow-hidden pb-[24px] border-2 border-transparent hover:border-brand hover:text-brand hover:shadow-xl">
                    <Link href="/Course">
                    <Image src={imgCard3} className="w-full h-auto"/>
                    <div className="text px-[24px] space-y-[24px]">
                        <h2 className="text-[20px] font-bold text-center pt-[32px]">اسم الدورة التدريبة بالكامل - المستوى ان وجد</h2>
                        <div className="flex flex-col gap-3 lg:flex-row lg:gap-0 items-center justify-between">
                            <div className=" flex items-center gap-[8px] ">
                                <Image src={imgCard3} width={40} height={40} className=" rounded-[8px] shrink-0"/>
                                <p className="text-[14px] text-[#646665]"> إياد صالح آل ماكر</p>
                            </div>
                            <div className="flex items-center gap-[8px]">
                                <Image src={imgicon} width={20} height={20}/>
                                <p className="text-[14px] text-[#646665]">ساعتان و 15 دقيقة</p>
                                
                            </div>
                        </div>
                    </div>
                    </Link>

                </div>

            </div>
        </div>
    </div>
    </>
  )
}
