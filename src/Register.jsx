
import violetLogo from "./assets/violetlogo.png";
import React from 'react'


const Register = () => {
  return (
    <div dir="rtl" className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-10">

      <div className="w-full max-w-lg bg-white rounded-2xl border border-gray-100 shadow-[0_8px_40px_rgba(80,40,130,0.08)] p-6 sm:p-9">

        <div className="mb-5 text-center flex flex-col">
          <span className="text-[18px] font-extrabold text-violet-800">
            ایجاد حساب کاربری
          </span>
          <img
              src={violetLogo}
             alt="Violet Case"
             className="block h-15 w-auto max-w-[2200px] object-contain -ms-3 "
             />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">نام</label>
            <input
              type="text"
              placeholder="نام شما"
              className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50/70 px-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">نام خانوادگی</label>
            <input
              type="text"
              placeholder="نام خانوادگی شما"
              className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50/70 px-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
            />
          </div>

        </div>

        <div className="mt-5 space-y-2">
          <label className="block text-sm font-semibold text-gray-700">شماره تلفن همراه</label>
          <input
            type="tel"
            placeholder="0912xxxxxxx"
            className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50/70 px-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
          />
        </div>

        <div className="mt-5 space-y-2">
          <label className="block text-sm font-semibold text-gray-700">رمز عبور</label>
          <input
            type="password"
            placeholder="رمز عبور خود را وارد کنید"
            className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50/70 px-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
          />
        </div>

        <div className="mt-5 space-y-2">
          <label className="block text-sm font-semibold text-gray-700">ایمیل</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            className="w-full h-12 rounded-xl border border-gray-200 bg-gray-50/70 px-4 text-sm outline-none transition-all placeholder:text-gray-400 focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10"
          />
        </div>

        <button
          type="submit"
          className="w-full h-12 mt-8 rounded-xl bg-gradient-to-l from-violet-800 to-violet-600 text-white font-bold text-sm shadow-lg shadow-violet-600/20 transition-all hover:shadow-xl hover:shadow-violet-600/30 hover:-translate-y-0.5 active:translate-y-0"
        >
          ثبت نام
        </button>

        <p className="text-center text-sm text-gray-500 mt-6">
          قبلاً حساب کاربری ساخته‌اید؟
          <span className="text-violet-700 font-bold mr-1 cursor-pointer hover:text-violet-900">
            ورود به حساب
          </span>
        </p>

      </div>
    </div>
  )
}

export default Register
