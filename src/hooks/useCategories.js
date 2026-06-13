import { useEffect, useState } from "react";
import { defaultCategories } from "../data/defaultCategories";

export function useCategories() {
  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem("categories");

    return saved ? JSON.parse(saved) : defaultCategories;
  });

  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories));
  }, [categories]);

  const addCategory = (name, icon, color) => {
    const newCategory = {
      id: crypto.randomUUID(),
      name,
      icon,
      color,
    };

    setCategories([newCategory, ...categories]);
  };

  const deleteCategory = (id) => {
    setCategories(
      categories.filter((category) => category.id !== id)
    );
  };

  return {
    categories,
    addCategory,
    deleteCategory,
  };
}