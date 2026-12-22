
import { Plus, Search, ShieldCheck, Trash2, Wallet, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Select, type SelectOption } from "../components/ui/Select";

const EMPLOYEES = [
  {
    id: 1,
    fullName: "Bekmurod Qo'ziyev",
    email: "bekmurod@zarba.uz",
    role: "DEVELOPER",
    position: "Backend",
    specialization: "Three.js & TypeScript",
    hireDate: "2026-11-30",
    salaryType: "HYBRID",
    baseSalary: "5,000,000",
    percentageRate: "15%",
  },
  {
    id: 2,
    fullName: "Sardor Karimov",
    email: "sardor@educore.uz",
    role: "TEACHER",
    position: "Mentor",
    specialization: "Node.js & React",
    hireDate: "2026-03-15",
    salaryType: "FIXED",
    baseSalary: "8,000,000",
    percentageRate: "0%",
  },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none focus:ring-4 focus:ring-indigo-600/10";

const ROLE_OPTIONS: SelectOption[] = [
  { value: "SUPER_ADMIN", label: "Super admin", dotClass: "bg-rose-500" },
  {
    value: "BRANCH_MANAGER",
    label: "Filial menejeri",
    dotClass: "bg-amber-500",
  },
  { value: "ADMIN", label: "Administrator", dotClass: "bg-indigo-500" },
  { value: "SALES_MANAGER", label: "Sotuv menejeri", dotClass: "bg-sky-500" },
  { value: "TEACHER", label: "O'qituvchi", dotClass: "bg-emerald-500" },
  { value: "ASSISTANT", label: "Assistent", dotClass: "bg-teal-500" },
  { value: "ACCOUNTANT", label: "Buxgalter", dotClass: "bg-violet-500" },
  { value: "DEVELOPER", label: "Dasturchi", dotClass: "bg-slate-500" },
];

const SALARY_TYPE_OPTIONS: SelectOption[] = [
  { value: "FIXED", label: "Belgilangan", description: "Har oy qat'iy summa" },
  {
    value: "HYBRID",
    label: "Gibrid",
    description: "Asosiy maosh + foiz ulushi",
  },
  {
    value: "PERCENTAGE",
    label: "Foizli",
    description: "Faqat tushumdan foiz",
  },
  {
    value: "PER_HOUR",
    label: "Soatbay",
    description: "Ishlangan soat bo'yicha",
  },
];

const Employees = () => {
  const [openCreate, setOpenCreate] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [salaryTypeFilter, setSalaryTypeFilter] = useState("");

  const [formRole, setFormRole] = useState("DEVELOPER");
  const [formSalaryType, setFormSalaryType] = useState("HYBRID");

  const filteredEmployees = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();

    return EMPLOYEES.filter((employee) => {
      const matchesSearch =
        !query ||
        [
          employee.fullName,
          employee.email,
          employee.position,
          employee.specialization,
        ].some((value) => value.toLocaleLowerCase().includes(query));

      const matchesRole =
        !roleFilter || employee.role === roleFilter;

      const matchesSalary =
        !salaryTypeFilter || employee.salaryType === salaryTypeFilter;

      return matchesSearch && matchesRole && matchesSalary;
    });
  }, [search, roleFilter, salaryTypeFilter]);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
            Xodimlar
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">
            Xodimlar ro'yxati va boshqaruvi
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpenCreate(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition"
        >
          <Plus className="h-4 w-4" />
          Xodim qo'shish
        </button>
      </div>

      {/* Qidiruv va filter paneli */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Ism, email yoki lavozim bo'yicha qidirish..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
          />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:flex sm:items-center">
          <Select
            size="sm"
            icon={ShieldCheck}
            value={roleFilter}
            onChange={setRoleFilter}
            options={[
              { value: "", label: "Barcha rollar" },
              ...ROLE_OPTIONS,
            ]}
            className="sm:w-48"
          />

          <Select
            size="sm"
            icon={Wallet}
            value={salaryTypeFilter}
            onChange={setSalaryTypeFilter}
            options={[
              { value: "", label: "Barcha maosh turlari" },
              ...SALARY_TYPE_OPTIONS,
            ]}
            className="sm:w-52"
          />
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Ko'rsatilmoqda:{" "}
        <span className="font-semibold text-slate-700">
          {filteredEmployees.length}
        </span>{" "}
        / {EMPLOYEES.length} ta xodim
      </p>

      {/* Xodimlar jadvali */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-100 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3.5">F.I.Sh / Email</th>
                <th className="px-5 py-3.5">Rol</th>
                <th className="px-5 py-3.5">Lavozim / Yo'nalish</th>
                <th className="px-5 py-3.5">Maosh</th>
                <th className="px-5 py-3.5">Sana</th>
                <th className="px-5 py-3.5 text-right">Amal</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/60">
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-slate-900">
                      {emp.fullName}
                    </p>
                    <p className="text-xs text-slate-500">{emp.email}</p>
                  </td>

                  <td className="px-5 py-3.5">
                    <span className="rounded-md bg-indigo-50 px-2 py-1 font-mono text-xs font-semibold text-indigo-700">
                      {emp.role}
                    </span>
                  </td>

                  <td className="px-5 py-3.5">
                    <p className="font-medium text-slate-800">
                      {emp.position}
                    </p>
                    <p className="text-xs text-slate-500">
                      {emp.specialization}
                    </p>
                  </td>

                  <td className="px-5 py-3.5">
                    <p className="font-medium text-slate-800">
                      {emp.baseSalary} so'm
                    </p>
                    <p className="text-xs text-slate-500">
                      {emp.salaryType} &bull; {emp.percentageRate}
                    </p>
                  </td>

                  <td className="px-5 py-3.5 font-mono text-xs text-slate-600">
                    {emp.hireDate}
                  </td>

                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => setOpenDelete(true)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <p className="font-medium text-slate-700">
                      Xodim topilmadi
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Qidiruv yoki filter shartlarini o'zgartirib ko'ring.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Xodim yaratish modali */}
      {openCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
          <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h2 className="text-base font-bold text-slate-900">
                Yangi xodim qo'shish
              </h2>

              <button
                type="button"
                onClick={() => setOpenCreate(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form className="overflow-y-auto p-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    F.I.Sh (fullName)
                  </label>
                  <input
                    type="text"
                    placeholder="Bekmurod Qo'ziyev"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="bekmurod@zarba.uz"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="employee-role"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Rol (role)
                  </label>

                  <Select
                    id="employee-role"
                    name="role"
                    value={formRole}
                    onChange={setFormRole}
                    options={ROLE_OPTIONS}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Lavozim (position)
                  </label>
                  <input
                    type="text"
                    placeholder="Backend"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Mutaxassislik (specialization)
                  </label>
                  <input
                    type="text"
                    placeholder="Three.js & TypeScript"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Ishga kirgan sana (hireDate)
                  </label>
                  <input type="date" className={inputClass} />
                </div>

                <div>
                  <label
                    htmlFor="employee-salary-type"
                    className="mb-1 block text-xs font-semibold text-slate-700"
                  >
                    Maosh turi (salaryType)
                  </label>

                  <Select
                    id="employee-salary-type"
                    name="salaryType"
                    value={formSalaryType}
                    onChange={setFormSalaryType}
                    options={SALARY_TYPE_OPTIONS}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Asosiy maosh (baseSalary)
                  </label>
                  <input
                    type="number"
                    placeholder="5000000.00"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Foiz ulushi (percentageRate)
                  </label>
                  <input
                    type="number"
                    placeholder="15.00"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Rasm yuklash (avatar)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    className="block w-full rounded-xl border border-slate-200 bg-white text-sm text-slate-500 file:mr-3 file:rounded-l-xl file:border-0 file:bg-indigo-50 file:px-3.5 file:py-2.5 file:text-xs file:font-semibold file:text-indigo-600 hover:file:bg-indigo-100 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Bio
                </label>
                <textarea
                  rows={3}
                  placeholder="4-oy tajribaga ega Fullstack dasturchi"
                  className={inputClass}
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setOpenCreate(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Bekor qilish
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* O'chirishni tasdiqlash modali */}
      {openDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">
              Xodimni o'chirish
            </h3>

            <p className="mt-1.5 text-sm text-slate-500">
              Ushbu xodimni ro'yxatdan o'chirishni tasdiqlaysizmi?
            </p>

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setOpenDelete(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Bekor qilish
              </button>

              <button
                type="button"
                onClick={() => setOpenDelete(false)}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500"
              >
                O'chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;
