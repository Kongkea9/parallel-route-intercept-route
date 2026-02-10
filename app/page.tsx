import Image from "next/image";
import { PHOTOS } from "./photos";
import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-12 py-14">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide uppercase text-gray-900 mb-24">
          ONE PIECE CHARACTERS
        </h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {PHOTOS.map((photo) => (
          <Link key={photo.id} href={`/photo/${photo.id}`} scroll={false}>
            <div className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer">
              <img
                src={photo.url}
                alt={photo.name}
                className="w-full h-64 sm:h-72 md:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-0 w-full bg-blue-300  p-3 text-center text-2xl font-bold  backdrop-blur-sm">
                {photo.name}
              </div>
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
