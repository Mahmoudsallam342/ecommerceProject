export default async function getBrands(limit = 40) {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/brands?limit=${limit}`,
      { cache: "no-cache" }
    );
    if (!res.ok) {
      throw new Error(res.statusText || "failed to fetch products");
    }
    const data = await res.json();
    // console.log("brands data", data);

    return data;
  } catch (error) {
    // console.log(error);
    return { error: error as string };
  }
}

export async function getBrandsDetails(id: string) {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/brands/${id}`,
      { cache: "no-cache" }
    );
    if (!res.ok) {
      throw new Error(res.statusText || "failed to fetch productDetails data ");
    }
    const data = await res.json();
    console.log("brands data", data);

    return data;
  } catch (error) {
    return { error: error as string };
  }
}
