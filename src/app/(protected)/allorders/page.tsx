export const dynamic = "force-dynamic";
import { getUserOrders } from "@/services/order.services";
import React from "react";

async function MyOrdersPage() {
  const orders = await getUserOrders();
  console.log(orders);

  return <div></div>;
}

export default MyOrdersPage;
