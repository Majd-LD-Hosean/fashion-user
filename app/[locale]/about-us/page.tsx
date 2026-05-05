import { Box, HeadPhone, Shield } from "@/public/images/SVG";
import SyriaImage from "@/public/images/syria.jpg";
import Image from "next/image";
import { WeddingCarousel } from "@/components/pages/about/wedding-carousel";
import { languages } from "@/types";
import { getDictionary } from "@/app/dictionaries";

async function AboutPage({
  params,
}: {
  params: Promise<{ locale: languages }>;
}) {
  const lang = (await params).locale;
  const dict = await getDictionary(lang);

  return (
    <>
      <div className="container mx-auto p-8 pt-24">
        <h2 className="mb-8 font-Hacen-Casablanca text-3xl uppercase text-primary sm:text-5xl">
          {dict.Shared.Hamza}{" "}
          <span className="text-danger">{dict.Shared.Oliver}</span>{" "}
          {dict.Shared.Factory}
        </h2>

        {/* === SECTION: History + Contact === */}
        <div className="flex flex-col gap-6 sm:flex-row justify-between">
          {/* LEFT: History Block */}
          <div className="w-full sm:w-[60%]">
            <div className="mb-4">
              <span className="relative after:absolute after:bottom-0 after:start-0 after:h-1 after:w-5/12 after:rounded-full after:bg-danger">
                {dict.AboutPage["history-title"]}
              </span>
            </div>
            <div className="bg-primary p-4 text-primary-foreground">
              <p>{dict.AboutPage["history-description"]}</p>
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <span>{dict.Shared.since}</span>
                  <p className="font-Ronda-Light text-6xl">1984</p>
                </div>
                <Image
                  src={SyriaImage}
                  sizes="100%"
                  className="max-w-[40%]"
                  alt="new syria"
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Box */}
          <div className="w-full sm:w-[38%] border border-black bg-transparent rounded-md p-6 text-sm leading-relaxed">
            <p className="font-semibold underline mb-2">Contact & Locations</p>
            <p>📞 Phone: +90 (505) 078 70 02</p>
            <p>
              🟢 WhatsApp:{" "}
              <a
                className="text-blue-600 underline"
                href="https://wa.link/40jndi"
                target="_blank"
              >
                wa.link/40jndi
              </a>
            </p>
            <p className="mt-2">📧 Emails:</p>
            <ul className="list-disc ps-6">
              <li>info@oliverfactory.com</li>
              <li>sales@oliverfactory.com</li>
            </ul>
            <p className="mt-4 font-semibold">📍 Main Office:</p>
            <p>Türkiye - Istanbul - Osmanbey</p>
            <p className="mt-2 font-semibold">🏭 Factory:</p>
            <p>Türkiye - Adana</p>
            <p className="mt-2 font-semibold">🏢 Branches:</p>
            <ul className="list-disc ps-6">
              <li>Poland - Warsaw Center</li>
              <li>Germany - Nurnberg Center</li>
              <li>
                UAE - Sharjah, Al Wahda Street, City Centre Mall
              </li>
              <li>
                Syria - Aleppo - Aziziyah - Ogaret Cinema St. - Opp. Commercial
                Bank
              </li>
              <li>
                Syria - Aleppo - Mogambo - Tilted Roundabout - Opp. Adidas
                Agency
              </li>
            </ul>
            <p className="mt-4 font-semibold">📄 ISO Certificate:</p>
            <p>ISO 9001:2015 (ID: I1713793466Q)</p>
          </div>
        </div>
      </div>

      {/* === OTHER SECTIONS === */}
      <div className="container mx-auto p-8">
        {/* Quality */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:flex-nowrap sm:justify-between">
          <div className="w-full sm:w-2/3 md:w-1/2">
            <div className="mb-4">
              <span className="relative inline-block after:absolute after:bottom-0 after:start-0 after:h-1 after:w-5/12 after:rounded-full after:bg-danger">
                {dict.AboutPage.Quality}
              </span>
            </div>
            <div className="mb-8">
              <p className="ms-4">{dict.AboutPage["Quality-description"]}</p>
            </div>
          </div>
          <Shield className="w-1/3 sm:w-52" />
        </div>

        {/* Global */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:flex-nowrap sm:justify-between">
          <div className="w-full sm:w-2/3 md:w-1/2">
            <div className="mb-4">
              <span className="relative inline-block after:absolute after:bottom-0 after:start-0 after:h-1 after:w-5/12 after:rounded-full after:bg-danger">
                {dict.AboutPage["GLOBAL-title"]}
              </span>
            </div>
            <div className="mb-8">
              <p className="ms-4">{dict.AboutPage["GLOBAL-description"]}</p>
            </div>
          </div>
          <Box className="w-1/3 sm:w-52" />
        </div>

        {/* Customer */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:flex-nowrap sm:justify-between">
          <div className="w-full sm:w-2/3 md:w-1/2">
            <div className="mb-4">
              <span className="relative inline-block after:absolute after:bottom-0 after:start-0 after:h-1 after:w-5/12 after:rounded-full after:bg-danger">
                {dict.AboutPage["CUSTOMER-title"]}
              </span>
            </div>
            <div className="mb-8">
              <p className="ms-4">{dict.AboutPage["CUSTOMER-description"]}</p>
            </div>
          </div>
          <HeadPhone className="w-1/3 sm:w-52" />
        </div>
      </div>

      {/* === WEDDING SECTION === */}
      <section className="bg-primary p-16 text-primary-foreground">
        <p className="mb-4 font-Hacen-Casablanca text-3xl capitalize md:text-5xl lg:text-6xl">
          {dict.AboutPage["oliver-title"]}
        </p>
        <p className="mb-20 w-10/12">{dict.AboutPage["oliver-description"]}</p>
        <WeddingCarousel lang={lang} />
      </section>
    </>
  );
}

export default AboutPage;
