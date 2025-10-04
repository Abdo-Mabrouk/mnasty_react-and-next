"use client"
import { useFormik } from "formik";
import * as Yup from "yup";
import Swal from "sweetalert2";
import icon2 from "@/img/icon/sms.png"
import icon3 from "@/img/icon/lock.png"
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";

export default function Form() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const passwordRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/;

    const schema = Yup.object({
        password: Yup.string()
            .required("الاسم مطلوب")
            .matches(passwordRegex,"كلمة المرور لازم تكون على الأقل 8 أحرف، وتحتوي على: حرف إنجليزي كبير (Capital)، حرف إنجليزي صغير (Small)، رقم، ورمز خاص (زي ! @ # $ %)."),
        email: Yup.string()
            .email("أدخل بريد إلكتروني صالح").required("الايميل مطلوب"),
    });

let formik = useFormik({
    initialValues: {
        password: "",
        email: "",
    },
    validationSchema: schema,
    onSubmit: async (values, { resetForm }) => {
    await Swal.fire({
      title: "مرحبا بعودتك",
      icon: "success",
      confirmButtonText: "موافق",
    });
    resetForm();
    setTimeout(() => {
      router.push("/UserHome"); // غير "/dashboard" للمسار اللي عايزه
    }, 2000);

  },
});
  return (
    <>
    <div className=" w-full lg:w-[415px] p-5  lg:p-[24px] rounded-[24px] bg-[#FFF] space-y-[42px] ">
        <div className=" space-y-[16px] text-center ">
            <h2 className="text-[20px] font-[500] text-brand-green"> مرحبا  بك</h2>
            <p className=" text-[14px] text-gray-400">منصتى هى منصة رقمية للتدريب والتعليم الالكترونى لعموم منسوبى وزارة الداخلية</p>
        </div>
        <form action="" className="space-y-[42px] " onSubmit={formik.handleSubmit}>
            <div className="space-y-[20px] ">
                <div className="">
                    <div className="email relative">
                        <input type="email" name="email" id="email" placeholder=" رقم الهاتف / البريد الالكترونى" className="form-control " value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} />
                        <Image src={icon2} width={24} height={24}  className=" absolute start-3 top-1/2 -translate-y-1/2 " />
                    </div>
                    {formik.errors.email && formik.touched.email ? (
                        <p className="errr text-red-800 mt-1 font-medium">
                        * {formik.errors.email}
                        </p>
                    ) : ("" )}
                </div>
                <div className="password">
                    <div className="relative">
                        <input type={showPassword ? "text" : "password"}  name="password" id="password" placeholder="كلمة المرور" className="form-control " value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur}/>
                        <Image src={icon3} width={24} height={24}   className=" absolute start-3 top-1/2 -translate-y-1/2 " />
                        <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} onClick={() => setShowPassword(!showPassword)} className="cursor-pointer absolute end-3 top-1/2 -translate-y-1/2 hover:text-brand text-xl opacity-20 hover:opacity-100" />
                    </div>
                    {formik.errors.password && formik.touched.password ? (
                        <p className="errrerrr text-red-800 mt-1 font-medium">
                        * {formik.errors.password}
                        </p>) : ( "")
                    }
                </div>
            </div>
            <div className="buttons space-y-[16px]">
                <button type="submit" className="btn w-full">
                    <Link href="#">تسجيل الدخول</Link>
                </button>
                <button type="button" className="btn w-full text-black bg-[#F5F9FC] border-[#F5F9FC] hover:border-black hover:text-white hover:bg-black">
                    <Link href="#"> طلب انشاء حساب</Link>
                </button>
            </div>
        </form>
    </div>

    </>
  )
}




// لو مالكتبتسن مش عندك
// npm install formik yup sweetalert2 