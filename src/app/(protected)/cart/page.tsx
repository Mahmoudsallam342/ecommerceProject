"use client";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/cartContext";
import Image from "next/image";
import {
  removeFromCart,
  removeUserCart,
  uptadeQantityProductCart,
} from "@/services/cart.services";
import { toast } from "sonner";
import { X, ShoppingBag, ArrowLeft } from "lucide-react";

function CartPage() {
  const { cartDetails, setCartDetails } = useCart();

  async function removeCartItems() {
    const res = await removeUserCart();
    if (res.message === "success" || res.success) {
      toast.success("Cart cleared successfully", { position: "top-center" });
      setCartDetails(null);
    } else {
      toast.error(res?.message || "Something went wrong", {
        position: "top-center",
      });
    }
  }

  async function removeProductFromCart(productId: string) {
    const res = await removeFromCart(productId);
    if (res.success) {
      toast.success(res.message, { position: "top-center" });
      setCartDetails(res.data);
    } else {
      toast.error(res.message, { position: "top-center" });
    }
  }

  async function updateQuantityProduct(productId: string, count: number) {
    if (count < 1) return;
    const res = await uptadeQantityProductCart(productId, count);
    if (res.success) {
      toast.success(res.message, { position: "top-center" });
      setCartDetails(res.data);
    } else {
      toast.error(res.message, { position: "top-center" });
    }
  }

  const hasItems =
    cartDetails &&
    cartDetails.data &&
    cartDetails.data.products &&
    cartDetails.data.products.length > 0;

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2B2B2B] tracking-tight">
            Shopping Cart
          </h1>
          <p className="text-sm text-[#5F5F5F] mt-1">
            Review and manage items before checkout
          </p>
        </div>

        {hasItems ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Products Table (8 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="bg-card rounded-2xl border border-[#e8e8e4] shadow-2xs overflow-hidden">
                <Table>
                  <TableHeader className="bg-[#f6f6f2]">
                    <TableRow className="border-[#e8e8e4]">
                      <TableHead className="font-semibold text-xs uppercase tracking-wider text-[#2B2B2B] py-3.5 pl-6">
                        Product
                      </TableHead>
                      <TableHead className="font-semibold text-xs uppercase tracking-wider text-[#2B2B2B] py-3.5">
                        Price
                      </TableHead>
                      <TableHead className="font-semibold text-xs uppercase tracking-wider text-[#2B2B2B] py-3.5">
                        Quantity
                      </TableHead>
                      <TableHead className="font-semibold text-xs uppercase tracking-wider text-[#2B2B2B] py-3.5 text-right pr-6">
                        Subtotal
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="divide-y divide-[#e8e8e4]">
                    {cartDetails.data.products.map((product) => (
                      <TableRow key={product._id} className="hover:bg-[#f6f6f2]/40 transition-colors">
                        <TableCell className="py-4 pl-6">
                          <div className="flex items-center gap-4">
                            <div className="relative group shrink-0">
                              <div className="w-16 h-16 rounded-xl bg-[#F7F7F4] border border-[#e8e8e4] p-1 flex items-center justify-center overflow-hidden">
                                <Image
                                  src={product.product.imageCover}
                                  alt={product.product.title}
                                  width={64}
                                  height={64}
                                  className="w-full h-full object-contain"
                                />
                              </div>
                              <button
                                onClick={() =>
                                  removeProductFromCart(product.product._id)
                                }
                                aria-label="Remove product"
                                className="absolute -top-2 -left-2 size-5 rounded-full bg-[#FF9137] text-white flex items-center justify-center shadow-sm cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
                              >
                                <X className="size-3" />
                              </button>
                            </div>
                            <div className="max-w-[200px] sm:max-w-xs">
                              <h3 className="text-sm font-semibold text-[#2B2B2B] line-clamp-1">
                                {product.product.title}
                              </h3>
                              <p className="text-xs text-[#5F5F5F] mt-0.5">
                                Unit: {product.price} EGP
                              </p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="font-semibold text-[#2B2B2B] text-sm">
                          {product.price} EGP
                        </TableCell>
                        <TableCell>
                          <div className="inline-flex items-center gap-2 border border-[#e8e8e4] bg-card rounded-xl px-2 py-1 shadow-2xs">
                            <button
                              onClick={() =>
                                updateQuantityProduct(
                                  product.product._id,
                                  product.count - 1
                                )
                              }
                              disabled={product.count <= 1}
                              aria-label="Decrease quantity"
                              className="size-6 rounded-lg text-[#5F5F5F] hover:bg-[#FFFC8C]/40 flex items-center justify-center font-bold text-sm cursor-pointer disabled:opacity-30"
                            >
                              -
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-[#2B2B2B]">
                              {product.count}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantityProduct(
                                  product.product._id,
                                  product.count + 1
                                )
                              }
                              aria-label="Increase quantity"
                              className="size-6 rounded-lg text-[#5F5F5F] hover:bg-[#FFFC8C]/40 flex items-center justify-center font-bold text-sm cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-bold text-[#2B2B2B] text-sm pr-6">
                          {product.price * product.count} EGP
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Table Action Buttons */}
              <div className="flex items-center justify-between">
                <Button variant="outline" size="sm" asChild className="border-[#e8e8e4] text-[#2B2B2B]">
                  <Link href="/products" className="flex items-center gap-1.5">
                    <ArrowLeft className="size-4" />
                    Continue Shopping
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={removeCartItems}
                  className="text-[#FF9137] hover:bg-[#FFFC8C]/30 cursor-pointer"
                >
                  Clear Cart
                </Button>
              </div>
            </div>

            {/* Order Summary (4 cols) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              {/* Coupon card */}
              <div className="bg-card rounded-2xl border border-[#e8e8e4] p-5 shadow-2xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#2B2B2B] mb-3">
                  Have a coupon?
                </h4>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter coupon code"
                    className="h-10 text-xs border-[#e8e8e4]"
                  />
                  <Button variant="outline" size="sm" className="h-10 shrink-0 border-[#e8e8e4] hover:border-[#FFCC4D]">
                    Apply
                  </Button>
                </div>
              </div>

              {/* Summary details card */}
              <div className="bg-card rounded-2xl border border-[#e8e8e4] p-6 sm:p-7 shadow-2xs flex flex-col gap-4">
                <h3 className="font-bold text-lg text-[#2B2B2B] tracking-tight pb-3 border-b border-[#e8e8e4]">
                  Order Summary
                </h3>

                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex justify-between text-[#5F5F5F]">
                    <span>Items Subtotal</span>
                    <span className="font-semibold text-[#2B2B2B]">
                      {cartDetails.data.totalCartPrice} EGP
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5F5F5F]">
                    <span>Shipping</span>
                    {/* Mint Highlight badge */}
                    <span className="font-bold text-[#2B2B2B] bg-[#70FFD2] px-2.5 py-0.5 rounded-full text-xs">
                      Free Delivery
                    </span>
                  </div>
                  <div className="pt-3 border-t border-[#e8e8e4] flex justify-between items-baseline">
                    <span className="font-bold text-base text-[#2B2B2B]">
                      Total Amount
                    </span>
                    <span className="font-extrabold text-2xl text-[#2B2B2B]">
                      {cartDetails.data.totalCartPrice}{" "}
                      <span className="text-xs font-medium text-[#5F5F5F]">
                        EGP
                      </span>
                    </span>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full h-12 rounded-xl text-sm font-semibold shadow-md bg-[#FF9137] hover:bg-[#FF9137]/90 text-white mt-2"
                  asChild
                >
                  <Link href="/cart/checkout">Proceed to Checkout</Link>
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-md mx-auto py-16 text-center bg-card rounded-2xl border border-[#e8e8e4] shadow-2xs p-8 flex flex-col items-center gap-4">
            <div className="p-4 rounded-full bg-[#FFFC8C]/40 text-[#FF9137]">
              <ShoppingBag className="size-10" />
            </div>
            <h2 className="text-xl font-bold text-[#2B2B2B]">
              Your cart is currently empty
            </h2>
            <p className="text-sm text-[#5F5F5F] max-w-xs">
              Looks like you haven&apos;t added anything to your cart yet. Explore our latest arrivals!
            </p>
            <Button size="lg" className="rounded-xl px-8 mt-2 bg-[#FF9137] hover:bg-[#FF9137]/90 text-white" asChild>
              <Link href="/products">Explore Products</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

export default CartPage;
