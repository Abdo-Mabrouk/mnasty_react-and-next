"use client";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {  faFacebook,  faLinkedinIn, faSnapchat,  faXTwitter, faYoutube } from "@fortawesome/free-brands-svg-icons"
import Image from "next/image"
import logo from "@/img/logo2.png"
import icon1 from "@/img/icon/call-calling.png"
import icon2 from "@/img/icon/sms2.png"
import icon3 from "@/img/icon/location.png"
import { faLocationDot, faPhoneVolume } from "@fortawesome/free-solid-svg-icons"
import { faEnvelope } from "@fortawesome/free-regular-svg-icons"
import { usePathname } from "next/navigation"
import Link from "next/link";
function Footar() {
    const pathname = usePathname();
    const isActive = pathname.includes("AllCourse") || pathname.includes("Course");
    
    return (
        <>
            <div className="" >
                <footer className="footer py-[64px]"  >
                <div className="container  grid grid-cols-12 gap-[131px] items-center">
                    <div className="lg:col-span-5 md:col-span-12 col-span-12 space-y-5">
                        <div className="flex flex-col p-3 justify-center items-start gap-10">
                        <Image src={logo} className=" w-[302px] h-auto"/>
                        <div className="text-white space-y-10">
                            <p className=" text-[19px] font-[400]"> منصتى التعليمية هى منصة رقمية للتدريب والتعليم الالكترونى لعموم منسوبى وزارة الداخلية , تُعنى المنصة بالوظائف الرئيسية والفرعية للتدريب والإدارة العلمية للتدريب الاكترونى</p>
                            <ul className="flex justify-start items-center gap-[18px] ">
                                <li><a href="#" className=" size-[56px] text-white border-[1px] border-white rounded-[8px] flex justify-center items-center hover:bg-brand hover:border-brand hover:transition-colors duration-400"><FontAwesomeIcon icon={faSnapchat} className="  text-lg md:text-[24px]" /></a></li>
                                <li><a href="#" className=" size-[56px] text-white border-[1px] border-white rounded-[8px] flex justify-center items-center hover:bg-brand hover:border-brand hover:transition-colors duration-400"><FontAwesomeIcon icon={faFacebook} className=" text-lg md:text-[24px]"/></a></li>
                                <li><a href="#" className=" size-[56px] text-white border-[1px] border-white rounded-[8px] flex justify-center items-center hover:bg-brand hover:border-brand hover:transition-colors duration-400"><FontAwesomeIcon icon={faLinkedinIn} className="   text-lg md:text-[24px]"/></a></li>
                                <li><a href="#" className=" size-[56px] text-white border-[1px] border-white rounded-[8px] flex justify-center items-center hover:bg-brand hover:border-brand hover:transition-colors duration-400"><FontAwesomeIcon icon={faXTwitter} className=" text-lg md:text-[24px]"/></a></li>
                                <li><a href="#" className=" size-[56px] text-white border-[1px] border-white rounded-[8px] flex justify-center items-center hover:bg-brand hover:border-brand hover:transition-colors duration-400"><FontAwesomeIcon icon={faYoutube} className="   text-lg md:text-[24px]"/></a></li>
                            </ul>
                        </div>
                        </div>
                    </div>
                    <div className="lg:col-span-3 md:col-span-6 col-span-12 space-y-5 ">
                        <p className="text-white text-[33px] mb-[48px] font-[500] w-fit relative z-[2]
                        before:absolute before:top-1/2 before:-translate-y-1/2 before:-end-3 before:w-full before:h-4 
                        before:bg-gradient-to-r before:from-brand before:to-white/0 before:rounded-sm before:-z-10">
                        روابط مختصره
                        </p> 
                        <div className="flex flex-col gap-[24px] ">
                            <Link href="/" className={ pathname === "/" ? " text-[19px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[19px] font-semibold text-white"}>الرئيسية</Link>
                            <DropdownMenu className="relative">
                                <DropdownMenuTrigger asChild>
                                    <button className={`flex items-center gap-1 text-[19px] font-semibold ${isActive ? "text-brand-green" : "text-white"} hover:text-brand-green`}>
                                    الدورات التدريبية
                                    <ChevronDown className="w-4 h-4 rotate-90" />
                                    </button>
                                </DropdownMenuTrigger>
                                    <DropdownMenuContent align="start" className="w-fit border-white absolute -top-13 ">
                                        <DropdownMenuItem >
                                        <Link className={ pathname === "/Course" ? " text-[16px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[16px] font-semibold text-white"} href="/Course"> دوراتي</Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem>
                                        <Link href="/AllCourse" className={ pathname === "/AllCourse" ? " text-[16px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[16px] font-semibold text-white"}> جميع الدورات</Link>
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                            </DropdownMenu>
                            <Link href="/About" className={ pathname === "/About" ? " text-[19px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[19px] font-semibold text-white"}> عن المنصة</Link>
                            <Link href="/ContactUs" className={ pathname === "/ContactUs" ? " text-[19px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[19px] font-semibold text-white"}> تواصل معنا</Link>
                        </div>
                    </div>
                    <div className="lg:col-span-4 md:col-span-6 col-span-12 space-y-5 text-2xl md:text-start text-black">
                                                <p className="text-white text-[33px] mb-[48px] font-[500] w-fit relative z-[2]
                        before:absolute before:top-1/2 before:-translate-y-1/2 before:-end-3 before:w-full before:h-4 
                        before:bg-gradient-to-r before:from-brand before:to-white/0 before:rounded-sm before:-z-10">
                         طرق التواصل
                        </p> 
                        <ul className=" space-y-10">
                            <li> <a className=" flex items-center gap-5 text-[16px] text-white " ><Image src={icon1} width={30} height={30}/>+2011122334455 </a></li>
                            <li> <a className=" flex items-center gap-5 text-[16px] text-white " ><Image src={icon2} width={30} height={30}/>  emile@gmile.com </a></li>
                            <li> <a className=" flex items-center gap-5 text-[16px] text-white " ><Image src={icon3} width={60} height={30}/>  هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى </a></li>
                        </ul>
                    </div>
                </div>
                <div className="container mx-auto pt-[32px] text-white mt-[40px] border-t-4 border-white flex flex-col gap-5 lg:flex-row justify-between items-center">
                    <p className="text-[14px] "> جميع الحقوق محفوظة لـ وزارة الداخلية، المملكة العربية السعودية   &copy; {new Date().getFullYear()}  - 1445هـ</p>
                    <div className="flex items-center gap-[48px] text-[14px]">
                        <p className="text-[14px] text-white">شروط الاستخدام</p>
                        <p className="text-[14px] text-white"> سياسة الخصوصية</p>
                        
                    </div>
                </div>
            </footer>
            </div>
        </>
    )
}

export default Footar
