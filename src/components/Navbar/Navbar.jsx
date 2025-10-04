"use client"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, ChevronDown } from "lucide-react"
import logo from "@/img/logo1.png"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"


export default function Navbar() {
  const pathname = usePathname();
  const isActive = pathname.includes("AllCourse") || pathname.includes("Course");
  return (
    <nav className="  fixed top-0 left-0 w-full z-50   pt-[24px] pb-[16px] bg-white" dir="rtl">
      <div className="container flex items-center justify-between">
        
      {/* Logo */}
      <div>
        <Image src={logo} className="  w-[211px] h-auto "/>
      </div>
      
      {/* Links - Desktop */}
      <div className="hidden lg:flex gap-[48px] text-lg font-medium items-center">
        <Link href="/" className={ pathname === "/" ? " text-[16px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[16px] font-semibold text-[#646665]"}>الرئيسية</Link>
        {/* Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className={`flex items-center gap-1 text-[16px] font-semibold ${isActive ? "text-brand-green" : "text-[#646665]"} hover:text-brand-green`}>
              الدورات التدريبية
              <ChevronDown className="w-4 h-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-fit bg-white border-[#646665] mt-5 ">
            <DropdownMenuItem >
              <Link className={ pathname === "/Course" ? " text-[16px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[16px] font-semibold text-[#646665]"} href="/Course"> دوراتي</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/AllCourse" className={ pathname === "/AllCourse" ? " text-[16px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[16px] font-semibold text-[#646665]"}> جميع الدورات</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Link href="/About" className={ pathname === "/About" ? " text-[16px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[16px] font-semibold text-[#646665]"}> عن المنصة</Link>
        <Link href="/ContactUs" className={ pathname === "/ContactUs" ? " text-[16px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[16px] font-semibold text-[#646665]"}> تواصل معنا</Link>
      </div>

      {/* Call To Action */}
      <div className="hidden lg:block">
        <button className="btn">
          <Link href="/Signin">تسجيل دخول</Link>
        </button>
      </div>

      {/* Mobile Menu */}
      <Sheet className="">
        <SheetTrigger asChild>
          <Button variant="outline" size="icon" className="lg:hidden bg-brand border-brand text-white size-12">
            <Menu className="size-8  " />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-6 space-y-6 bg-white  rel">
          <div className="flex flex-col gap-4 text-lg font-medium">
              <Link href="/" className={ pathname === "/" ? " text-[16px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[16px] font-semibold text-[#646665]"}>الرئيسية</Link>
              <Link className={ pathname === "/Course" ? " text-[16px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[16px] font-semibold text-[#646665]"} href="/Course"> دوراتي</Link>
              <Link href="/AllCourse" className={ pathname === "/AllCourse" ? " text-[16px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[16px] font-semibold text-[#646665]"}> جميع الدورات</Link>
              <Link href="/About" className={ pathname === "/About" ? " text-[16px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[16px] font-semibold text-[#646665]"}> عن المنصة</Link>
              <Link href="/ContactUs" className={ pathname === "/ContactUs" ? " text-[16px] font-semibold text-brand-green" :"cursor-pointer hover:text-brand-green text-[16px] font-semibold text-[#646665]"}> تواصل معنا</Link>
          </div>
        <button className="btn">
          <Link href="/Signin">تسجيل دخول</Link>
        </button>
        </SheetContent>
      </Sheet>
      </div>
    </nav>
  )
}


//عشان اشغلو
//  لو المكتبه مش عندك
//  npx shadcn@latest init
// بعد كده تنزل الحاجه الي الناف بار هيستخدمها
// npm install lucide-react
// npx shadcn@latest add button sheet dropdown-menu



