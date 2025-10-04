import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown } from "lucide-react"
import Title from "../Title/Title"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faArrowLeft, faCheck } from "@fortawesome/free-solid-svg-icons"
import img from "@/img/under.png";
import Image from "next/image";
import imgCard1 from "@/img/HomeCourses1.png";
import imgicon from "@/img/icon/share.png";
import imgicon2 from "@/img/icon/heart.png";
import imgicon3 from "@/img/icon/clock2.png";
import imgicon4 from "@/img/icon/video-octagon.png";
import imgicon5 from "@/img/icon/clipboard-text.png";
export default function Taps() {
  return (
    <>
    <div className=" min-h-screen bg-[#F5F9FC] relative" >
        <div className=" container pb-[48px] relative">
            <div className="grid grid-cols-2 ">               
                <div className="col-span-2 lg:col-span-1">
                    <Tabs defaultValue="account" className="w-full " dir="rtl">
                <TabsList className=" me-auto space-x-[48px] *:cursor-pointer py-10 ">
                    <TabsTrigger className="text-[16px] font-bold hover:text-brand-green " value="Description">الوصف</TabsTrigger>
                    <TabsTrigger className="text-[16px] font-bold hover:text-brand-green " value="WhatWillYouLearn">ماذا ستتعلم</TabsTrigger>
                    <TabsTrigger className="text-[16px] font-bold hover:text-brand-green " value="CourseRequirements"> متطلبات الدورة</TabsTrigger>
                </TabsList>
                <div className="bg-[#F5F9FC]">
                                <TabsContent value="Description" className="space-y-[52px]"> 
                    <Collapsible className="max-w-[630px] space-y-2 transition-all duration-500">
                                            <div className="space-y-[30px]">
                        <Title text={"الوصف"}/>
                            <div className="">
                                <p className="text-[16px] text-[#646665] ">هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، </p>
                                <p className="text-[16px] text-[#646665] "> حيث يمكنك أن تولد مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق. </p>
                                <p className="text-[16px] text-[#646665] "> إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك مولد النص العربى زيادة عدد الفقرات كما تريد، النص لن يبدو مقسما ولا يحوي أخطاء لغوية، مولد النص العربى مفيد لمصممي المواقع على وجه الخصوص، </p>
                                <p className="text-[16px] text-[#646665] ">حيث يحتاج العميل فى كثير من الأحيان أن يطلع على صورة حقيقية لتصميم الموقع. </p>
                            </div>
                        </div>
                        <CollapsibleContent className="leading-relaxed space-y-4 ">
                            <p className="text-[16px] text-[#646665] ">هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، </p>
                            <p className="text-[16px] text-[#646665] "> حيث يمكنك أن تولد مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق. </p>
                            <p className="text-[16px] text-[#646665] "> إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك مولد النص العربى زيادة عدد الفقرات كما تريد، النص لن يبدو مقسما ولا يحوي أخطاء لغوية، مولد النص العربى مفيد لمصممي المواقع على وجه الخصوص، </p>
                            <p className="text-[16px] text-[#646665] ">حيث يحتاج العميل فى كثير من الأحيان أن يطلع على صورة حقيقية لتصميم الموقع. </p>
                        </CollapsibleContent>

                        <CollapsibleTrigger className=" cursor-pointer flex items-center text-[16px] hover:bg-black justify-center w-full text-black hover:text-white font-semibold group rounded-2xl transition-colors duration-300">
                            المزيد
                            <ChevronDown className="h-10 py-[10px] w-15 transition-colors duration-300 data-[state=open]:rotate-180 text-black group-hover:text-white" />
                        </CollapsibleTrigger>
                    </Collapsible>
                    <Collapsible className="max-w-[630px] space-y-2 transition-all duration-500">
                        <div className="space-y-[30px]">
                            <Title text={"ماذا سوف تتعلم فى هذة الدورة التدريبية"}/>
                            <div className="space-y-4">
                                <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span> مولد النص العربى زيادة عدد الفقرات كما تريد،</p>
                                <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span>إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك </p>
                                <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span>النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق. </p>
                                <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span>حيث يمكنك أن تولد مثل هذا النص أو العديد من </p>
                                <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span>لقد تم توليد هذا النص من مولد النص العربى، </p>
                                <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span>ومن هنا وجب على المصمم أن يضع نصوصا مؤقتة على </p>
                                <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span>إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك </p>
                            </div>
                        </div>
                        <CollapsibleContent className="leading-relaxed space-y-4 ">
                            <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span> مولد النص العربى زيادة عدد الفقرات كما تريد،</p>
                            <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span>إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك </p>
                            <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span>النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق. </p>
                            <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span>حيث يمكنك أن تولد مثل هذا النص أو العديد من </p>
                            <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span>لقد تم توليد هذا النص من مولد النص العربى، </p>
                            <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span><FontAwesomeIcon icon={faArrowLeft} className="text-brand size-[16px]"/></span>ومن هنا وجب على المصمم أن يضع نصوصا مؤقتة على </p>
                            
                        </CollapsibleContent>

                        <CollapsibleTrigger className=" cursor-pointer flex items-center text-[16px] hover:bg-black justify-center w-full text-black hover:text-white font-semibold group rounded-2xl transition-colors duration-300">
                            المزيد
                            <ChevronDown className="h-10 py-[10px] w-15 transition-colors duration-300 data-[state=open]:rotate-180 text-black group-hover:text-white" />
                        </CollapsibleTrigger>
                    </Collapsible>
                    <div className="space-y-[30px]">
                        <Title text={"متطلبات بدأ الدورة التدريبية"}/>
                        <div className="space-y-4">
                            <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span className=" size-[24px] border rounded-full border-brand flex justify-center items-center "><FontAwesomeIcon icon={faCheck} className="text-brand size-[12px]"/></span> مولد النص العربى زيادة عدد الفقرات كما تريد،</p>
                            <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span className=" size-[24px] border rounded-full border-brand flex justify-center items-center "><FontAwesomeIcon icon={faCheck} className="text-brand size-[12px]"/></span>إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك </p>
                            <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span className=" size-[24px] border rounded-full border-brand flex justify-center items-center "><FontAwesomeIcon icon={faCheck} className="text-brand size-[12px]"/></span>النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق. </p>
                            <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span className=" size-[24px] border rounded-full border-brand flex justify-center items-center "><FontAwesomeIcon icon={faCheck} className="text-brand size-[12px]"/></span>حيث يمكنك أن تولد مثل هذا النص أو العديد من </p>
                            <p className="text-[16px] text-[#646665] flex items-center gap-[8px]"><span className=" size-[24px] border rounded-full border-brand flex justify-center items-center "><FontAwesomeIcon icon={faCheck} className="text-brand size-[12px]"/></span>لقد تم توليد هذا النص من مولد النص العربى، </p>
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="WhatWillYouLearn">
                    <div className="flex flex-col items-center justify-center  text-center space-y-10">
                        <Image src={img} width={500} height={500} className="mx-auto"/>
                        <h1 className="text-5xl font-bold text-gray-800 mb-4">🚧 تحت الإنشاء</h1>
                        <p className="text-lg text-gray-600 mb-6">هذه الصفحة مازالت قيد التصميم. نعمل بجد لتكون جاهزة قريبًا ✨</p>
                        <a href="/"  className="btn"> العودة إلى الصفحة الرئيسية</a>
                    </div>
                </TabsContent>
                <TabsContent value="CourseRequirements">
                    <div className="flex flex-col items-center justify-center  text-center space-y-10">
                        <Image src={img} width={500} height={500} className="mx-auto"/>
                        <h1 className="text-5xl font-bold text-gray-800 mb-4">🚧 تحت الإنشاء</h1>
                        <p className="text-lg text-gray-600 mb-6">هذه الصفحة مازالت قيد التصميم. نعمل بجد لتكون جاهزة قريبًا ✨</p>
                        <a href="/"  className="btn"> العودة إلى الصفحة الرئيسية</a>
                    </div>
                </TabsContent>
                </div>
            </Tabs>
                </div>
                <div className="col-span-2 lg:col-span-1 ms-auto -mt-58 z-[200]">
                    <div className="card w-[400px] rounded-[24px] bg-white overflow-hidden space-y-[32px] sticky top-4 right-0 ">
                <Image src={imgCard1}  className=" w-full h-auto"/>
                <div className="space-y-[32px] pb-[32px] px-[24px] ">
                    <div className="flex items-center justify-between">
                    <div className="flex items-center gap-[8px] ">
                        <Image src={imgCard1}  className=" w-[40px] h-[40px] rounded-[8px] "/>
                    <div className="">
                        <p className="text-[#303331] text-[16px] font-bold ">اسم مقدم الدورة التدريبية</p>
                        <p className="text-[#646665] text-[14px] mt-2 ">المسمى الوظيفى</p>
                    </div>
                    </div>
                    <div className="flex items-center gap-[8px]">
                        <div className="size-[44px] cursor-pointer border border-brand rounded-[4px] flex items-center justify-center">
                        <Image src={imgicon}  className=" w-[20px] h-[20px] "/>
                        </div>
                        <div className="size-[44px] cursor-pointer border border-brand rounded-[4px] flex items-center justify-center">
                        <Image src={imgicon2}  className=" w-[20px] h-[20px] "/>
                        </div>
                    </div>
                    </div>
                    <div className="">
                    <ul className="*:flex *:items-center *:gap-3 space-y-[16px]">
                        <li>
                        <Image width={24} height={24} src={imgicon3} className=""/>
                        <p className=" text-[16px] text-[#303331] ">2 ساعات و 15 دقيقة</p>
                        </li>
                        <li>
                        <Image width={24} height={24} src={imgicon4} className=""/>
                        <p className=" text-[16px] text-[#303331] ">تعليم ذاتى - فديوهات مسجلة</p>
                        </li>
                        <li>
                        <Image width={24} height={24} src={imgicon5} className=""/>
                        <p className=" text-[16px] text-[#303331] ">15 اختبار تراكمى</p>
                        </li>
                    </ul>
                    </div>
                    <button className="btn w-full">بدأ الدورة التدريبية</button>
                </div>
            </div>
                </div>
            </div>
            
            
        </div>
    </div>
    </>
  )
}
