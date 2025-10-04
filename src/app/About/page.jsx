import Navbar from "@/components/Navbar/Navbar";
import img from "@/img/under.png";
import Image from "next/image";

export default function About() {
  return (
    <>
    <Navbar/>
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 text-center p-6 space-y-10">
          <Image src={img} width={700} height={500} className="mx-auto"/>
      <h1 className="text-5xl font-bold text-gray-800 mb-4">🚧 تحت الإنشاء</h1>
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
    </>
)
}
