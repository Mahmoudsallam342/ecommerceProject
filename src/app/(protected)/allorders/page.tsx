export const dynamic = "force-dynamic";
import { getUserOrders } from "@/services/order.services";
import SectionTitle from "@/shared/SectionTitle";
import { Button } from "@/components/ui/button";
import { PackageCheck, ShoppingBag, Calendar, CreditCard, Banknote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface IOrderItem {
  _id: string;
  count: number;
  price: number;
  product: {
    _id: string;
    title: string;
    imageCover: string;
  };
}

interface IOrder {
  _id: string;
  id: number;
  totalOrderPrice: number;
  paymentMethodType: string;
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
  cartItems: IOrderItem[];
}

async function MyOrdersPage() {
  const response = await getUserOrders();
  const orders: IOrder[] = Array.isArray(response)
    ? response
    : response?.data || [];

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto">
        <SectionTitle title="History" subtitle="My Orders" />

        {orders && orders.length > 0 ? (
          <div className="flex flex-col gap-6 max-w-4xl">
            {orders.map((order) => (
              <div
                key={order._id || order.id}
                className="bg-card rounded-2xl border border-[#e8e8e4] shadow-2xs overflow-hidden p-6 sm:p-7 flex flex-col gap-5"
              >
                {/* Header info */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#e8e8e4] text-sm">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-[#FFFC8C]/50 text-[#FF9137]">
                      <PackageCheck className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#2B2B2B]">
                        Order #{order.id || order._id?.slice(-6)}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-[#5F5F5F] mt-0.5">
                        <Calendar className="size-3.5" />
                        <span>
                          {order.createdAt
                            ? new Date(order.createdAt).toLocaleDateString(
                                "en-US",
                                {
                                  year: "numeric",
                                  month: "short",
                                  day: "numeric",
                                }
                              )
                            : "Recent Order"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Mint status badge for paid, Pale Yellow for pending */}
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full text-[#2B2B2B] ${
                        order.isPaid
                          ? "bg-[#70FFD2]"
                          : "bg-[#FFFC8C]"
                      }`}
                    >
                      {order.isPaid ? "Paid" : "Payment Pending"}
                    </span>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full text-[#2B2B2B] ${
                        order.isDelivered
                          ? "bg-[#70FFD2]"
                          : "bg-[#FFFC8C]"
                      }`}
                    >
                      {order.isDelivered ? "Delivered" : "Processing"}
                    </span>
                  </div>
                </div>

                {/* Items list */}
                <div className="flex flex-col gap-3">
                  {order.cartItems?.map((item, idx) => (
                    <div
                      key={item._id || idx}
                      className="flex items-center justify-between gap-4 py-2"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-14 h-14 rounded-xl bg-[#F7F7F4] border border-[#e8e8e4] p-1 flex items-center justify-center shrink-0 overflow-hidden">
                          {item.product?.imageCover && (
                            <Image
                              src={item.product.imageCover}
                              alt={item.product.title || "Product item"}
                              width={56}
                              height={56}
                              className="w-full h-full object-contain"
                            />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#2B2B2B] line-clamp-1">
                            {item.product?.title || "Product"}
                          </p>
                          <p className="text-xs text-[#5F5F5F]">
                            Qty: {item.count} × {item.price} EGP
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-[#2B2B2B] shrink-0">
                        {item.price * item.count} EGP
                      </span>
                    </div>
                  ))}
                </div>

                {/* Footer summary */}
                <div className="pt-4 border-t border-[#e8e8e4] flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1.5 text-xs text-[#5F5F5F]">
                    {order.paymentMethodType === "card" ? (
                      <>
                        <CreditCard className="size-4 text-[#5F5F5F]" />
                        <span>Paid by Card</span>
                      </>
                    ) : (
                      <>
                        <Banknote className="size-4 text-[#5F5F5F]" />
                        <span>Cash on Delivery</span>
                      </>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#5F5F5F] mr-2">
                      Total:
                    </span>
                    <span className="text-lg font-bold text-[#2B2B2B]">
                      {order.totalOrderPrice} EGP
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-md mx-auto py-16 text-center bg-card rounded-2xl border border-[#e8e8e4] shadow-2xs p-8 flex flex-col items-center gap-4">
            <div className="p-4 rounded-full bg-[#FFFC8C]/40 text-[#FF9137]">
              <ShoppingBag className="size-10" />
            </div>
            <h2 className="text-xl font-bold text-[#2B2B2B]">
              No orders found
            </h2>
            <p className="text-sm text-[#5F5F5F] max-w-xs">
              You haven&apos;t placed any orders yet. Check out our store and start shopping!
            </p>
            <Button size="lg" className="rounded-xl px-8 mt-2 bg-[#FF9137] hover:bg-[#FF9137]/90 text-white" asChild>
              <Link href="/products">Shop Now</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

export default MyOrdersPage;
