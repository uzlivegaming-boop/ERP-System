import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";

export const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
        <Compass className="h-7 w-7" />
      </div>
      <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600">
        404 Xatolik
      </p>
      <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
        Sahifa topilmadi
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-500 leading-relaxed">
        Siz qidirayotgan manzil mavjud emas yoki boshqa bo&apos;limga
        ko&apos;chirilgan bo&apos;lishi mumkin.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 hover:bg-indigo-500 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
};

export default NotFound;
