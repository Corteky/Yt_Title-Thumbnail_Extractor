
import React, { useState } from 'react';
import InputForm from './components/InputForm';
import VideoCard from './components/VideoCard';
import { fetchVideoMetadata } from './services/geminiService';
import { VideoMetadata } from './types';

const App: React.FC = () => {
  const [data, setData] = useState<VideoMetadata | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUrlSubmit = async (url: string) => {
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      // Call Gemini to get ID and Title, service constructs thumbnail URL
      const metadata = await fetchVideoMetadata(url);
      setData(metadata);

    } catch (err) {
      console.error(err);
      setError("Impossible de récupérer les données. Vérifiez l'URL ou réessayez.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black flex flex-col items-center justify-center p-4 sm:p-8">
      
      {/* Header */}
      <header className="text-center mb-12 max-w-3xl">
        <div className="inline-flex items-center justify-center p-3 bg-red-500/10 rounded-full mb-6 ring-1 ring-red-500/50">
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-red-500">
              <path fillRule="evenodd" d="M1.666 9.377C1.286 7.8 1.55 6.497 1.867 5.272c.369-1.426 1.494-2.58 2.905-2.929 3.223-.798 12.858-.798 16.08 0 1.41.349 2.536 1.503 2.904 2.93.318 1.224.582 2.53.201 4.105-.582 2.406-2.27 4.452-4.54 5.283-2.72 1.025-8.383.918-11.262.157-1.903-.515-3.656-1.84-4.489-3.44zM9.917 6.75v5.25l4.5-2.625-4.5-2.625z" clipRule="evenodd" />
            </svg>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 mb-4 tracking-tight">
          YouTube Extractor
        </h1>
        <p className="text-lg text-slate-400">
          Obtenez le <span className="text-white font-semibold">titre original</span> et la <span className="text-white font-semibold">vignette HQ</span> (480x360).
        </p>
      </header>

      {/* Main Content */}
      <main className="w-full flex flex-col items-center">
        <InputForm onSubmit={handleUrlSubmit} isLoading={isLoading} />

        {error && (
          <div className="mt-8 bg-red-500/10 border border-red-500/50 text-red-200 px-6 py-4 rounded-lg flex items-center gap-3 animate-pulse">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {data && !isLoading && (
          <VideoCard data={data} />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto pt-12 pb-6 text-slate-600 text-sm">
        <p>Propulsé par Gemini 2.5 Flash & Google Search Grounding</p>
      </footer>

    </div>
  );
};

export default App;
