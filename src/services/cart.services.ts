"use server";

import { getUserToken } from "@/lib/serverUtils";

export async function getUserCart() {
  try {
    const token = await getUserToken();
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
      headers: {
        token: token as string,
      },
    });
    const data = await res.json();

    if (!res.ok) {
      // throw new Error(data.message || "failed fetching data");
      return {
        data: null,
        success: false,
        message: "fetched cart failed",
      };
    }
    return {
      data: data,
      success: true,
      message: data.message || "fetched cart success",
    };
  } catch (error) {
    // console.log(error);
    return {
      data: null,
      success: false,
      message: (error as string) || "something went wrong",
    };
  }
}
export async function removeUserCart() {
  try {
    const token = await getUserToken();
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
      method: "DELETE",
      headers: {
        token: token as string,
      },
    });
    const data = await res.json();

    if (!res.ok) {
      return {
        data: null,
        success: false,
        message: data.message || "removed cart failed",
      };
    }
    return {
      data: data,
      success: true,
      message: data.message || "removed cart success",
    };
  } catch (error) {
    // console.log(error);
    return {
      data: null,
      success: false,
      message: (error as string) || "something went wrong",
    };
  }
}
export async function addToCart(productId: string) {
  try {
    const token = await getUserToken();
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: token as string,
      },
      body: JSON.stringify({ productId }),
    });
    const data = await res.json();

    if (!res.ok) {
      return {
        data: null,
        success: false,
        message: data.message || "adding cart failed",
      };
    }
    return {
      data: data,
      success: true,
      message: data.message || "adding cart success",
    };
  } catch (error) {
    // console.log(error);
    return {
      data: null,
      success: false,
      message: (error as string) || "something went wrong",
    };
  }
}
export async function removeFromCart(productId: string) {
  try {
    const token = await getUserToken();
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          token: token as string,
        },
      }
    );
    const data = await res.json();

    if (!res.ok) {
      return {
        data: null,
        success: false,
        message: data.message || "removing from cart failed",
      };
    }
    return {
      data: data,
      success: true,
      message: data.message || "removing from cart success",
    };
  } catch (error) {
    return {
      data: null,
      success: false,
      message: (error as string) || "something went wrong",
    };
  }
}
export async function uptadeQantityProductCart(
  productId: string,
  count: number
) {
  try {
    const token = await getUserToken();
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          token: token as string,
        },
        body: JSON.stringify({ count }),
      }
    );
    const data = await res.json();

    if (!res.ok) {
      return {
        data: null,
        success: false,
        message: data.message || "uptading quantity product in cart failed",
      };
    }
    return {
      data: data,
      success: true,
      message: data.message || "uptading quantity product in cart success",
    };
  } catch (error) {
    return {
      data: null,
      success: false,
      message: (error as string) || "something went wrong",
    };
  }
}
