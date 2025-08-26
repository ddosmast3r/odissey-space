'use client';

interface StyledVideoPlayerProps {
  videoId: string;
  title?: string;
  description?: string;
}

export default function StyledVideoPlayer({ videoId, title, description }: StyledVideoPlayerProps) {
  return (
    <div className="frosted-glass-static rounded-2xl p-4 my-8 transition-all duration-300 hover:shadow-lg border border-green-500/20 hover:border-green-500/40">
      {title && (
        <div className="mb-4">
          <h3 className="text-xl md:text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">
            {title}
          </h3>
          {description && (
            <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}
      
      <div className="relative aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden border-2 border-green-500/20 shadow-lg hover:border-green-500/40 transition-all duration-300">
        {/* YouTube iframe */}
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&showinfo=0`}
          title={title || "YouTube video player"}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 w-full h-full rounded-lg"
        />
        
        {/* Subtle overlay gradient for better integration */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent pointer-events-none rounded-lg"></div>
      </div>
      
      {/* YouTube link */}
      <div className="mt-4 text-center">
        <a
          href={`https://youtu.be/${videoId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-red-500/20"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          Открыть на YouTube
        </a>
      </div>
    </div>
  );
}