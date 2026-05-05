import { getDictionary } from "@/app/dictionaries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { languages } from "@/types";
import Link from "next/link";
import React from "react";

async function ContactPage({
  params,
}: {
  params: Promise<{ locale: languages }>;
}) {
  const lang = (await params).locale;
  const dict = await getDictionary(lang);
  return (
    <div className="custom-container mx-auto flex min-h-[90dvh] flex-col justify-center gap-y-16 p-8 pt-28">
      <form
        action=""
        method="post"
        className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      >
        <Input className="" name="name" required placeholder="Name" />
        <Input
          className=""
          name="name"
          required
          placeholder="Phone"
          type="tel"
        />
        <Input
          className=""
          name="name"
          required
          placeholder="Email"
          type="email"
        />
        <Button>{dict.ContactPage["contact-now"]}</Button>
      </form>
      <div className="flex flex-wrap gap-4">
        <div className="md:w-2/3">
          <p className="mb-4 font-Hacen-Casablanca text-2xl sm:text-3xl">
            {dict.Shared.Hamza} {dict.Shared.Oliver} {dict.Shared.Factory}
          </p>
          <p className="md:w-9/12">{dict.ContactPage["contact-description"]}</p>
        </div>
        <div>
          <div className="mb-6">
            <p>{dict.ContactPage.whatsApp} :</p>
            <Link href={"tel:05058282422"}>+90 (505) 078 70 02</Link>
          </div>
          
          <div className="mb-6 grid">
            <p>{dict.ContactPage["send-email"]}</p>
            <Link href={"mailto:sales@oliverfactory.com"}>
              sales@oliverfactory.com
            </Link>
            <Link href={"mailto:info@oliverfactory.com"}>
              info@oliverfactory.com
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
