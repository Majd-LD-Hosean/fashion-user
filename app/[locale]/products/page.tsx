import { languages } from "@/types";
import { getDictionary } from "@/app/dictionaries";
import FooterSection from "@/components/ui/footer";
import Products from "@/components/pages/products";

async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: languages }>;
}) {
  const lang = (await params).locale;
  const dict = await getDictionary(lang);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50">
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-16 md:px-6 md:pb-14 md:pt-20">
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
          {dict.Shared.Hamza}{" "}
          <span className="text-danger">{dict.Shared.Oliver}</span>{" "}
          {dict.Shared.Factory}
        </h1>
        <p className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground md:mt-4">
          {dict.ProductPage["product-title"]}
        </p>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
          {dict.ProductPage["product-description"]}
        </p>
      </section>

      <Products lang={lang} />
      <FooterSection lang={lang} dict={dict} />
    </div>
  );
}

export default ProductsPage;
