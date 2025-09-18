"use server";
import { getUserId, getUserToken } from "@/lib/serverUtils";
import {
  addressFormSchema,
  addressFormStateType,
} from "@/schema/addressSchema";

export async function handlePayment(
  formState: addressFormStateType,
  formData: FormData
): Promise<addressFormStateType> {
  const shippingAddress = {
    details: formData.get("details"),
    phone: formData.get("phone"),
    city: formData.get("city"),
  };
  const cartId = formData.get("cartId");
  const paymentMethod = formData.get("paymentMethod");
  const parsedData = addressFormSchema.safeParse({
    ...shippingAddress,
    cartId,
    paymentMethod,
  });
  if (!parsedData.success) {
    return {
      success: false,
      error: parsedData.error?.flatten().fieldErrors,
      message: null,
      callbackUrl: "/cart",
    };
  }
  try {
    const token = await getUserToken();
    // https://ecommerce.routemisr.com/api/v1/orders/checkout-session/67b210df429eb834606c7a30?url=http://localhost:3000
    const endPoint =
      paymentMethod === "cash"
        ? `api/v1/orders/${cartId}`
        : `api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`;

    const res = await fetch(`https://ecommerce.routemisr.com/${endPoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: token as string,
      },
      body: JSON.stringify({
        shippingAddress,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      return {
        success: false,
        error: {},
        message: data.message || "failed payment",
        callbackUrl: "/cart",
      };
    }
    return {
      success: true,
      error: {},
      message: data.message || "successed payment",
      callbackUrl: paymentMethod === "cash" ? "/allorders" : data.session.url,
    };
  } catch (error) {
    return {
      success: false,
      error: {},
      message: (error as string) || "failed payment",
    };
  }
}

export async function getUserOrders() {
  try {
    const userId = await getUserId();
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    const data = await res.json();

    if (!res.ok) {
      return {
        data: null,
        success: false,
        message: "fetched orders failed",
      };
    }
    return {
      data: data,
      success: true,
      message: data.message || "fetched orders success",
    };
  } catch (error) {
    console.log(error);
    return {
      data: null,
      success: false,
      message: (error as string) || "something went wrong",
    };
  }
}
