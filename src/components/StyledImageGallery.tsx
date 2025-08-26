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

export default function StyledImageGallery({ images }: ImageGalleryProps) {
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
      {/* Main Gallery Container with Frosted Glass */}
      <div className="frosted-glass-static rounded-2xl p-4 transition-all duration-300 hover:shadow-lg">
        <div className="relative aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden border-2 border-green-500/20 shadow-lg hover:border-green-500/40 transition-all duration-300">
          {/* Main Image */}
          <div className="relative w-full h-full">
            <Image
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              fill
              className="object-cover"
              priority={currentIndex === 0}
            />
            
            {/* Subtle overlay for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
          </div>

          {/* Navigation Arrows with Glow */}
          {images.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full transition-all duration-300 z-10 border border-green-500/30 hover:border-green-500/60 hover:shadow-lg hover:shadow-green-500/20 backdrop-blur-sm"
                aria-label="Previous image"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white p-3 rounded-full transition-all duration-300 z-10 border border-green-500/30 hover:border-green-500/60 hover:shadow-lg hover:shadow-green-500/20 backdrop-blur-sm"
                aria-label="Next image"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Image Counter with Glow */}
          {images.length > 1 && (
            <div className="absolute top-4 right-4 bg-black/60 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm border border-green-500/30 shadow-lg">
              <span className="text-green-400 font-semibold">{currentIndex + 1}</span>
              <span className="text-gray-300 mx-1">/</span>
              <span className="text-gray-300">{images.length}</span>
            </div>
          )}
        </div>

        {/* Caption with styled background */}
        {images[currentIndex].caption && (
          <div className="mt-4 text-center">
            <p className="text-sm bg-gradient-to-r from-green-500/10 to-blue-500/10 dark:from-green-500/20 dark:to-blue-500/20 px-4 py-2 rounded-lg border border-green-500/20 text-gray-700 dark:text-gray-300 backdrop-blur-sm">
              {images[currentIndex].caption}
            </p>
          </div>
        )}

        {/* Styled Thumbnails */}
        {images.length > 1 && (
          <div className="mt-4">
            <div className="flex gap-3 justify-center overflow-x-auto pb-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all duration-300 ${
                    index === currentIndex
                      ? "border-green-500 scale-110 shadow-lg shadow-green-500/30"
                      : "border-green-500/30 hover:border-green-500/60 hover:scale-105"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                  {index === currentIndex && (
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 to-transparent"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}