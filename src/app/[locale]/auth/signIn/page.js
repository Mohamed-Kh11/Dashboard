'use client';

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import LanguageSwitcher from "../../components/switcher";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Image from "next/image";
import back from 'src/app/images/signin.jpg';

export default function SignInPage() {
  const locale = useLocale();
  const t = useTranslations("SignIn");
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setEmail("mohamed@gmail.com");
    setPassword("12345678");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/data/users.json");
      const users = await res.json();

      const match = users.find(
        (user) => user.email === email && user.password === password
      );

      if (match) {
        setTimeout(() => {
          router.replace(`/${locale}/dashboard/`);
        }, 2000);
      } else {
        setError(t("invalidCredentials"));
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      setError(t("serverError"));
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background image */}
      <Image
        src={back}
        alt="robotics wallpaper"
        fill
        className="object-cover opacity-25"
        priority
      />

      {/* Foreground content */}
      <div className="relative z-10 w-full h-full flex items-center justify-center p-4">
        <main
          dir={locale === "ar" ? "rtl" : "ltr"}
          className={`w-full max-w-md bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-lg ${
            locale === "en" ? "font-[Poppins]" : "font-[Cairo]"
          }`}
        >
          {/* Language Switcher */}
          <div
            className={`absolute top-4 ${locale === "ar" ? "left-4" : "right-4"}`}
          >
            <LanguageSwitcher />
          </div>

          <h1 className="text-2xl font-bold text-emerald-600 text-center mb-6">
            {t("title")}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-sm font-medium text-gray-700">
                {t("email")}
              </label>
              <input
                type="email"
                id="email"
                className="border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1 relative">
              <label
                htmlFor="password"
                className="text-sm font-medium text-gray-700"
              >
                {t("password")}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  className={`w-full border border-gray-300 rounded-lg p-2.5 ${
                    locale === "en" ? "pr-10" : "pl-10"
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-emerald-600 focus:outline-none"
                  style={locale === "ar" ? { left: "10px" } : { right: "10px" }}
                >
                  {showPassword ? (
                    <FaEyeSlash className="cursor-pointer" />
                  ) : (
                    <FaEye className="cursor-pointer" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                className="accent-emerald-600"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <label htmlFor="remember" className="text-sm text-gray-600">
                {t("remember")}
              </label>
            </div>

            {/* Error Message */}
            {error && (
              <div className="text-red-500 text-sm font-medium">{error}</div>
            )}

            {/* Submit Button or Spinner */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-2 bg-emerald-600 text-white py-2.5 rounded-lg font-medium hover:bg-emerald-700 transition cursor-pointer"
            >
              {loading && (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              )}
              {loading ? t("loading") : t("submit")}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
