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
import { LoginFormPayload, LoginFormSchema } from "@/schema/loginSchema";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: LoginFormPayload) {
    try {
      setIsLoading(true);
      const res = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
        callbackUrl: "/",
      });

      if (res?.ok) {
        toast.success("Logged in successfully", { position: "top-center" });
        router.push("/");
      } else {
        toast.error(res?.error || "Invalid credentials. Please try again.", {
          position: "top-center",
        });
      }
    } catch (error) {
      console.log(error);
      toast.error("An error occurred during login", { position: "top-center" });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto">
        <div className="max-w-md mx-auto bg-card p-8 sm:p-10 rounded-2xl border border-[#e8e8e4] shadow-sm">
          <div className="text-center mb-8">
            <h1 className="font-bold text-2xl sm:text-3xl text-[#2B2B2B] tracking-tight">
              Welcome back
            </h1>
            <p className="text-sm text-[#5F5F5F] mt-2">
              Enter your credentials to access your account
            </p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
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
                        type="email"
                        className="border-[#e8e8e4]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              {/* Password field */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between">
                      <FormLabel className="text-xs font-semibold uppercase tracking-wider text-[#2B2B2B]">
                        Password
                      </FormLabel>
                    </div>
                    <FormControl>
                      <Input
                        placeholder="••••••••"
                        className="border-[#e8e8e4]"
                        {...field}
                        type="password"
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 rounded-xl font-semibold shadow-md bg-[#FF9137] hover:bg-[#FF9137]/90 text-white mt-2 cursor-pointer"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </Form>

          <div className="mt-8 pt-6 border-t border-[#e8e8e4] text-center text-xs text-[#5F5F5F]">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#FF9137] hover:underline"
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
