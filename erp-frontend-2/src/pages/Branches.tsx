
import { useMemo, useState } from "react";
import {
  Building2,
  MapPin,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";

type Branch = {
  id: number;
  name: string;
  address: string;
  phone: string;
};

const initialBranches: Branch[] = [
  {
    id: 1,
    name: "Chilonzor filiali",
    address: "Qatortol ko'chasi, 28",
    phone: "+998 90 000 00 01",
  },
  {
    id: 2,
    name: "Yunusobod filiali",
    address: "Amir Temur shoh ko'chasi, 108",
    phone: "+998 90 000 00 02",
  },
  {
    id: 3,
    name: "Sergeli filiali",
    address: "Yangi Sergeli yo'li, 14",
    phone: "+998 90 000 00 03",
  },
];

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

const Branches = () => {
  const [branches, setBranches] = useState<Branch[]>(initialBranches);
  const [search, setSearch] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const filteredBranches = useMemo(() => {
    const value = search.trim().toLocaleLowerCase();

    if (!value) return branches;

    return branches.filter((branch) =>
      [branch.name, branch.address, branch.phone].some((field) =>
        field.toLocaleLowerCase().includes(value),
      ),
    );
  }, [branches, search]);

  const resetForm = () => {
    setName("");
    setAddress("");
    setPhone("");
    setError("");
    setIsCreateOpen(false);
  };

  const addBranch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !address.trim()) {
      setError("Filial nomi va manzilini kiriting.");
      return;
    }

    setBranches((current) => [
      ...current,
      {
        id: Date.now(),
        name: name.trim(),
        address: address.trim(),
        phone: phone.trim(),
      },
    ]);

    resetForm();
  };

  const deleteBranch = (id: number) => {
    if (window.confirm("Ushbu filialni o'chirishni tasdiqlaysizmi?")) {
      setBranches((current) =>
        current.filter((branch) => branch.id !== id),
      );
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Filiallar
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Markaz filiallari va manzillar boshqaruvi.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          <Plus className="h-4 w-4" />
          Filial qo'shish
        </button>
      </div>

      {/* Qidiruv */}
      <div className="relative rounded-2xl border border-slate-200 bg-white p-4">
        <Search className="pointer-events-none absolute left-7 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Filial nomi, manzil yoki telefon bo'yicha qidirish..."
          className={`${inputClass} bg-slate-50/60 pl-10 focus:bg-white`}
        />
      </div>

      {/* Filiallar */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredBranches.map((branch) => (
          <article
            key={branch.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Building2 className="h-5 w-5" />
              </div>

              <button
                type="button"
                aria-label={`${branch.name} filialini o'chirish`}
                onClick={() => deleteBranch(branch.id)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>

            <h2 className="mt-4 font-semibold text-slate-900">
              {branch.name}
            </h2>

            <p className="mt-2 flex items-start gap-2 text-sm text-slate-500">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              {branch.address}
            </p>

            {branch.phone && (
              <p className="mt-2 text-sm text-slate-500">
                {branch.phone}
              </p>
            )}
          </article>
        ))}

        {filteredBranches.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center">
            <Building2 className="mx-auto h-8 w-8 text-slate-300" />

            <p className="mt-3 font-medium text-slate-700">
              Filial topilmadi
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Qidiruv so'zini o'zgartiring yoki yangi filial qo'shing.
            </p>
          </div>
        )}
      </div>

      {/* Filial qo'shish modali */}
      {isCreateOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) resetForm();
          }}
        >
          <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="font-bold text-slate-900">
                  Yangi filial qo'shish
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Filial ma'lumotlarini kiriting.
                </p>
              </div>

              <button
                type="button"
                onClick={resetForm}
                aria-label="Modalni yopish"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={addBranch} className="space-y-4 p-6">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Filial nomi *
                </label>

                <input
                  autoFocus
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Masalan, Olmazor filiali"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Manzil *
                </label>

                <input
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="Ko'cha, uy raqami"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Telefon
                </label>

                <input
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+998 90 123 45 67"
                  className={inputClass}
                />
              </div>

              {error && (
                <p className="text-sm text-rose-600">{error}</p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Bekor qilish
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Branches;
