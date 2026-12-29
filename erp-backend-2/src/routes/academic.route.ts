import { Router } from "express";
import AcademicController from "../controllers/academic.controller.ts";
import AuthMiddleware from "../middlewares/auth.middleware.ts";

const academicRouter = Router();
const controller = new AcademicController();

const validKinds = ["courses", "branches", "groups"];

academicRouter.param("kind", (req, res, next, kind) => {
  if (!validKinds.includes(kind)) {
    res.status(404).json({
      status: false,
      error: {
        message: "Resurs topilmadi",
      },
    });

    return;
  }

  next();
});

academicRouter.get(
  "/:kind",
  AuthMiddleware,
  controller.list.bind(controller),
);

academicRouter.post(
  "/:kind",
  AuthMiddleware,
  controller.create.bind(controller),
);

academicRouter.put(
  "/:kind/:id",
  AuthMiddleware,
  controller.update.bind(controller),
);

academicRouter.delete(
  "/:kind/:id",
  AuthMiddleware,
  controller.remove.bind(controller),
);

export default academicRouter;