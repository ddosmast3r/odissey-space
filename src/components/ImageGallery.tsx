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
  const [isZoomed, setIsZoomed] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const openZoom = () => {
    setIsZoomed(true);
  };

  const closeZoom = () => {
    setIsZoomed(false);
  };

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className="my-8">
      <div className="relative bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden border-2 border-green-500/20 shadow-lg hover:border-green-500/40 transition-all duration-300">
        {/* Main Image */}
        <div className="relative w-full cursor-zoom-in" onClick={openZoom}>
          <Image
            src={images[currentIndex].src}
            alt={images[currentIndex].alt}
            width={800}
            height={600}
            className="object-contain w-full h-auto max-h-[70vh]"
            priority={currentIndex === 0}
          />
          
          {/* Zoom Icon */}
          <div className="absolute top-3 md:top-4 left-3 md:left-4 bg-black/70 text-white p-2 md:p-3 rounded-full backdrop-blur-sm border border-green-500/40 shadow-lg transition-all duration-300 hover:bg-black/90 hover:border-green-500/80">
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="M21 21l-4.35-4.35"></path>
              <path d="M11 8v6M8 11h6"></path>
            </svg>
          </div>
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
          <div className="flex gap-2 md:gap-3 justify-center overflow-x-auto pb-2 px-2">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`relative w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all duration-300 touch-manipulation ${
                  index === currentIndex
                    ? "border-green-500 scale-110 shadow-lg shadow-green-500/40"
                    : "border-green-500/40 hover:border-green-500/70 active:border-green-500 hover:scale-105 active:scale-95"
                }`}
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

      {/* Zoom Modal */}
      {isZoomed && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeZoom}
        >
          <div className="relative max-w-[95vw] max-h-[95vh] w-auto h-auto">
            <Image
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              width={1200}
              height={900}
              className="object-contain w-auto h-auto max-w-[95vw] max-h-[95vh] rounded-lg shadow-2xl"
              priority
            />
            
            {/* Close Button */}
            <button
              onClick={closeZoom}
              className="absolute top-4 right-4 bg-black/70 hover:bg-black/90 text-white p-3 rounded-full transition-all duration-300 border border-white/20 hover:border-white/40"
              aria-label="Close zoom"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Navigation in Zoom Mode */}
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevSlide();
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white p-3 rounded-full transition-all duration-300 border border-white/20 hover:border-white/40"
                  aria-label="Previous image"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextSlide();
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black/90 text-white p-3 rounded-full transition-all duration-300 border border-white/20 hover:border-white/40"
                  aria-label="Next image"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Counter in Zoom Mode */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full backdrop-blur-sm border border-white/20">
                  <span className="text-green-400 font-bold">{currentIndex + 1}</span>
                  <span className="text-gray-300 mx-2">/</span>
                  <span className="text-gray-300">{images.length}</span>
                </div>
              </>
            )}

            {/* Caption in Zoom Mode */}
            {images[currentIndex].caption && (
              <div className="absolute bottom-4 right-4 bg-black/70 text-white px-4 py-2 rounded-lg backdrop-blur-sm border border-white/20 max-w-sm">
                <p className="text-sm">{images[currentIndex].caption}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}