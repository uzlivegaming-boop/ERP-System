import type { NextFunction, Request, Response } from "express";
import { AcademicService } from "../services/academic.service.ts";

export class AcademicController {
  private readonly service = new AcademicService();

  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.list(
        req.params.kind as "courses" | "branches" | "groups",
      );

      res.status(200).json({
        status: true,
        message: "success",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await this.service.create(
        req.params.kind as "courses" | "branches" | "groups",
        req.body ?? {},
      );

      res.status(201).json({
        status: true,
        message: "created",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({
          status: false,
          error: {
            message: "ID noto'g'ri",
          },
        });

        return;
      }

      const data = await this.service.update(
        req.params.kind as "courses" | "branches" | "groups",
        id,
        req.body ?? {},
      );

      res.status(200).json({
        status: true,
        message: "updated",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({
          status: false,
          error: {
            message: "ID noto'g'ri",
          },
        });

        return;
      }

      const data = await this.service.remove(
        req.params.kind as "courses" | "branches" | "groups",
        id,
      );

      res.status(200).json({
        status: true,
        message: "deleted",
        data,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default AcademicController;