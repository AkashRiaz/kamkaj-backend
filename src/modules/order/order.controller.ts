import { NextFunction, Response, Request } from "express";
import httpStatus from "http-status";

import { catchAsync } from "../../utils/catch-async";
import { orderService } from "./order.service";
import { sendResponse } from "../../utils/send-response";

const createOrder = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.id;
    const payload = req.body;
    const order = await orderService.createOrder(userId, payload);

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Order created successfully",
      data: order,
    });
  },
);

export const orderController = {
  createOrder,
};
