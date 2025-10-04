import Image from "next/image";
import Img from "@/img/Certificate.png";
import Title from "../Title/Title";

export default function HomePart2() {
  return (
    <>
    <div className=" bg-[#F2F2F2] py-[32px]">
        <div className="HomePart2 container py-[32px]">
        <div className="grid grid-cols-6 items-center gap-[45px]">
            <div className="col-span-6 lg:col-span-3 hidden lg:flex justify-end">
                <Image src={Img}  className="w-[80%] h-auto"/>
            </div>
            <div className="col-span-6 lg:col-span-3  space-y-[48px]">
              <Title text={"احصل على شهادتك المعتمدة"}/>
              <p className=" text-lg lg:text-[24px]">تعتبر منصتى من المنصات القليلة التي تتيح لكم الحصول على شهادة معتمدة من الهيئة العامة للتعليم التطبيقي والتدريب ومقرها المملكة السعودية<br/>يمكنكم الاستفادة منها في تطوير سيرتكم الذاتية للارتقاء بسلمكم الوظيفي لمراحل أعلى.</p>
            </div>
        </div>
    </div>
    </div>
    </>
  )
}
