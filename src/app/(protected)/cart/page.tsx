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
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
function CartPage() {
  const { cartDetails, setCartDetails } = useCart();
  async function removeCartItems() {
    const res = await removeUserCart();
    if (res.message === "success") {
      toast.success("Cart removed successfully");
      setCartDetails(null);
    } else {
      toast.error(res?.message || "something went wrong");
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
  async function uptadeQantityProduct(productId: string, count: number) {
    const res = await uptadeQantityProductCart(productId, count);
    if (res.success) {
      toast.success(res.message, { position: "top-center" });
      setCartDetails(res.data);
    } else {
      toast.error(res.message, { position: "top-center" });
    }
  }
  return (
    <section className="py-20">
      <div className="container mx-auto">
        {cartDetails ? (
          <>
            <section className="mb-20">
              <Table className="mb-6">
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead className="text-right">Subtotal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cartDetails.data.products.map((product) => (
                    <TableRow key={product._id}>
                      <TableCell className="font-medium">
                        <div className="flex gap-5 items-center relative group">
                          <Badge
                            onClick={() =>
                              removeProductFromCart(product.product._id)
                            }
                            className="absolute -top-1 -start-1 h-5 w-5 rounded-full cursor-pointer p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                            variant={"destructive"}
                          >
                            <X />
                          </Badge>
                          <Image
                            src={product.product.imageCover}
                            alt={product.product.title}
                            width={54}
                            height={54}
                          />
                          <h2>{product.product.title}</h2>
                        </div>
                      </TableCell>
                      <TableCell>{product.price}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-4">
                          <Button
                            onClick={() =>
                              uptadeQantityProduct(
                                product.product._id,
                                product.count - 1
                              )
                            }
                            variant={"outline"}
                            size={"sm"}
                            className=""
                          >
                            -
                          </Button>

                          {product.count}
                          <Button
                            onClick={() =>
                              uptadeQantityProduct(
                                product.product._id,
                                product.count + 1
                              )
                            }
                            variant={"outline"}
                            size={"sm"}
                            className=""
                          >
                            +
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        {product.price * product.count}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="flex justify-between">
                <Button variant={"outline"}>
                  <Link href="/products">Return to Shop</Link>
                </Button>
                <Button
                  className="cursor-pointer"
                  onClick={removeCartItems}
                  variant={"destructive"}
                >
                  Remove All
                </Button>
              </div>
            </section>
            <section className="flex justify-between">
              <div className="flex items-center gap-4 w-5/12">
                <Input placeholder="Coupon Code" />
                <Button className="cursor-pointer" variant={"destructive"}>
                  Apply Coupon
                </Button>
              </div>
              <div className=" w-5/12 py-8 px-6 border border-gray-950">
                <h3 className="font-bold mb-6 text-xl">Cart Total</h3>
                <ul className="divide-y divide-gray-950">
                  <li className="py-6 flex justify-between">
                    <span>Subtotal:</span>
                    <span>{cartDetails.data.totalCartPrice}</span>
                  </li>
                  <li className="py-6 flex justify-between">
                    <span>Shipping:</span>
                    <span>Free</span>
                  </li>
                  <li className="py-6 flex justify-between">
                    <span>Total:</span>
                    <span>{cartDetails.data.totalCartPrice}</span>
                  </li>
                </ul>
                <div className="flex justify-center">
                  <Button
                    className="cursor-pointer"
                    variant={"destructive"}
                    asChild
                  >
                    <Link href={"/cart/checkout"}>Proceed to Checkout</Link>
                  </Button>
                </div>
              </div>
            </section>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center">
            <h2 className="text-2xl font-semibold">Your cart is empty</h2>
            <Button variant={"outline"}>
              <Link href="/products">Return to Shop</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

export default CartPage;
