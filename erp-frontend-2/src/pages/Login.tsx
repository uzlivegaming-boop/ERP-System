import {
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
  Loader2,
  Lock,
  User,
} from "lucide-react";
import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import loginHero from "../assets/login-hero.jpg";
import { useLogin } from "../hooks/api/useLogin";

interface LoginFormValues {
  username: string;
  password: string;
  rememberMe: boolean;
}

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [mutateAsync, isPending, isSuccess, error] = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>();

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await mutateAsync({
        username: data.username,
        password: data.password,
      });
    } catch {
      // Xato useMutation error state orqali UI'da ko'rsatiladi
    }
  };

  useEffect(() => {
    if (isSuccess) {
      window.location.replace("/");
    }
  }, [isSuccess]);

  const errorMessage = error
    ? axios.isAxiosError(error)
      ? (error.response?.data?.error?.message ??
        error.response?.data?.message ??
        "Tizimga kirishda xatolik yuz berdi")
      : "Tizimga kirishda xatolik yuz berdi"
    : null;

  return (
    <div className="min-h-screen w-full flex bg-white">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#080A11] text-white flex-col justify-between p-12 xl:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-indigo-600/15 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-emerald-500/10 blur-[120px]"
        />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-lg shadow-indigo-500/25 ring-1 ring-white/15">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-tight text-white">
              EduCore
            </span>
            <span className="rounded-md bg-indigo-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-300 ring-1 ring-inset ring-indigo-400/25">
              ERP
            </span>
          </div>
        </div>

        <div className="relative z-10 my-auto flex items-center justify-center py-6">
          <img
            src={loginHero}
            alt="EduCore ERP"
            className="w-full max-w-[460px] xl:max-w-[520px] object-contain select-none mix-blend-lighten [mask-image:radial-gradient(closest-side,black_78%,transparent_100%)]"
          />
        </div>

        <div className="relative z-10 text-xs text-slate-500">
          &copy; {new Date().getFullYear()} EduCore ERP
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16 xl:px-24 bg-slate-50/50 lg:bg-white">
        <div className="flex items-center gap-2.5 lg:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-base font-bold text-slate-900">EduCore</span>
            <span className="rounded bg-indigo-50 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-600">
              ERP
            </span>
          </div>
        </div>

        <div className="w-full max-w-[400px] mx-auto my-auto py-8">
          <div className="rounded-2xl bg-white p-7 sm:p-8 shadow-xl shadow-slate-200/60 ring-1 ring-slate-200/80 lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none lg:ring-0">
            <div>
              <h1 className="text-2xl sm:text-[26px] font-bold tracking-tight text-slate-900">
                Tizimga kirish
              </h1>
              <p className="mt-1.5 text-sm text-slate-500">
                Username va parolingizni kiriting
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="mt-7 space-y-5"
            >
              {errorMessage && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                  {errorMessage}
                </div>
              )}

              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-semibold text-slate-700 mb-1.5"
                >
                  Username
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <User className="h-4.5 w-4.5" />
                  </div>
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    placeholder="emp_admin"
                    aria-invalid={errors.username ? "true" : "false"}
                    {...register("username", {
                      required: "Username kiritilishi shart",
                      minLength: {
                        value: 3,
                        message: "Kamida 3 ta belgi kiriting",
                      },
                      maxLength: {
                        value: 20,
                        message: "20 ta belgidan oshmasin",
                      },
                    })}
                    className={`block w-full rounded-xl border bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 transition duration-150 focus:outline-none focus:ring-4 ${
                      errors.username
                        ? "border-rose-300 focus:border-rose-500 focus:ring-rose-500/15"
                        : "border-slate-200 hover:border-slate-300 focus:border-indigo-600 focus:ring-indigo-600/15"
                    }`}
                  />
                </div>
                {errors.username && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-slate-700 mb-1.5"
                >
                  Parol
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <Lock className="h-4.5 w-4.5" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    aria-invalid={errors.password ? "true" : "false"}
                    {...register("password", {
                      required: "Parol kiritilishi shart",
                      minLength: {
                        value: 4,
                        message: "Kamida 4 ta belgi kiriting",
                      },
                    })}
                    className={`block w-full rounded-xl border bg-white py-2.5 pl-10 pr-11 text-sm text-slate-900 placeholder:text-slate-400 transition duration-150 focus:outline-none focus:ring-4 ${
                      errors.password
                        ? "border-rose-300 focus:border-rose-500 focus:ring-rose-500/15"
                        : "border-slate-200 hover:border-slate-300 focus:border-indigo-600 focus:ring-indigo-600/15"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Parolni yashirish" : "Parolni ko'rsatish"
                    }
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4.5 w-4.5" />
                    ) : (
                      <Eye className="h-4.5 w-4.5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex items-center pt-0.5">
                <label className="inline-flex items-center gap-2.5 select-none cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("rememberMe")}
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600/25 accent-indigo-600"
                  />
                  <span className="text-sm text-slate-600">Eslab qolish</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all duration-150 hover:bg-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-600/25 active:scale-[0.99] disabled:opacity-65"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" />
                    <span>Kirilmoqda...</span>
                  </>
                ) : (
                  <>
                    <span>Tizimga kirish</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="hidden lg:block" />
      </div>
    </div>
  );
};

export default Login;
