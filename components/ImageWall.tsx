// components/ImageWall.tsx

import Image from "next/image";

const images = [
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
  "9.jpg",
  "10.jpg",
  "11.jpg",
  "12.jpg",
  "13.jpg",
  "14.jpg",
  "15.jpg",
  "16.png",
  "17.jpeg",
  "18.jpeg",
  "18.webp",
  "19.jpeg",
  "20.jpeg",
  "21.jpeg",
  "19.webp",
];

const columns = [
  [...images, ...images],
  [...images.slice().reverse(), ...images.slice().reverse()],
  [...images, ...images],
];

export default function ImageWall() {
  return (
    <div className="relative h-[500px] overflow-hidden rounded-[36px]">

      <div className="grid h-full grid-cols-3 gap-4 p-5">
        {columns.map((column, i) => (
          <div
            key={i}
            className={`flex flex-col gap-4 ${
              i === 0
                ? "animate-scrollSlow"
                : i === 1
                ? "animate-scrollMedium"
                : "animate-scrollFast"
            }`}
          >
            {column.map((img, index) => (
              <div
                key={index}
                className="relative h-20 overflow-hidden rounded-xl"
              >
                <Image
                  src={img}
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Bottom and Top Fade */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#111923] to-transparent pointer-events-none" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#212f40] via-[#212f40] to-transparent" />

      {/* Text */}
      <div className="absolute bottom-12 left-10 z-10 max-w-md">
        <h2 className="text-2xl font-semibold text-white leading-tight font-orbitron">
          Explore a full library of AI tools
        </h2>

        <a
          href="https://www.futurepedia.io"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 mr-5 inline-block rounded-full border border-emerald-400 px-6 py-2 text-lg font-semibold text-emerald-400 transition hover:bg-emerald-400 hover:text-black"
        >
          Futurepedia
        </a>
        <a
          href="https://aixploria.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full border border-emerald-400 px-6 py-2 text-lg font-semibold text-emerald-400 transition hover:bg-emerald-400 hover:text-black"
        >
          AIxploria
        </a>
      </div>
    </div>
  );
}