export default async function getProducts(limit = 40, categoryId?: string) {
  try {
    const endPoint = categoryId
      ? `limit=${limit}&category[in]=${categoryId}`
      : `limit=${limit}`;
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products?${endPoint}`,
      { cache: "no-cache" }
    );
    if (!res.ok) {
      throw new Error(res.statusText || "failed to fetch products");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    // console.log(error);
    return { error: error as string };
  }
}

export async function getProductsDetails(id: string) {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
      { cache: "no-cache" }
    );
    if (!res.ok) {
      throw new Error(res.statusText || "failed to fetch productDetails data ");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    return { error: error as string };
  }
}
// https://ecommerce.routemisr.com/api/v1/products?category[in]=6212b67488f2cee15c5db3ba
