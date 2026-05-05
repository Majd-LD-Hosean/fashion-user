"use client";

import {
  CATALOGS_BY_DEPARTMENT,
  departmentTabsForLang,
  PRODUCT_DEPARTMENT_VALUES,
  type ProductDepartmentValue,
} from "@/data/product-departments";
import { languages } from "@/types";
import React, { useMemo, useState } from "react";
import { ProductCardGrid } from "./product-card-grid";
import { Tabs } from "@/components/ui/tabs";

function isDepartment(v: string): v is ProductDepartmentValue {
  return (PRODUCT_DEPARTMENT_VALUES as readonly string[]).includes(v);
}

/** Products page: main department tabs + demo catalogs per department. */
function Products({ lang }: { lang: languages }) {
  const [department, setDepartment] = useState<string>("suits");

  const tabs = useMemo(
    () => departmentTabsForLang(lang === "ar" ? "ar" : lang === "tr" ? "tr" : "en"),
    [lang],
  );

  const dept: ProductDepartmentValue = isDepartment(department)
    ? department
    : "suits";
  const catalogs = CATALOGS_BY_DEPARTMENT[dept];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-16 md:px-6">
      <div className="mb-10 md:mb-12">
        <Tabs
          selected={department}
          setSelected={setDepartment}
          tabs={tabs}
          variant="primary"
        />
      </div>

      {catalogs.map((catalog, index) => (
        <section
          key={`${dept}-${catalog.id ?? index}`}
          className="mb-16 last:mb-0 md:mb-20"
          aria-labelledby={`catalog-heading-${catalog.id ?? index}`}
        >
          <h2
            id={`catalog-heading-${catalog.id ?? index}`}
            className="mb-8 max-w-3xl text-2xl font-medium text-foreground md:mb-10 md:text-3xl lg:text-4xl"
          >
            {lang === "ar"
              ? catalog.nameAr
              : lang === "en"
                ? catalog.nameEn
                : catalog.nameTr}
          </h2>

          {catalog.products.length > 0 && (
            <ProductCardGrid lang={lang} products={catalog.products} />
          )}
        </section>
      ))}
    </div>
  );
}

export default Products;
