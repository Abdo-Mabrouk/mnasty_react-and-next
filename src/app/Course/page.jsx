import Navbar from "@/components/Navbar/Navbar";
import Taps from "@/components/Taps/Taps";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import imgCard1 from "@/img/HomeCourses1.png";
import imgicon from "@/img/icon/share.png";
import imgicon2 from "@/img/icon/heart.png";
import imgicon3 from "@/img/icon/clock2.png";
import imgicon4 from "@/img/icon/video-octagon.png";
import imgicon5 from "@/img/icon/clipboard-text.png";


export default function Course() {
  return (
    <>
    <Navbar/>
    <div className="Course ">
      <div className="Course2 container pt-45  pb-10 space-y-[48px] me-a">
        <div className="flex items-center gap-5">
          <div className="size-[52px]  bg-brand flex justify-center items-center rounded-[10px]">
          <FontAwesomeIcon icon={faChevronRight} className=" text-[25px] text-white " />
          </div>
          <h2 className="text-[47px] font-bold text-white w-fit relative z-[2] before:absolute before:top-1/2 before:-translate-y-1/2 before:-end-3 before:w-full before:h-1/3 before:bg-gradient-to-r before:from-white/50 before:to-white/0 before:rounded-sm before:-z-10">اسم الدورة التدريبة بالكامل</h2>
        </div>
        <p className="text-[20px] text-white max-w-[644px]">هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص أو العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق.</p>
      </div>
    </div>
    <Taps/>
    

    </> 
  )
}
