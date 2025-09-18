export default async function getCategories() {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories`,
      { cache: "no-cache" }
    );
    if (!res.ok) {
      throw new Error(res.statusText || "failed get gategories data");
    }
    const data = await res.json();
    return data;
  } catch (error) {
    // console.log(error);
    return { error: error as string };
  }
}
