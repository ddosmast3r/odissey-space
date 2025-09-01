"use client";

import { useState } from "react";
import Image from "next/image";

interface ImageGalleryProps {
  images: {
    src: string;
    alt: string;
    caption?: string;
  }[];
}

export default function ImageGallery({ images }: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };


  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className="my-8">
      <div className="relative bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden border-2 border-green-500/20 shadow-lg hover:border-green-500/40 transition-all duration-300">
        {/* Main Image */}
        <div className="relative w-full">
          <Image
            src={images[currentIndex].src}
            alt={images[currentIndex].alt}
            width={800}
            height={600}
            className="object-contain w-full h-auto max-h-[70vh]"
            priority={currentIndex === 0}
          />
        </div>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black/90 active:bg-black text-white p-2 md:p-3 rounded-full transition-all duration-300 z-10 border border-green-500/40 hover:border-green-500/80 hover:shadow-lg hover:shadow-green-500/30 backdrop-blur-sm touch-manipulation"
              aria-label="Previous image"
            >
              <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black/90 active:bg-black text-white p-2 md:p-3 rounded-full transition-all duration-300 z-10 border border-green-500/40 hover:border-green-500/80 hover:shadow-lg hover:shadow-green-500/30 backdrop-blur-sm touch-manipulation"
              aria-label="Next image"
            >
              <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="absolute top-3 md:top-4 right-3 md:right-4 bg-black/70 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full text-sm md:text-base backdrop-blur-sm border border-green-500/40 shadow-lg">
            <span className="text-green-400 font-bold">{currentIndex + 1}</span>
            <span className="text-gray-300 mx-1">/</span>
            <span className="text-gray-300">{images.length}</span>
          </div>
        )}
      </div>

      {/* Caption */}
      {images[currentIndex].caption && (
        <p className="text-center text-xs md:text-sm opacity-70 mt-2 md:mt-3">
          {images[currentIndex].caption}
        </p>
      )}

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-4 md:mt-6">
          <div className="flex gap-4 md:gap-5 justify-center overflow-x-auto pb-6 px-6 py-4">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`relative w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all duration-300 touch-manipulation ${
                  index === currentIndex
                    ? "border-green-500 scale-110 shadow-lg shadow-green-500/30 z-10"
                    : "border-green-500/40 hover:border-green-500/70 active:border-green-500 hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-green-500/20 z-0"
                }`}
                style={{ 
                  filter: index === currentIndex ? 'drop-shadow(0 0 8px rgba(34, 197, 94, 0.25))' : undefined
                }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 64px, 80px"
                />
              </button>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}