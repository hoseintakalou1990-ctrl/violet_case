import { Field, Form, Formik } from "formik";
import violetLogo from "./assets/violetlogo.png";
import React from 'react'
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate= useNavigate()
  return (
    <Formik
    initialValues={
       { fname:"",
        password:""
}
    }
    onSubmit={(values)=>{
       const savedUsers= JSON.parse(localStorage.getItem("user"))
       if (
        savedUsers.email==values.fname &&
        savedUsers.password==values.password
       ) {
        toast.success("ورود موفق")
        localStorage.setItem("isLogin","true")
        navigate("/")
        
        
       }else{
       toast.error("نام کاربری یا رمز عبور اشتباه")
        
       }

    }

    }
    
    
    >
        

    {()=>(
         <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4" dir="rtl">

      <Form action="" className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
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

        <h2 className="text-2xl font-bold text-gray-800 text-center mb-2 mt-3">
          ورود به حساب کاربری
        </h2>
        

        <p className="text-sm text-gray-500 text-center mb-8">
          برای ورود، اطلاعات حساب خود را وارد کنید
        </p>

        <div className="space-y-5">

          <Field
          name="fname"
            type="text"
            placeholder="شماره موبایل یا ایمیل"
            className="w-full h-12 px-4 rounded-xl border border-gray-200 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all text-sm"
          />

          <Field
          name="password"
          
            type="text"
            placeholder="رمز عبور"
            className="w-full h-12 px-4 rounded-xl border border-gray-200 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 transition-all text-sm"
          />

          <button
            type="submit"
            className="w-full h-12 bg-violet-700 hover:bg-violet-800 text-white font-bold rounded-xl transition-all duration-200 shadow-md shadow-violet-200"
          >
            ورود
          </button>

        </div>

      </Form>

    </div>

    )}    
       
    </Formik>
  )
}

export default Login
