"use client"
import Navbar2 from "@/components/Navbar2/Navbar2";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import img from "@/img/under.png";
import video from "@/img/video.png";
import icon from "@/img/icon/play.png";
import icon2 from "@/img/icon/clock.png";
import Image from "next/image";


export default function LecturesList() {


  return (
    <div className="bg-[#F5F9FC]">
        <Navbar2/>
        <div className=" flex  items-center  ">
          <div className=" w-[450px] pt-30  min-h-screen bg-white px-[24px] space-y-[32px]">
              <div className=" space-y-[24px]">
                  <p className="text-[16px] font-bold flex items-center justify-between">اسم الدورة التدريبة بالكامل<Link href="/" className="text-brand">الرئيسية</Link></p>
                  <div className="flex items-center gap-2">
                      <div className="w-full h-[16px] rounded-[16px] bg-[#F2F2F2]">
                          <span className="w-[50%] h-full block bg-brand rounded-[16px]"></span>
                      </div>
                      <p className="text-[20px]">50%</p>
                  </div>
              </div>
              <Tabs defaultValue="account" className="w-full " dir="rtl">
                <TabsList className="bg-[#F2F2F2] w-full py-5">
                  <TabsTrigger value="account">المحاضرات</TabsTrigger>
                  <TabsTrigger value="المحادثه">المحادثه</TabsTrigger>
                </TabsList>
                <TabsContent value="account">
                  <Accordion type="single" collapsible className=" space-y-[18px]">
                    <AccordionItem value="item-1" className="border border-[#979998] rounded-[8px]">
                      <AccordionTrigger className="flex items-center bg-gray-200 p-[8px] ">
                        <div className="flex items-center gap-3 hover:no-underline" >
                          <div className=" size-[48px] bg-white rounded-[4px] flex justify-center items-center ">
                            <p className="text-[12px] hover:no-underline text-[#979998]">10/<span className="text-brand">10</span></p>
                          </div>
                          <p className="text-[12px] hover:no-underline text-[#979998]">الفصل الاول</p>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-[16px] mt-2 space-y-8">
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer pt-3">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2" className="border border-[#979998] rounded-[8px]">
                      <AccordionTrigger className="flex items-center bg-gray-200 p-[8px] ">
                        <div className="flex items-center gap-3 hover:no-underline" >
                          <div className=" size-[48px] bg-white rounded-[4px] flex justify-center items-center ">
                            <p className="text-[12px] hover:no-underline text-[#979998]">10/<span className="text-brand">10</span></p>
                          </div>
                          <p className="text-[12px] hover:no-underline text-[#979998]">الفصل الثانى</p>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-[16px] mt-2 space-y-8">
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer pt-3">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3" className="border border-[#979998] rounded-[8px]">
                      <AccordionTrigger className="flex items-center bg-gray-200 p-[8px] ">
                        <div className="flex items-center gap-3 hover:no-underline" >
                          <div className=" size-[48px] bg-white rounded-[4px] flex justify-center items-center ">
                            <p className="text-[12px] hover:no-underline text-[#979998]">8/<span className="text-brand">10</span></p>
                          </div>
                          <p className="text-[12px] hover:no-underline text-[#979998]">الفصل الثالث</p>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-[16px] mt-2 space-y-8">
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer pt-3">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4" className="border border-[#979998] rounded-[8px]">
                      <AccordionTrigger className="flex items-center bg-gray-200 p-[8px] ">
                        <div className="flex items-center gap-3 hover:no-underline" >
                          <div className=" size-[48px] bg-white rounded-[4px] flex justify-center items-center ">
                            <p className="text-[12px] hover:no-underline text-[#979998]">0/<span className="text-brand">10</span></p>
                          </div>
                          <p className="text-[12px] hover:no-underline text-[#979998]">الفصل الرابع</p>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-[16px] mt-2 space-y-8">
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer pt-3">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-5" className="border border-[#979998] rounded-[8px]">
                      <AccordionTrigger className="flex items-center bg-gray-200 p-[8px] ">
                        <div className="flex items-center gap-3 hover:no-underline" >
                          <div className=" size-[48px] bg-white rounded-[4px] flex justify-center items-center ">
                            <p className="text-[12px] hover:no-underline text-[#979998]">0/<span className="text-brand">10</span></p>
                          </div>
                          <p className="text-[12px] hover:no-underline text-[#979998]">الفصل الخامس</p>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="px-[16px] mt-2 space-y-8">
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer pt-3">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 border-gray-200 border-b-2 pb-2 group cursor-pointer">
                            <div className="size-[40px] rounded-[8px] border border-gray-400 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-colors duration-300">
                              <Image src={icon} width={20} height={20}/>
                            </div>
                            <div className="">
                              <h3 className="text-[14px] font-bold  group-hover:text-brand transition-colors duration-300">اسم الفديو بالفصل يكتب كاملاً</h3>
                              <p className="flex gap-2 items-center justify-start"><Image src={icon2} width={20} height={20}/>23:00 دقيقة </p>
                            </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </TabsContent>
                <TabsContent value="المحادثه">
                  <div className="flex flex-col items-center justify-center text-center p-6 space-y-10">
                            <Image src={img} width={700} height={500} className="mx-auto"/>
                        <h1 className="text-2xl font-bold text-gray-800 mb-4">🚧 تحت الإنشاء</h1>
                        <p className="text-lg text-gray-600 mb-6">
                          هذه الصفحة مازالت قيد التصميم. نعمل بجد لتكون جاهزة قريبًا ✨
                        </p>
                        <a
                          href="/"
                          className="btn"
                        >
                          العودة إلى الصفحة الرئيسية
                        </a>
                      </div>
                </TabsContent>
              </Tabs>
          </div>
          <div className="pt-30   w-full">
            <Image src={video} className="w-[90%] h-auto mx-auto"/>
          </div>
        </div>
    </div>
    
  );
}
