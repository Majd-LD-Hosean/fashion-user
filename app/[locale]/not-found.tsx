import React from "react";

function NotFoundPage() {
  return (
    <div className="h-[60dvh] w-full relative">
      <div className="w-full h-full flex justify-center items-center flex-col absolute inset-1/2 -translate-x-1/2 -translate-y-1/2">
        <h2 className="text-5xl sm:text-7xl md:text-9xl text-primary font-bold text-center">
          404
        </h2>
        <p className="text-3xl text-center mt-5 sm:text-4xl md:text-5xl font-semibold">Sorry,but this page not found</p>
      </div>
    </div>
  );
}

export default NotFoundPage;
