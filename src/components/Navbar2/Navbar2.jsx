"use client"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import logo from "@/img/logo1.png"
import logo1 from "@/img/icon/search.png"
import logo2 from "@/img/icon/smallcaps.png"
import logo3 from "@/img/icon/eye.png"
import logo4 from "@/img/icon/moon.png"
import logo5 from "@/img/icon/notification.png"
import Avtar from "@/img/Avtar.png"
import down from "@/img/icon/arrow-down.png"
import Image from "next/image"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"


export default function Navbar2() {
  return (
    <nav className="  fixed top-0 left-0 w-full z-50   pt-[24px] pb-[16px] bg-white" dir="rtl">
      <div className="container flex items-center justify-between">
      <div>
        <Image src={logo} className="  w-[211px] h-auto "/>
      </div>
      
      {/* Links - Desktop */}
        <div className="hidden lg:flex gap-[40px] text-lg font-medium items-center">
            <div className="flex gap-[16px] text-lg font-medium items-center">
            <div className="input w-[24px]  hover:w-75 transition-all me-8 duration-300 relative">
                <input type="search" name="" id="" placeholder="ابحث عن اسم الدوره لبتدريبيه هنا..." className="w-full form-control py-3.5" />
                <Image src={logo1} width={24} height={24} className="cursor-pointer absolute top-1/2 -translate-y-1/2 start-3 "/>
            </div>
            <Tooltip className="cursor-pointer">
                <div className="size-[56px] bg-[#F5F9FC] rounded-[8px] flex items-center justify-center">
                    <TooltipTrigger><Image src={logo2} width={24} height={24} className="cursor-pointer "/></TooltipTrigger>
                </div>                <TooltipContent side="bottom" className="bg-black text-white -mt-3.5" >
                    <p className=" ">خيارات النص</p>
                </TooltipContent>
            </Tooltip>
            <Tooltip className="cursor-pointer">
                <div className="size-[56px] bg-[#F5F9FC] rounded-[8px] flex items-center justify-center">
                    <TooltipTrigger><Image src={logo3} width={24} height={24} className="cursor-pointer "/></TooltipTrigger>
                </div>                <TooltipContent side="bottom" className="bg-black text-white -mt-3.5" >
                    <p className=" ">Add to library</p>
                </TooltipContent>
            </Tooltip>
            <Tooltip className="cursor-pointer">
                <div className="size-[56px] bg-[#F5F9FC] rounded-[8px] flex items-center justify-center">
                    <TooltipTrigger><Image src={logo4} width={24} height={24} className="cursor-pointer "/></TooltipTrigger>
                </div>                <TooltipContent side="bottom" className="bg-black text-white -mt-3.5" >
                    <p className=" "> الوضع المظلم</p>
                </TooltipContent>
            </Tooltip>
            </div>
            <div className="flex items-center gap-[16px]">
                <Tooltip className="cursor-pointer">
                    <div className="size-[56px] bg-[#F5F9FC] rounded-[8px] flex items-center justify-center">
                        <TooltipTrigger><Image src={logo5} width={24} height={24} className="cursor-pointer "/></TooltipTrigger>
                    </div>                <TooltipContent side="bottom" className="bg-black text-white -mt-3.5" >
                        <p className=" ">الاشعارات</p>
                    </TooltipContent>
                </Tooltip>
                <div className="flex items-center gap-[8px]">
                    <Image src={Avtar} width={48} height={48} className="border border-gray-300 rounded-[8px] "/>
                    <div className="">
                        <h4 className="text-[16px] text-black font-bold">اهلا مستر فواز</h4>
                        <h5 className="text-[14px] text-gray-300">المسمى الوظيفى</h5>
                    </div>
                    <Image src={down} width={24} height={24} className="cursor-pointer "/>
                </div>
            </div>
        </div>

      {/* Call To Action */}
      

      {/* Mobile Menu */}
      <Sheet className="">
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="lg:hidden bg-brand border-brand text-white size-12">
            <Menu className="size-8  " />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-6 space-y-6 bg-white  rel">
            <div className="flex flex-col  text-lg font-medium items-center">
            <div className="flex flex-col gap-[16px] ">
            <div className="input w-[24px]  hover:w-full transition-all me-8 duration-300 relative">
                <input type="search" name="" id="" placeholder="ابحث عن اسم الدوره لبتدريبيه هنا..." className="w-full form-control py-3.5" />
                <Image src={logo1} width={24} height={24} className="cursor-pointer absolute top-1/2 -translate-y-1/2 start-3 "/>
            </div>
            <Tooltip className="cursor-pointer">
                <div className="size-[56px] bg-[#F5F9FC] rounded-[8px] flex  justify-center">
                    <TooltipTrigger><Image src={logo2} width={24} height={24} className="cursor-pointer "/></TooltipTrigger>
                </div>                <TooltipContent side="left" className="bg-black text-white -mt-3.5" >
                    <p className=" ">خيارات النص</p>
                </TooltipContent>
            </Tooltip>
            <Tooltip className="cursor-pointer">
                <div className="size-[56px] bg-[#F5F9FC] rounded-[8px] flex  justify-center">
                    <TooltipTrigger><Image src={logo3} width={24} height={24} className="cursor-pointer "/></TooltipTrigger>
                </div>                <TooltipContent side="left" className="bg-black text-white -mt-3.5" >
                    <p className=" ">Add to library</p>
                </TooltipContent>
            </Tooltip>
            <Tooltip className="cursor-pointer">
                <div className="size-[56px] bg-[#F5F9FC] rounded-[8px] flex  justify-center">
                    <TooltipTrigger><Image src={logo4} width={24} height={24} className="cursor-pointer "/></TooltipTrigger>
                </div>                <TooltipContent side="left" className="bg-black text-white -mt-3.5" >
                    <p className=" "> الوضع المظلم</p>
                </TooltipContent>
            </Tooltip>
            </div>
            <div className="flex flex-col gap-[16px] mt-5">
                <Tooltip className="cursor-pointer">
                    <div className="size-[56px] bg-[#F5F9FC] rounded-[8px] flex items-center justify-center">
                        <TooltipTrigger><Image src={logo5} width={24} height={24} className="cursor-pointer "/></TooltipTrigger>
                    </div>                <TooltipContent side="left" className="bg-black text-white -mt-3.5" >
                        <p className=" ">الاشعارات</p>
                    </TooltipContent>
                </Tooltip>
                <div className="flex items-center gap-[8px] ">
                    <Image src={Avtar} width={48} height={48} className="border border-gray-300 rounded-[8px] "/>
                    <div className="">
                        <h4 className="text-[16px] text-black font-bold">اهلا مستر فواز</h4>
                        <h5 className="text-[14px] text-gray-300">المسمى الوظيفى</h5>
                    </div>
                    <Image src={down} width={24} height={24} className="cursor-pointer "/>
                </div>
            </div>
        </div>
        </SheetContent>
      </Sheet>
      </div>
    </nav>
  )}
