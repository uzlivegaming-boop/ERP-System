import {
  BookOpen,
  Building2,
  CalendarDays,
  Edit3,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";
import { Endpoints } from "../../config/endpoints";

type Resource = "courses" | "branches" | "groups";
type Row = Record<string, unknown> & { id: number };
type Field = {
  name: string;
  label: string;
  type?: "text" | "number" | "textarea" | "select" | "date" | "time";
  required?: boolean;
  options?: { value: string; label: string }[];
  placeholder?: string;
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

const resourceConfig: Record<Resource, {
  title: string;
  subtitle: string;
  singular: string;
  icon: typeof BookOpen;
  fields: Field[];
  columns: { key: string; label: string; render?: (row: Row) => string }[];
}> = {
  courses: {
    title: "Kurslar",
    subtitle: "O'quv markazidagi kurs yo'nalishlari va narxlarini boshqaring.",
    singular: "Kurs",
    icon: BookOpen,
    fields: [
      { name: "name", label: "Kurs nomi", required: true, placeholder: "Masalan, Frontend dasturlash" },
      { name: "description", label: "Tavsif", type: "textarea", placeholder: "Kurs haqida qisqacha ma'lumot" },
      { name: "durationWeeks", label: "Davomiyligi (hafta)", type: "number", required: true },
      { name: "price", label: "Narxi (so'm)", type: "number", required: true },
      { name: "isActive", label: "Holati", type: "select", options: [{ value: "true", label: "Faol" }, { value: "false", label: "Nofaol" }] },
    ],
    columns: [
      { key: "name", label: "Kurs nomi" },
      { key: "durationWeeks", label: "Davomiyligi", render: (row) => `${String(row.durationWeeks)} hafta` },
      { key: "price", label: "Narxi", render: (row) => `${Number(row.price).toLocaleString("uz-UZ")} so'm` },
      { key: "isActive", label: "Holati", render: (row) => row.isActive ? "Faol" : "Nofaol" },
    ],
  },
  branches: {
    title: "Filiallar",
    subtitle: "O'quv markazi filiallari, manzillari va aloqa ma'lumotlari.",
    singular: "Filial",
    icon: Building2,
    fields: [
      { name: "name", label: "Filial nomi", required: true, placeholder: "Masalan, Chilonzor filiali" },
      { name: "address", label: "Manzil", required: true, placeholder: "Filial manzili" },
      { name: "phone", label: "Telefon raqami", placeholder: "+998 90 123 45 67" },
      { name: "latitude", label: "Latitude", type: "number", placeholder: "41.2995" },
      { name: "longitude", label: "Longitude", type: "number", placeholder: "69.2401" },
      { name: "isActive", label: "Holati", type: "select", options: [{ value: "true", label: "Faol" }, { value: "false", label: "Nofaol" }] },
    ],
    columns: [
      { key: "name", label: "Filial nomi" },
      { key: "address", label: "Manzil" },
      { key: "phone", label: "Telefon", render: (row) => String(row.phone || "—") },
      { key: "isActive", label: "Holati", render: (row) => row.isActive ? "Faol" : "Nofaol" },
    ],
  },
  groups: {
    title: "Guruhlar",
    subtitle: "O'quv guruhlari, kurslar, filiallar va dars vaqtlarini boshqaring.",
    singular: "Guruh",
    icon: Users,
    fields: [
      { name: "name", label: "Guruh nomi", required: true, placeholder: "Masalan, Frontend-01" },
      { name: "courseId", label: "Kurs", type: "select", required: true, options: [] },
      { name: "branchId", label: "Filial", type: "select", required: true, options: [] },
      { name: "teacherId", label: "O'qituvchi ID (ixtiyoriy)", type: "number" },
      { name: "startDate", label: "Boshlanish sanasi", type: "date" },
      { name: "endDate", label: "Tugash sanasi", type: "date" },
      { name: "days", label: "Dars kunlari", placeholder: "Dush, Chor, Jum" },
      { name: "startTime", label: "Boshlanish vaqti", type: "time" },
      { name: "endTime", label: "Tugash vaqti", type: "time" },
      { name: "capacity", label: "O'quvchilar soni", type: "number" },
      {
        name: "status",
        label: "Guruh holati",
        type: "select",
        options: [
          { value: "ACTIVE", label: "Faol" },
          { value: "PLANNED", label: "Rejalashtirilgan" },
          { value: "COMPLETED", label: "Yakunlangan" },
          { value: "CANCELLED", label: "Bekor qilingan" },
        ],
      },
    ],
    columns: [
      { key: "name", label: "Guruh" },
      { key: "courseName", label: "Kurs" },
      { key: "branchName", label: "Filial" },
      { key: "teacherName", label: "O'qituvchi", render: (row) => String(row.teacherName || "Biriktirilmagan") },
      { key: "days", label: "Dars kunlari", render: (row) => String(row.days || "—") },
      {
        key: "status",
        label: "Holati",
        render: (row) => ({
          ACTIVE: "Faol",
          PLANNED: "Rejalashtirilgan",
          COMPLETED: "Yakunlangan",
          CANCELLED: "Bekor qilingan",
        }[String(row.status)] ?? String(row.status)),
      },
    ],
  },
};

const api = axios.create({
  baseURL: Endpoints.backend_url,
  withCredentials: true,
});

const readMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.error?.message || error.response?.data?.message || "So'rov bajarilmadi";
  }
  return "Kutilmagan xatolik yuz berdi";
};

const AcademicManager = ({ resource }: { resource: Resource }) => {
  const config = resourceConfig[resource];
  const Icon = config.icon;
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Row | null>(null);
  const [deleting, setDeleting] = useState<Row | null>(null);
  const [form, setForm] = useState<Record<string, string>>({});

  const { data: rows = [], isLoading, isError, refetch } = useQuery({
    queryKey: [resource],
    queryFn: async () => {
      const response = await api.get<{ data: Row[] }>(`/${resource}`);
      return response.data.data;
    },
  });

  const { data: courses = [] } = useQuery({
    queryKey: ["courses", "group-options"],
    queryFn: async () => (await api.get<{ data: Row[] }>("/courses")).data.data,
    enabled: resource === "groups" && modalOpen,
  });

  const { data: branches = [] } = useQuery({
    queryKey: ["branches", "group-options"],
    queryFn: async () => (await api.get<{ data: Row[] }>("/branches")).data.data,
    enabled: resource === "groups" && modalOpen,
  });

  const saveMutation = useMutation({
    mutationFn: async (payload: Record<string, unknown>) => {
      if (editing) return api.put(`/${resource}/${editing.id}`, payload);
      return api.post(`/${resource}`, payload);
    },
    onSuccess: async () => {
      toast.success(`${config.singular} saqlandi`);
      setModalOpen(false);
      setEditing(null);
      await queryClient.invalidateQueries({ queryKey: [resource] });
    },
    onError: (error) => toast.error(readMessage(error)),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/${resource}/${id}`),
    onSuccess: async () => {
      toast.success(`${config.singular} o'chirildi`);
      setDeleting(null);
      await queryClient.invalidateQueries({ queryKey: [resource] });
    },
    onError: (error) => toast.error(readMessage(error)),
  });

  const fields = useMemo(
    () =>
      config.fields.map((field) => {
        if (resource !== "groups") return field;

        if (field.name === "courseId") {
          return {
            ...field,
            options: courses.map((item) => ({
              value: String(item.id),
              label: String(item.name),
            })),
          };
        }

        if (field.name === "branchId") {
          return {
            ...field,
            options: branches.map((item) => ({
              value: String(item.id),
              label: String(item.name),
            })),
          };
        }

        return field;
      }),
    [config.fields, resource, courses, branches],
  );

  const filteredRows = rows.filter((row) =>
    Object.values(row).some((value) =>
      String(value ?? "").toLowerCase().includes(search.toLowerCase()),
    ),
  );

  const openCreate = () => {
    setEditing(null);

    const initial: Record<string, string> = {};

    config.fields.forEach((field) => {
      if (field.name === "isActive") initial[field.name] = "true";
      else if (field.name === "capacity") initial[field.name] = "15";
      else if (field.name === "durationWeeks") initial[field.name] = "12";
      else if (field.name === "status") initial[field.name] = "ACTIVE";
      else initial[field.name] = "";
    });

    setForm(initial);
    setModalOpen(true);
  };

  const openEdit = (row: Row) => {
    setEditing(row);

    const values: Record<string, string> = {};

    config.fields.forEach((field) => {
      const value = row[field.name];

      values[field.name] =
        value === null || value === undefined
          ? ""
          : field.name === "isActive"
            ? String(Boolean(value))
            : field.type === "date"
              ? String(value).slice(0, 10)
              : String(value);
    });

    setForm(values);
    setModalOpen(true);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload: Record<string, unknown> = {};

    fields.forEach((field) => {
      const value = form[field.name] ?? "";

      if (field.name === "isActive") {
        payload[field.name] = value === "true";
      } else if (
        [
          "durationWeeks",
          "price",
          "latitude",
          "longitude",
          "courseId",
          "branchId",
          "teacherId",
          "capacity",
        ].includes(field.name)
      ) {
        payload[field.name] = value === "" ? null : Number(value);
      } else {
        payload[field.name] = value === "" ? null : value;
      }
    });

    saveMutation.mutate(payload);
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-indigo-600">
            <Icon className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-[0.16em]">
              ERP boshqaruv
            </span>
          </div>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            {config.title}
          </h1>

          <p className="mt-1 text-sm text-slate-500">{config.subtitle}</p>
        </div>

        <button
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" />
          {config.singular} qo'shish
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">
            Jami {config.title.toLowerCase()}
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {rows.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Faol yozuvlar</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">
            {rows.filter(
              (row) => row.isActive === true || row.status === "ACTIVE",
            ).length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Ko'rsatilmoqda</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {filteredRows.length}
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={`${config.title} ichidan qidirish...`}
              className={`${inputClass} pl-10`}
            />
          </div>

          <button
            onClick={() => void refetch()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            <RefreshCw className="h-4 w-4" />
            Yangilash
          </button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center gap-2 p-12 text-sm text-slate-500">
            <RefreshCw className="h-4 w-4 animate-spin" />
            Ma'lumotlar yuklanmoqda...
          </div>
        ) : isError ? (
          <div className="p-10 text-center">
            <p className="font-semibold text-slate-800">
              Ma'lumotlarni yuklab bo'lmadi
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Backend ishlayotganini va tizimga kirilganini tekshiring.
            </p>

            <button
              onClick={() => void refetch()}
              className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Qayta urinish
            </button>
          </div>
        ) : filteredRows.length === 0 ? (
          <div className="p-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
              <CalendarDays className="h-5 w-5 text-slate-500" />
            </div>

            <p className="mt-3 font-semibold text-slate-800">
              {search
                ? "Qidiruv bo'yicha natija topilmadi"
                : "Hozircha ma'lumot yo'q"}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Yangi yozuv qo'shish uchun yuqoridagi tugmadan foydalaning.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  {config.columns.map((column) => (
                    <th key={column.key} className="px-5 py-3.5">
                      {column.label}
                    </th>
                  ))}
                  <th className="px-5 py-3.5 text-right">Amallar</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredRows.map((row) => (
                  <tr key={row.id} className="transition hover:bg-slate-50/70">
                    {config.columns.map((column, index) => {
                      const value = column.render
                        ? column.render(row)
                        : String(row[column.key] ?? "—");

                      const isStatus =
                        column.key === "status" || column.key === "isActive";

                      const active =
                        row.isActive === true || row.status === "ACTIVE";

                      return (
                        <td key={column.key} className="px-5 py-4">
                          {isStatus ? (
                            <span
                              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                active
                                  ? "bg-emerald-50 text-emerald-700"
                                  : "bg-slate-100 text-slate-600"
                              }`}
                            >
                              {value}
                            </span>
                          ) : (
                            <span
                              className={
                                index === 0
                                  ? "font-semibold text-slate-900"
                                  : "text-slate-600"
                              }
                            >
                              {value}
                            </span>
                          )}
                        </td>
                      );
                    })}

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <button
                          aria-label="Tahrirlash"
                          onClick={() => openEdit(row)}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>

                        <button
                          aria-label="O'chirish"
                          onClick={() => setDeleting(row)}
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="font-bold text-slate-900">
                  {editing
                    ? `${config.singular}ni tahrirlash`
                    : `Yangi ${config.singular.toLowerCase()} qo'shish`}
                </h2>

                <p className="mt-0.5 text-xs text-slate-500">
                  Ma'lumotlarni to'ldiring va saqlang.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={submit} className="space-y-4 overflow-y-auto p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {fields.map((field) => (
                  <div
                    key={field.name}
                    className={
                      field.type === "textarea" ? "sm:col-span-2" : ""
                    }
                  >
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      {field.label}
                      {field.required ? " *" : ""}
                    </label>

                    {field.type === "textarea" ? (
                      <textarea
                        required={field.required}
                        value={form[field.name] ?? ""}
                        onChange={(event) =>
                          setForm((prev) => ({
                            ...prev,
                            [field.name]: event.target.value,
                          }))
                        }
                        placeholder={field.placeholder}
                        rows={3}
                        className={inputClass}
                      />
                    ) : field.type === "select" ? (
                      <select
                        required={field.required}
                        value={form[field.name] ?? ""}
                        onChange={(event) =>
                          setForm((prev) => ({
                            ...prev,
                            [field.name]: event.target.value,
                          }))
                        }
                        className={inputClass}
                      >
                        <option value="">Tanlang</option>

                        {field.options?.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        required={field.required}
                        type={field.type ?? "text"}
                        min={field.type === "number" ? 0 : undefined}
                        value={form[field.name] ?? ""}
                        onChange={(event) =>
                          setForm((prev) => ({
                            ...prev,
                            [field.name]: event.target.value,
                          }))
                        }
                        placeholder={field.placeholder}
                        className={inputClass}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Bekor qilish
                </button>

                <button
                  disabled={saveMutation.isPending}
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
                >
                  {saveMutation.isPending ? "Saqlanmoqda..." : "Saqlash"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <Trash2 className="h-5 w-5" />
            </div>

            <h2 className="mt-4 font-bold text-slate-900">
              {config.singular}ni o'chirasizmi?
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              "{String(deleting.name)}" yozuvi o'chiriladi. Bu amalni ortga
              qaytarib bo'lmaydi.
            </p>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setDeleting(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Bekor qilish
              </button>

              <button
                disabled={deleteMutation.isPending}
                onClick={() => deleteMutation.mutate(deleting.id)}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
              >
                {deleteMutation.isPending ? "O'chirilmoqda..." : "O'chirish"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AcademicManager;