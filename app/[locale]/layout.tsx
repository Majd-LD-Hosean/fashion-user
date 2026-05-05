import { cn } from "@/lib/utils";
import StoreProvider from "./StoreProvider";
import { languages } from "@/types";
import { getDictionary } from "@/app/dictionaries";
import { MainSiteNavbar } from "@/components/ui/main-site-navbar";

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ar" }, { locale: "tr" }];
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: languages }>;
}>) {
  const locale = (await params).locale;
  const dict = await getDictionary(locale);
  return (
    <div
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={cn(`text-lg antialiased sm:text-xl`, {
        "font-Hacen-Casablanca-light": locale === "ar",
        "font-Montserrat-Regular": locale !== "ar",
      })}
    >
      <StoreProvider>
        <MainSiteNavbar locale={locale} labels={dict.NavBar} />
        {children}
      </StoreProvider>
    </div>
  );
}
