# ERP — Kurslar, filiallar va guruhlar modullari

Ushbu versiyada mavjud dashboard dizayni saqlangan holda `courses`, `branches` va `groups` modullari backend API hamda frontend CRUD bilan to'ldirildi.

## Ishga tushirish

### 1. Backend

```bash
cd erp-backend-2
npm install
```

`.env.example` faylidan `.env` yarating va PostgreSQL ulanish ma'lumotlarini kiriting:

```env
PORT=3000
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require"
JWT_ACCESS_SECRET="uzun_va_maxfiy_access_secret"
JWT_REFRESH_SECRET="uzun_va_maxfiy_refresh_secret"
```

Prisma contract va ma'lumotlar bazasi sxemasini yangilang:

```bash
npm run contract:emit
npm run db:update
```

Keyin backendni ishga tushiring:

```bash
npm run dev
```

Backend manzili: `http://localhost:3000`

API prefiksi: `/api/v1`

### 2. Frontend

```bash
cd erp-frontend-2
npm install
npm run dev
```

Frontend `.env` faylida quyidagilar bo'lishi kerak:

```env
VITE_PORT=4000
VITE_BACKEND_URL=/api/v1
VITE_PROXY_TARGET=http://localhost:3000
```

## Yangi API endpointlar

Barcha endpointlar login qilingan foydalanuvchi cookie orqali autentifikatsiya qilinishini talab qiladi.

| Method | Endpoint | Vazifa |
|---|---|---|
| GET | `/api/v1/courses` | Kurslar ro'yxati |
| POST | `/api/v1/courses` | Kurs yaratish |
| PUT | `/api/v1/courses/:id` | Kursni tahrirlash |
| DELETE | `/api/v1/courses/:id` | Kursni soft-delete qilish |
| GET | `/api/v1/branches` | Filiallar ro'yxati |
| POST | `/api/v1/branches` | Filial yaratish |
| PUT | `/api/v1/branches/:id` | Filialni tahrirlash |
| DELETE | `/api/v1/branches/:id` | Filialni soft-delete qilish |
| GET | `/api/v1/groups` | Guruhlar ro'yxati |
| POST | `/api/v1/groups` | Guruh yaratish |
| PUT | `/api/v1/groups/:id` | Guruhni tahrirlash |
| DELETE | `/api/v1/groups/:id` | Guruhni soft-delete qilish |

## Ma'lumotlar modeli

- `Course`: name, description, durationWeeks, price, isActive.
- `Branch`: name, address, phone, latitude, longitude, isActive.
- `Group`: name, courseId, branchId, teacherId, startDate, endDate, startTime, endTime, days, capacity, status.

Guruh yaratish va tahrirlashda kurs, filial va ixtiyoriy o'qituvchi ID mavjudligi backendda tekshiriladi. O'chirish yozuvni bazadan butunlay yo'q qilmaydi, `deletedAt` bilan belgilaydi.

## Eslatma

- `courses`, `branches`, `groups` sahifalari real API bilan ishlaydi.
- Frontendda qidiruv, yaratish, tahrirlash, o'chirishni tasdiqlash, loading va xatolik holatlari bor.
- Guruh formasi kurs va filial ro'yxatini API orqali oladi.
- Ushbu arxivga maxfiy backend `.env` va `.git` tarixi kiritilmagan.