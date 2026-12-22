import {
  ArrowUpRight,
  Building2,
  CalendarClock,
  GraduationCap,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";

const STATS = [
  {
    label: "Jami faol talabalar",
    value: "1,482",
    change: "+12.5%",
    hint: "O'tgan oyga nisbatan",
    icon: GraduationCap,
    iconBg: "bg-indigo-50 text-indigo-600",
  },
  {
    label: "Faol guruhlar",
    value: "64 ta",
    change: "+4 ta",
    hint: "Joriy oyda ochilgan",
    icon: Users,
    iconBg: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Bugungi davomat",
    value: "96.8%",
    change: "+1.4%",
    hint: "48 ta guruh yakunlandi",
    icon: UserCheck,
    iconBg: "bg-amber-50 text-amber-600",
  },
  {
    label: "Faol filiallar",
    value: "4 ta",
    change: "100%",
    hint: "Barcha filiallar online",
    icon: Building2,
    iconBg: "bg-violet-50 text-violet-600",
  },
] as const;

const TODAY_GROUPS = [
  {
    group: "Fullstack FN-1",
    course: "Node.js & React",
    teacher: "Sardor Karimov",
    branch: "Chilonzor",
    time: "09:00 - 11:30",
    status: "Davom etmoqda",
  },
  {
    group: "Frontend FR-18",
    course: "TypeScript & Next.js",
    teacher: "Malika Aliyeva",
    branch: "Yunusobod",
    time: "14:00 - 16:30",
    status: "Rejalashtirilgan",
  },
  {
    group: "Backend Python PY-9",
    course: "Django & PostgreSQL",
    teacher: "Javohir Tursunov",
    branch: "Chilonzor",
    time: "18:30 - 21:00",
    status: "Rejalashtirilgan",
  },
] as const;

const Home = () => {
  return (
    <div className="space-y-6">
      {/* Yuqori sarlavha */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Umumiy ko&apos;rsatkichlar
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            O&apos;quv markazning bugungi faoliyati va asosiy statistikasi.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 shadow-2xs">
          <CalendarClock className="h-4 w-4 text-indigo-600" />
          <span>Bugungi svodka</span>
        </div>
      </div>

      {/* Statistik kartochkalar */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  <TrendingUp className="h-3 w-3" />
                  {stat.change}
                </span>
              </div>

              <p className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
                {stat.value}
              </p>
              <p className="mt-0.5 text-sm font-medium text-slate-700">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-slate-400">{stat.hint}</p>
            </div>
          );
        })}
      </div>

      {/* Bugungi darslar jadvali */}
      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Bugungi darslar jadvali
            </h2>
            <p className="text-xs text-slate-500">
              Filiallar kesimida faol va navbatdagi guruhlar
            </p>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
            Barchasi
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3 sm:px-6">Guruh</th>
                <th className="px-5 py-3">Yo&apos;nalish</th>
                <th className="px-5 py-3">Ustoz</th>
                <th className="px-5 py-3">Filial</th>
                <th className="px-5 py-3">Vaqt</th>
                <th className="px-5 py-3 text-right sm:px-6">Holat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {TODAY_GROUPS.map((row) => (
                <tr
                  key={row.group}
                  className="hover:bg-slate-50/60 transition-colors"
                >
                  <td className="px-5 py-3.5 font-semibold text-slate-900 sm:px-6">
                    {row.group}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{row.course}</td>
                  <td className="px-5 py-3.5 text-slate-600">{row.teacher}</td>
                  <td className="px-5 py-3.5 text-slate-600">{row.branch}</td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-600">
                    {row.time}
                  </td>
                  <td className="px-5 py-3.5 text-right sm:px-6">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        row.status === "Davom etmoqda"
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
