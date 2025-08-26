"use client";

import { useState } from "react";

interface VideoGalleryProps {
  videos: {
    src: string;
    alt: string;
    caption?: string;
    poster?: string;
  }[];
}

export default function VideoGallery({ videos }: VideoGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextVideo = () => {
    setCurrentIndex((prev) => (prev + 1) % videos.length);
  };

  const prevVideo = () => {
    setCurrentIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  const goToVideo = (index: number) => {
    setCurrentIndex(index);
  };

  if (!videos || videos.length === 0) {
    return null;
  }

  return (
    <div className="my-8">
      <div className="relative bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden border-2 border-blue-500/20 shadow-lg hover:border-blue-500/40 transition-all duration-300">
        {/* Main Video */}
        <div className="relative w-full">
          <video
            key={videos[currentIndex].src}
            controls
            className="w-full h-auto max-h-[70vh] object-contain"
            poster={videos[currentIndex].poster}
            preload="metadata"
          >
            <source src={videos[currentIndex].src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Navigation Arrows */}
        {videos.length > 1 && (
          <>
            <button
              onClick={prevVideo}
              className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black/90 active:bg-black text-white p-2 md:p-3 rounded-full transition-all duration-300 z-10 border border-blue-500/40 hover:border-blue-500/80 hover:shadow-lg hover:shadow-blue-500/30 backdrop-blur-sm touch-manipulation"
              aria-label="Previous video"
            >
              <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextVideo}
              className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-black/90 active:bg-black text-white p-2 md:p-3 rounded-full transition-all duration-300 z-10 border border-blue-500/40 hover:border-blue-500/80 hover:shadow-lg hover:shadow-blue-500/30 backdrop-blur-sm touch-manipulation"
              aria-label="Next video"
            >
              <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Video Counter */}
        {videos.length > 1 && (
          <div className="absolute top-3 md:top-4 right-3 md:right-4 bg-black/70 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full text-sm md:text-base backdrop-blur-sm border border-blue-500/40 shadow-lg">
            <span className="text-blue-400 font-bold">{currentIndex + 1}</span>
            <span className="text-gray-300 mx-1">/</span>
            <span className="text-gray-300">{videos.length}</span>
          </div>
        )}

        {/* Play Icon Overlay */}
        <div className="absolute top-3 md:top-4 left-3 md:left-4 bg-black/70 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-full text-sm md:text-base backdrop-blur-sm border border-blue-500/40 shadow-lg">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
            <span className="text-blue-400">Video</span>
          </div>
        </div>
      </div>

      {/* Caption */}
      {videos[currentIndex].caption && (
        <p className="text-center text-xs md:text-sm opacity-70 mt-2 md:mt-3">
          {videos[currentIndex].caption}
        </p>
      )}

      {/* Video Thumbnails */}
      {videos.length > 1 && (
        <div className="mt-4 md:mt-6">
          <div className="flex gap-2 md:gap-3 justify-center overflow-x-auto pb-2 px-2">
            {videos.map((video, index) => (
              <button
                key={index}
                onClick={() => goToVideo(index)}
                className={`relative w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all duration-300 touch-manipulation ${
                  index === currentIndex
                    ? "border-blue-500 scale-110 shadow-lg shadow-blue-500/40"
                    : "border-blue-500/40 hover:border-blue-500/70 active:border-blue-500 hover:scale-105 active:scale-95"
                }`}
              >
                <video
                  className="w-full h-full object-cover"
                  poster={video.poster}
                  preload="metadata"
                  muted
                >
                  <source src={video.src} type="video/mp4" />
                </video>
                {/* Play icon on thumbnail */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}