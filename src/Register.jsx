import { ErrorMessage, FastField, Formik ,Form, Field} from "formik";
import violetLogo from "./assets/violetlogo.png";
import * as Yup from "yup"
import React, { useState } from "react";
import { FiEye } from "react-icons/fi";
import { FiEyeOff } from "react-icons/fi";
import { Link } from "react-router-dom";

const Register = () => {

    const[showpassword,setpassword]=useState(false)
    const initialValues= {
        fname:"",
        lname:"",
        phone:"",
        password:"",
        email:""
    }
    const validationSchema=Yup.object(
        {
           fname:Yup.string().required("نام الزامی است"),
           lname:Yup.string().required("نام خانوادگی الزامی است") ,
           phone:Yup.string().required(" شماره موبایل الزامی است").matches(/^09\d{9}$/,"شماره موبایل معتبر نیست"),
           password:Yup.string().required("رمز عبور الزامی است").min(8,"پسورد باید حداقل شامل 8 کاراکتر باشد").matches(/[A-Z]/,"رمز عبور باید حداقل یک حرف بزرگ انگلیسی داشته باشد"),
           email:Yup.string().required("مقدار ایمیل الزامی است").email("ایمیل معتبر وارد کنید")
        }
    )
    return (

        
    <Formik 
    initialValues={initialValues}
    validationSchema={validationSchema}
    validateOnMount={true}
    onSubmit={async (values) => {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    console.log(values);
    localStorage.setItem("user",JSON.stringify(values))
    
}}
    >
        {({isSubmitting,isValid})=>(
             <Form>
             <div
            dir="rtl"
            className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-10"
        >
            <div className="w-full max-w-lg bg-white rounded-2xl border border-gray-100 shadow-[0_8px_40px_rgba(80,40,130,0.08)] p-6 sm:p-9">
                <div className="mb-5 text-center flex flex-col">
                    <span className="text-[18px] font-extrabold text-violet-800">
                        ایجاد حساب کاربری
                    </span>
                    <div className="flex flex-col items-center justify-center">
                        <img
                            className="h-[45px] w-[45px] shrink-0 object-contain"
                            src={violetLogo}
                            alt="Violet Case"
                        />
                        <span className="text-xs font-semibold sm:text-sm">
                            Violet Case
                        </span>

                        <span className="text-[10px] leading-none text-gray-800">
                            MOBILE ACCESSORIES
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            نام
                        </label>
                        <FastField
                            type="text"
                            name="fname"
                            placeholder="نام شما"
                            className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50/70 px-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                        />
                         <ErrorMessage  name="fname"
                        component={"div"}
                     className="text-red-800 text-xs text-center"/>

                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-gray-700">
                            نام خانوادگی
                        </label>
                        <FastField
                            type="text"
                             name="lname"
                            placeholder="نام خانوادگی شما"
                            className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50/70 px-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                        />
                        <ErrorMessage  name="lname"
                        component={"div"}
                     className="text-red-800 text-xs text-center"/>
                    </div>
                </div>

                <div className="mt-5 space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                        شماره تلفن همراه
                    </label>
                    <FastField
                        type="tel"
                         name="phone"
                        placeholder="0912xxxxxxx"
                        className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50/70 px-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                    />
                    <ErrorMessage  name="phone"
                    component={"div"}
                     className="text-red-800 text-xs text-center"/>
                </div>

                <div className=" relative mt-5 space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                        رمز عبور
                    </label>
                    <Field
                        type={showpassword?"text":"password"}
                         name="password"
                        placeholder="رمز عبور خود را وارد کنید"
                        className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50/70 px-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                    />
                    <button className="absolute left-2 top-11" type="button" onClick={()=> setpassword(!showpassword) }>
                        {showpassword?<FiEye />:<FiEyeOff />}
                    </button>
                    <ErrorMessage
                     name="password"
                     component={"div"}
                     className="text-red-800 text-xs text-center"
                     />
                </div>

                <div className="mt-5 space-y-2">
                    <label className="block text-sm font-semibold text-gray-700">
                        ایمیل
                    </label>
                    <FastField
                        type="email"
                         name="email"
                        placeholder="example@gmail.com"
                        className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50/70 px-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
                    />
                    <ErrorMessage name="email"
                    component={"div"}
                     className="text-red-800 text-xs text-center"/>
                </div>

                <button
                    type="submit"
                    disabled={!isValid}
                    className="w-full h-12 mt-8 rounded-xl bg-violet-600 text-white font-bold text-sm shadow-lg shadow-violet-600/20 transition-all hover:shadow-xl hover:shadow-violet-600/30 hover:-translate-y-0.5 active:translate-y-0
                    disabled:text-white disabled:bg-gray-600
                    "
                >
                   {isSubmitting?"درحال ثبت نام...":"ثبت نام"}
                </button>

                <Link to={"/Login"} className="text-center text-sm text-gray-500 mt-6">
                    قبلاً حساب کاربری ساخته‌اید؟
                    <span className="text-violet-700 font-bold mr-1 cursor-pointer hover:text-violet-900">
                        ورود به حساب
                    </span>
                </Link>
            </div>
        </div>
        </Form>
        ) }
    </Formik>
       
    );
};

export default Register;
