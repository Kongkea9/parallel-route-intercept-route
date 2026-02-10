"use client";

import { PHOTOS } from "@/app/photos";
import Link from "next/link";
import { use } from "react";

export default function CurrentPhoto({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const photo = PHOTOS.find((photo) => photo.id === id);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-6 font-sans">
      <Link
        href="/"
        className="mb-8 text-sm font-semibold text-slate-500 hover:text-black transition-colors"
      >
        ← Back to Gallery
      </Link>
      <main className="max-w-lg w-full bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 shadow-2xs text-center ">
        <div className="w-40 h-40 mx-auto mb-6 relative rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
          <img
            src={photo?.url}
            alt={photo?.name}
            className="object-contain w-full h-full"
          />
        </div>

        <h1 className="text-4xl sm:text-5xl font-black text-blue-400 mb-3 tracking-tight">
          {photo?.name}
        </h1>
        <p className="text-lg text-slate-500 font-medium mb-8">
          The current photo Id:{" "}
          <span className="text-black font-semibold">{id}</span>
        </p>
      </main>
    </div>
  );
}
