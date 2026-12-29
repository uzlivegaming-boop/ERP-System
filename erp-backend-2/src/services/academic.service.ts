import { db } from "../prisma/db.ts";

type EntityKind = "courses" | "branches" | "groups";
type Body = Record<string, unknown>;



function booleanValue(value: unknown, fallback = true): boolean {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }

  if (value === true || value === "true") return true;
  if (value === false || value === "false") return false;

  fail(400, "Holat qiymati noto'g'ri");
}



function fail(status_code: number, message: string): never {
  throw {
    status: false,
    status_code,
    error: { message },
  };
}

function requiredText(value: unknown, label: string, max = 150) {
  if (typeof value !== "string" || !value.trim()) {
    fail(400, `${label} kiritilishi shart`);
  }

  if (value.trim().length > max) {
    fail(400, `${label} ${max} ta belgidan oshmasligi kerak`);
  }

  return value.trim();
}

function optionalText(value: unknown, max = 500) {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  if (typeof value !== "string" || value.length > max) {
    fail(400, "Matn maydoni noto'g'ri");
  }

  return value.trim() || null;
}

function positiveNumber(value: unknown, label: string, fallback?: number) {
  if (
    (value === undefined || value === null || value === "") &&
    fallback !== undefined
  ) {
    return fallback;
  }

  const number = Number(value);

  if (!Number.isFinite(number) || number <= 0) {
    fail(400, `${label} musbat son bo'lishi kerak`);
  }

  return number;
}

function nonNegativeNumber(
  value: unknown,
  label: string,
  fallback = 0,
) {
  if (value === undefined || value === null || value === "") {
    return fallback;
  }

  const number = Number(value);

  if (!Number.isFinite(number) || number < 0) {
    fail(400, `${label} manfiy bo'lmasligi kerak`);
  }

  return number;
}

function dateOrNull(value: unknown, label: string) {
  if (value === undefined || value === null || value === "") {
    return null;
  }

  const date = new Date(String(value));

  if (Number.isNaN(date.getTime())) {
    fail(400, `${label} sanasi noto'g'ri`);
  }

  return date;
}

export class AcademicService {
  async list(kind: EntityKind) {
    if (kind === "courses") {
      return db.orm.public.Course
        .where({ deletedAt: null })
        .orderBy((item) => item.id.asc())
        .all();
    }

    if (kind === "branches") {
      return db.orm.public.Branch
        .where({ deletedAt: null })
        .orderBy((item) => item.id.asc())
        .all();
    }

    const [groups, courses, branches, employees] = await Promise.all([
      db.orm.public.Group
        .where({ deletedAt: null })
        .orderBy((item) => item.id.desc())
        .all(),

      db.orm.public.Course
        .where({ deletedAt: null })
        .select("id", "name")
        .all(),

      db.orm.public.Branch
        .where({ deletedAt: null })
        .select("id", "name")
        .all(),

      db.orm.public.Employee
        .where({ deletedAt: null })
        .select("id", "fullName")
        .all(),
    ]);

    return groups.map((group) => ({
      ...group,

      courseName:
        courses.find((course) => course.id === group.courseId)?.name ??
        "Kurs topilmadi",

      branchName:
        branches.find((branch) => branch.id === group.branchId)?.name ??
        "Filial topilmadi",

      teacherName:
        employees.find((employee) => employee.id === group.teacherId)
          ?.fullName ?? null,
    }));
  }

  async create(kind: EntityKind, body: Body) {
    if (kind === "courses") {
      return db.orm.public.Course.create({
        name: requiredText(body.name, "Kurs nomi"),
        description: optionalText(body.description),
        durationWeeks: positiveNumber(
          body.durationWeeks,
          "Davomiylik",
          12,
        ),
        price: String(nonNegativeNumber(body.price, "Narx")),
        isActive:
          body.isActive === undefined ? true : booleanValue(body.isActive),
      });
    }

    if (kind === "branches") {
      return db.orm.public.Branch.create({
        name: requiredText(body.name, "Filial nomi"),
        address: requiredText(body.address, "Manzil", 300),
        phone: optionalText(body.phone, 20),
        latitude: body.latitude ? String(body.latitude) : null,
        longitude: body.longitude ? String(body.longitude) : null,
        isActive:
          body.isActive === undefined ? true : booleanValue(body.isActive),
      });
    }

    const courseId = positiveNumber(body.courseId, "Kurs");
    const branchId = positiveNumber(body.branchId, "Filial");

    const course = await db.orm.public.Course
      .where({ id: courseId, deletedAt: null })
      .first();

    const branch = await db.orm.public.Branch
      .where({ id: branchId, deletedAt: null })
      .first();

    if (!course) {
      fail(400, "Tanlangan kurs topilmadi");
    }

    if (!branch) {
      fail(400, "Tanlangan filial topilmadi");
    }

    const teacherId = body.teacherId
      ? positiveNumber(body.teacherId, "O'qituvchi")
      : null;

    if (
      teacherId &&
      !(await db.orm.public.Employee
        .where({ id: teacherId, deletedAt: null })
        .first())
    ) {
      fail(400, "Tanlangan o'qituvchi topilmadi");
    }

    const status = String(body.status ?? "ACTIVE");

    if (
      !["ACTIVE", "PLANNED", "COMPLETED", "CANCELLED"].includes(status)
    ) {
      fail(400, "Guruh statusi noto'g'ri");
    }

    return db.orm.public.Group.create({
      name: requiredText(body.name, "Guruh nomi"),
      courseId,
      branchId,
      teacherId,
      startDate: dateOrNull(body.startDate, "Boshlanish"),
      endDate: dateOrNull(body.endDate, "Tugash"),
      startTime: optionalText(body.startTime, 10),
      endTime: optionalText(body.endTime, 10),
      days: optionalText(body.days, 100),
      capacity: positiveNumber(body.capacity, "Sig'im", 15),
      status,
    });
  }

  async update(kind: EntityKind, id: number, body: Body) {
    if (kind === "courses") {
      const current = await db.orm.public.Course
        .where({ id, deletedAt: null })
        .first();

      if (!current) {
        fail(404, "Kurs topilmadi");
      }

      return db.orm.public.Course.where({ id }).update({
        name:
          body.name === undefined
            ? current.name
            : requiredText(body.name, "Kurs nomi"),

        description:
          body.description === undefined
            ? current.description
            : optionalText(body.description),

        durationWeeks:
          body.durationWeeks === undefined
            ? current.durationWeeks
            : positiveNumber(body.durationWeeks, "Davomiylik"),

        price:
          body.price === undefined
            ? current.price
            : String(nonNegativeNumber(body.price, "Narx")),

        isActive:
          body.isActive === undefined
            ? current.isActive
            : booleanValue(body.isActive),
      });
    }

    if (kind === "branches") {
      const current = await db.orm.public.Branch
        .where({ id, deletedAt: null })
        .first();

      if (!current) {
        fail(404, "Filial topilmadi");
      }

      return db.orm.public.Branch.where({ id }).update({
        name:
          body.name === undefined
            ? current.name
            : requiredText(body.name, "Filial nomi"),

        address:
          body.address === undefined
            ? current.address
            : requiredText(body.address, "Manzil", 300),

        phone:
          body.phone === undefined
            ? current.phone
            : optionalText(body.phone, 20),

        latitude:
          body.latitude === undefined
            ? current.latitude
            : body.latitude === ""
              ? null
              : String(body.latitude),

        longitude:
          body.longitude === undefined
            ? current.longitude
            : body.longitude === ""
              ? null
              : String(body.longitude),

        isActive:
          body.isActive === undefined
            ? current.isActive
            : booleanValue(body.isActive),
      });
    }

    const current = await db.orm.public.Group
      .where({ id, deletedAt: null })
      .first();

    if (!current) {
      fail(404, "Guruh topilmadi");
    }

    const courseId =
      body.courseId === undefined
        ? current.courseId
        : positiveNumber(body.courseId, "Kurs");

    const branchId =
      body.branchId === undefined
        ? current.branchId
        : positiveNumber(body.branchId, "Filial");

    if (
      !(await db.orm.public.Course
        .where({ id: courseId, deletedAt: null })
        .first())
    ) {
      fail(400, "Tanlangan kurs topilmadi");
    }

    if (
      !(await db.orm.public.Branch
        .where({ id: branchId, deletedAt: null })
        .first())
    ) {
      fail(400, "Tanlangan filial topilmadi");
    }

    const teacherId =
      body.teacherId === undefined
        ? current.teacherId
        : body.teacherId
          ? positiveNumber(body.teacherId, "O'qituvchi")
          : null;

    if (
      teacherId &&
      !(await db.orm.public.Employee
        .where({ id: teacherId, deletedAt: null })
        .first())
    ) {
      fail(400, "Tanlangan o'qituvchi topilmadi");
    }

    const status =
      body.status === undefined ? current.status : String(body.status);

    if (
      !["ACTIVE", "PLANNED", "COMPLETED", "CANCELLED"].includes(status)
    ) {
      fail(400, "Guruh statusi noto'g'ri");
    }

    return db.orm.public.Group.where({ id }).update({
      name:
        body.name === undefined
          ? current.name
          : requiredText(body.name, "Guruh nomi"),

      courseId,
      branchId,
      teacherId,

      startDate:
        body.startDate === undefined
          ? current.startDate
          : dateOrNull(body.startDate, "Boshlanish"),

      endDate:
        body.endDate === undefined
          ? current.endDate
          : dateOrNull(body.endDate, "Tugash"),

      startTime:
        body.startTime === undefined
          ? current.startTime
          : optionalText(body.startTime, 10),

      endTime:
        body.endTime === undefined
          ? current.endTime
          : optionalText(body.endTime, 10),

      days:
        body.days === undefined
          ? current.days
          : optionalText(body.days, 100),

      capacity:
        body.capacity === undefined
          ? current.capacity
          : positiveNumber(body.capacity, "Sig'im"),

      status,
    });
  }

  async remove(kind: EntityKind, id: number) {
    const deletedAt = new Date();

    if (kind === "courses") {
      const current = await db.orm.public.Course
        .where({ id, deletedAt: null })
        .first();

      if (!current) {
        fail(404, "Kurs topilmadi");
      }

      await db.orm.public.Course
        .where({ id })
        .update({ deletedAt });

      return { id, deleted: true };
    }

    if (kind === "branches") {
      const current = await db.orm.public.Branch
        .where({ id, deletedAt: null })
        .first();

      if (!current) {
        fail(404, "Filial topilmadi");
      }

      await db.orm.public.Branch
        .where({ id })
        .update({ deletedAt });

      return { id, deleted: true };
    }

    const current = await db.orm.public.Group
      .where({ id, deletedAt: null })
      .first();

    if (!current) {
      fail(404, "Guruh topilmadi");
    }

    await db.orm.public.Group
      .where({ id })
      .update({ deletedAt });

    return { id, deleted: true };
  }
}