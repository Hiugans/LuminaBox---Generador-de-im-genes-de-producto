import React, { useState, useRef } from 'react';
import { editProductImage } from './services/geminiService';
import { fileToBase64, downloadImage } from './utils/imageUtils';
import { LoadingSpinner } from './components/LoadingSpinner';
import { PromptInput } from './components/PromptInput';
import { GenerationState } from './types';

// Icons
const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
  </svg>
);

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
  </svg>
);

const DownloadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
  </svg>
);

const DEFAULT_PROMPT = `Edita esta foto de producto en formato 1:1.

Mantén el frasco exactamente igual (forma, colores y etiqueta legibles), pero mejora la iluminación para que se vea más brillante y profesional, con reflejos suaves en la tapa.

Cambia el fondo negro por un fondo limpio y moderno: un degradado suave de blanco a verde menta muy claro. Coloca el frasco sobre una superficie blanca con una sombra suave y realista debajo para que parezca una foto de catálogo.

Estilo fotografía de producto para cosméticos, luz suave tipo estudio, alta resolución.`;

// Using a placeholder that represents the user's initial request context
// In a real app, this might be pre-loaded or empty. 
// Ideally, the user uploads the image they want.
const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>(DEFAULT_PROMPT);
  const [generationState, setGenerationState] = useState<GenerationState>({
    isLoading: false,
    error: null,
    generatedImage: null,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const base64 = await fileToBase64(file);
        setOriginalImage(base64);
        setGenerationState(prev => ({ ...prev, generatedImage: null, error: null }));
      } catch (err) {
        setGenerationState(prev => ({ ...prev, error: "Failed to load image." }));
      }
    }
  };

  const handleGenerate = async () => {
    if (!originalImage) return;

    setGenerationState({ isLoading: true, error: null, generatedImage: null });

    try {
      const result = await editProductImage(originalImage, prompt);
      setGenerationState({
        isLoading: false,
        error: null,
        generatedImage: result,
      });
    } catch (err: any) {
      setGenerationState({
        isLoading: false,
        error: err.message || "Something went wrong during generation.",
        generatedImage: null,
      });
    }
  };

  const handleDownload = () => {
    if (generationState.generatedImage) {
      downloadImage(generationState.generatedImage, 'lumina-studio-edit.png');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-emerald-500 rounded-lg p-1.5 text-white">
               <SparklesIcon />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">Lumina Studio</span>
          </div>
          <div className="text-sm font-medium text-slate-500 hidden sm:block">
            Powered by Gemini 2.5 Flash Image
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                1. Upload Product
              </h2>
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all duration-200 group
                  ${originalImage ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200 hover:border-emerald-400 hover:bg-slate-50'}
                `}
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleFileUpload}
                />
                
                {originalImage ? (
                  <div className="relative w-full aspect-square max-w-[200px] shadow-sm rounded-lg overflow-hidden">
                    <img src={originalImage} alt="Original" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                       <span className="opacity-0 group-hover:opacity-100 bg-white/90 text-xs font-medium px-3 py-1 rounded-full shadow-sm text-slate-700">Change Image</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="p-3 bg-emerald-100 text-emerald-600 rounded-full mb-3 group-hover:scale-110 transition-transform">
                      <UploadIcon />
                    </div>
                    <p className="text-sm font-medium text-slate-700">Click to upload</p>
                    <p className="text-xs text-slate-400 mt-1">JPG, PNG, WebP up to 10MB</p>
                  </>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h2 className="text-lg font-semibold text-slate-900 mb-4">
                2. Describe Look
              </h2>
              <PromptInput 
                value={prompt} 
                onChange={setPrompt} 
                disabled={generationState.isLoading}
              />
              
              <button
                onClick={handleGenerate}
                disabled={!originalImage || generationState.isLoading}
                className={`mt-6 w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl text-sm font-semibold text-white shadow-md transition-all duration-200
                  ${!originalImage || generationState.isLoading 
                    ? 'bg-slate-300 cursor-not-allowed shadow-none' 
                    : 'bg-emerald-600 hover:bg-emerald-500 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:shadow-sm'}
                `}
              >
                {generationState.isLoading ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <SparklesIcon />
                    <span>Generate Studio Shot</span>
                  </>
                )}
              </button>

              {generationState.error && (
                <div className="mt-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-100">
                  {generationState.error}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Preview */}
          <div className="lg:col-span-8 flex flex-col h-full">
            <div className="flex-1 bg-white rounded-2xl shadow-xl border border-slate-200/60 overflow-hidden relative min-h-[500px] flex items-center justify-center bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
              
              {!originalImage && !generationState.generatedImage && (
                <div className="text-center p-8 max-w-md">
                   <div className="mx-auto w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                      </svg>
                   </div>
                   <h3 className="text-lg font-medium text-slate-900">Ready to Create</h3>
                   <p className="text-slate-500 mt-2">Upload your product photo on the left to start transforming it into a professional marketing asset.</p>
                </div>
              )}

              {generationState.isLoading && (
                <div className="absolute inset-0 bg-white/90 backdrop-blur-sm z-20 flex items-center justify-center">
                  <LoadingSpinner />
                </div>
              )}

              {/* Display Result or Original if no result yet (but uploaded) */}
              {originalImage && !generationState.generatedImage && !generationState.isLoading && (
                 <div className="relative w-full h-full p-8 flex items-center justify-center">
                    <img 
                      src={originalImage} 
                      alt="Preview" 
                      className="max-w-full max-h-[600px] object-contain shadow-2xl rounded-lg"
                    />
                    <div className="absolute top-6 right-6 bg-slate-900/70 text-white px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md">
                      Original
                    </div>
                 </div>
              )}

              {generationState.generatedImage && (
                <div className="relative w-full h-full p-8 flex items-center justify-center group">
                  <img 
                    src={generationState.generatedImage} 
                    alt="Generated Studio Shot" 
                    className="max-w-full max-h-[600px] object-contain shadow-2xl rounded-lg"
                  />
                  <div className="absolute top-6 right-6 bg-emerald-600/90 text-white px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md shadow-lg flex items-center space-x-1">
                    <SparklesIcon />
                    <span>AI Enhanced</span>
                  </div>
                </div>
              )}
            </div>

            {/* Action Bar for Result */}
            {generationState.generatedImage && (
              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleDownload}
                  className="flex items-center space-x-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-slate-800 transition-colors shadow-lg hover:shadow-xl transform active:scale-95 duration-150"
                >
                  <DownloadIcon />
                  <span>Download Asset</span>
                </button>
              </div>
            )}
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
