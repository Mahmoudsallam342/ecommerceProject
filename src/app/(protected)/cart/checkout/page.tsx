"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  addressFormSchema,
  addressFormState,
  addressFormType,
} from "@/schema/addressSchema";
import { handlePayment } from "@/services/order.services";
import { useActionState, useEffect } from "react";
import { useCart } from "@/context/cartContext";
import { Banknote, CreditCard, ShieldCheck } from "lucide-react";

export default function CheckoutPage() {
  const { cartDetails, setCartDetails } = useCart();
  const [action, formAction, isPending] = useActionState(handlePayment, addressFormState);
  const router = useRouter();
  const form = useForm<addressFormType>({
    resolver: zodResolver(addressFormSchema),
    defaultValues: {
      cartId: "",
      details: "",
      city: "",
      phone: "",
      paymentMethod: "cash",
    },
  });

  useEffect(() => {
    if (cartDetails) {
      form.setValue("cartId", cartDetails.cartId);
    }
  }, [cartDetails, form]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (action) {
      if (action.success && action.message) {
        if (form.getValues("paymentMethod") === "cash") {
          toast.success(action.message, {
            position: "top-center",
          });
          setCartDetails(null);
          timeout = setTimeout(() => {
            router.push(action.callbackUrl || "/allorders");
          }, 1500);
        } else {
          window.location.href = action.callbackUrl as string;
        }
      } else if (!action.success && action.message) {
        toast.error(action.message, { position: "top-center" });
      }
    }
    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [action, router, setCartDetails, form]);

  return (
    <section className="py-12 sm:py-20">
      <div className="container mx-auto">
        <div className="max-w-2xl mx-auto bg-card p-8 sm:p-10 rounded-2xl border border-[#e8e8e4] shadow-sm">
          <div className="mb-8 pb-6 border-b border-[#e8e8e4]">
            <h1 className="font-bold text-2xl sm:text-3xl text-[#2B2B2B] tracking-tight">
              Checkout & Shipping
            </h1>
            <p className="text-sm text-[#5F5F5F] mt-1">
              Please provide your delivery address and choose payment method
            </p>
          </div>

          <Form {...form}>
            <form action={formAction} className="space-y-6">
              {/* Hidden cartId */}
              <FormField
                control={form.control}
                name="cartId"
                render={({ field }) => (
                  <FormItem hidden>
                    <FormControl>
                      <Input {...field} value={cartDetails?.cartId} hidden />
                    </FormControl>
                    <FormMessage>{action.error?.details?.[0]}</FormMessage>
                  </FormItem>
                )}
              />

              {/* Address details field */}
              <FormField
                control={form.control}
                name="details"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">
                      Street Address & Details
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. 123 Main St, Apartment 4B"
                        className="border-[#e8e8e4]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs">
                      {action.error?.details?.[0]}
                    </FormMessage>
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* City field */}
                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">
                        City / Area
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. Cairo, Alexandria"
                          className="border-[#e8e8e4]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage className="text-xs">
                        {action.error?.city?.[0]}
                      </FormMessage>
                    </FormItem>
                  )}
                />

                {/* Phone field */}
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">
                        Phone Number
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="01xxxxxxxxx"
                          className="border-[#e8e8e4]"
                          {...field}
                          type="tel"
                        />
                      </FormControl>
                      <FormMessage className="text-xs">
                        {action.error?.phone?.[0]}
                      </FormMessage>
                    </FormItem>
                  )}
                />
              </div>

              {/* Payment Method selector */}
              <FormField
                control={form.control}
                name="paymentMethod"
                render={({ field }) => (
                  <FormItem className="space-y-3 pt-2">
                    <FormLabel className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">
                      Select Payment Method
                    </FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={"cash"}
                        name={field.name}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                      >
                        <label
                          htmlFor="r-cash"
                          className="flex items-center justify-between p-4 rounded-xl border border-[#e8e8e4] bg-[#f6f6f2] hover:bg-[#FFFC8C]/30 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <RadioGroupItem value="cash" id="r-cash" />
                            <div>
                              <p className="text-sm font-semibold text-[#2B2B2B]">
                                Cash on Delivery
                              </p>
                              <p className="text-xs text-[#5F5F5F]">
                                Pay upon receiving goods
                              </p>
                            </div>
                          </div>
                          <Banknote className="size-5 text-[#5F5F5F] shrink-0" />
                        </label>

                        <label
                          htmlFor="r-card"
                          className="flex items-center justify-between p-4 rounded-xl border border-[#e8e8e4] bg-[#f6f6f2] hover:bg-[#FFFC8C]/30 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <RadioGroupItem value="card" id="r-card" />
                            <div>
                              <p className="text-sm font-semibold text-[#2B2B2B]">
                                Online Card (Stripe)
                              </p>
                              <p className="text-xs text-[#5F5F5F]">
                                Secure card payment
                              </p>
                            </div>
                          </div>
                          <CreditCard className="size-5 text-[#5F5F5F] shrink-0" />
                        </label>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="pt-4">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full h-12 rounded-xl text-base font-semibold shadow-md bg-[#FF9137] hover:bg-[#FF9137]/90 text-white cursor-pointer"
                >
                  {isPending ? "Processing Order..." : "Complete Order"}
                </Button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-[#5F5F5F] pt-2">
                <ShieldCheck className="size-4 text-[#70FFD2]" />
                <span>256-bit Encrypted & Secure Checkout</span>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
