import { ICategory } from "@/interfaces/category.interface";
import getCategories from "@/services/categories.services";
import React from "react";
import CategoriesSlider from "./CategoriesSlider";
import SectionTitle from "@/shared/SectionTitle";
import { Separator } from "../ui/separator";

async function CategoriesSection() {
  try {
    const response = await getCategories();
    const categories: ICategory[] = response?.data || [];

    // console.log("categories", categories);

    if (!categories || categories.length === 0) {
      return null;
    }

    return (
      <section className="py-12">
        <div className="container">
          <SectionTitle title={"Categories"} subtitle={"Browse By Category"} />
          <CategoriesSlider categories={categories} />
          <Separator />
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching categories:", error);
    return null;
  }
}

export default CategoriesSection;
