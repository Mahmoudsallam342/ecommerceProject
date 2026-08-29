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
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { formState, RegisterFormSchema } from "@/schema/registerSchema copy";
import { handleRegister } from "@/services/register.services";
import { useActionState, useEffect } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [action, formAction, isPending] = useActionState(handleRegister, formState);
  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(RegisterFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
  });

  useEffect(() => {
    if (action) {
      if (!action.success && action.message) {
        toast.error(action.message, { position: "top-center" });
      }
      if (action.success && action.message) {
        toast.success(action.message, { position: "top-center" });
        router.push("/login");
      }
    }
  }, [action, router]);

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto">
        <div className="max-w-lg mx-auto bg-card p-8 sm:p-10 rounded-2xl border border-[#e8e8e4] shadow-sm">
          <div className="text-center mb-8">
            <h1 className="font-bold text-2xl sm:text-3xl text-[#2B2B2B] tracking-tight">
              Create an account
            </h1>
            <p className="text-sm text-[#5F5F5F] mt-2">
              Enter your details below to get started with Exclusive
            </p>
          </div>

          <Form {...form}>
            <form action={formAction} className="space-y-4">
              {/* Name field */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">
                      Full Name
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" className="border-[#e8e8e4]" {...field} />
                    </FormControl>
                    <FormMessage className="text-xs">
                      {action.error?.name?.[0]}
                    </FormMessage>
                  </FormItem>
                )}
              />

              {/* Email field */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">
                      Email Address
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="name@domain.com"
                        className="border-[#e8e8e4]"
                        {...field}
                        type="email"
                      />
                    </FormControl>
                    <FormMessage className="text-xs">
                      {action.error?.email?.[0]}
                    </FormMessage>
                  </FormItem>
                )}
              />

              {/* Password & Confirm Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">
                        Password
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="••••••••"
                          className="border-[#e8e8e4]"
                          {...field}
                          type="password"
                          autoComplete="off"
                        />
                      </FormControl>
                      <FormMessage className="text-xs">
                        {action.error?.password?.[0]}
                      </FormMessage>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="rePassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">
                        Confirm
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="••••••••"
                          className="border-[#e8e8e4]"
                          {...field}
                          type="password"
                          autoComplete="off"
                        />
                      </FormControl>
                      <FormMessage className="text-xs">
                        {action.error?.rePassword?.[0]}
                      </FormMessage>
                    </FormItem>
                  )}
                />
              </div>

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

              <Button
                type="submit"
                disabled={isPending}
                className="w-full h-11 rounded-xl font-semibold shadow-md bg-[#FF9137] hover:bg-[#FF9137]/90 text-white mt-4 cursor-pointer"
              >
                {isPending ? "Creating account..." : "Create Account"}
              </Button>
            </form>
          </Form>

          <div className="mt-8 pt-6 border-t border-[#e8e8e4] text-center text-xs text-[#5F5F5F]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#FF9137] hover:underline"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
