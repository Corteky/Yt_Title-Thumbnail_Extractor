
import React from 'react';
import { VideoMetadata } from '../types';

interface VideoCardProps {
  data: VideoMetadata;
}

const VideoCard: React.FC<VideoCardProps> = ({ data }) => {
  return (
    <div className="w-full max-w-2xl mx-auto mt-12 animate-fade-in-up">
      <div className="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm p-6 md:p-8">
        
        <div className="flex flex-col items-center">
            <div className="mb-6 relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-purple-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
                <img 
                    src={data.thumbnailUrl} 
                    alt={data.title} 
                    className="relative block rounded-lg shadow-lg w-auto h-auto max-w-full border border-slate-700"
                    style={{ maxWidth: '480px', maxHeight: '360px' }}
                />
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                    480x360
                </div>
            </div>

            <div className="w-full text-center">
                <span className="text-red-500 text-xs font-bold tracking-wider uppercase border border-red-500/30 px-2 py-1 rounded inline-block mb-4">
                    Titre Original
                </span>

                <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-tight tracking-tight">
                {data.title}
                </h2>

                <div className="flex flex-wrap items-center justify-center gap-4 text-slate-400 text-sm border-t border-slate-700/50 pt-6">
                    <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-1.5 rounded-lg font-mono text-xs text-slate-500 select-all cursor-pointer hover:text-slate-300 transition-colors" title="Click to select ID">
                        <span>ID:</span>
                        <span>{data.videoId}</span>
                    </div>
                    <a 
                    href={`https://www.youtube.com/watch?v=${data.videoId}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-red-400 transition-colors font-medium"
                    >
                    Voir la vidéo
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                    </a>
                    <a 
                    href={data.thumbnailUrl}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 hover:text-purple-400 transition-colors font-medium"
                    >
                    Télécharger Vignette
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                    </a>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default VideoCard;
