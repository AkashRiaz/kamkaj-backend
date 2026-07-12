import { Order } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createOrder = async (
  userId: string,
  payload: Pick<Order, "serviceId" | "quantity">,
) => {
  const service = await prisma.service.findUnique({
    where: {
      id: payload.serviceId,
    },
  });

  if (!service) {
    throw new Error("Service not found");
  }

  const totalPrice = Number(service.price) * Number(payload.quantity);


  const order = await prisma.order.create({
    data: {
      ...payload,
      totalPrice,
      userId,
    },
  });

  return order;
};

export const orderService = {
    createOrder,
}
