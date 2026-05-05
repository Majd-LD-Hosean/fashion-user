"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      <h2 className="font-Hacen-Casablanca text-3xl text-primary sm:text-4xl">
        Something went wrong
      </h2>
      <p className="max-w-md text-muted-foreground">
        {error.message || "An unexpected error occurred while loading this page."}
      </p>
      <Button type="button" onClick={() => reset()}>
        Try again
      </Button>
    </div>
  );
}
