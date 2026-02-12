import React, { useState, useRef } from 'react';
import { ArtStyle, Mood, GenerationParams, TextOverlay, FontStyle } from './types';
import { DEFAULT_PROMPT, DEFAULT_STYLE, DEFAULT_MOOD } from './constants';
import ControlPanel from './components/ControlPanel';
import ThumbnailCanvas, { ThumbnailCanvasHandle } from './components/ThumbnailCanvas';
import { generateThumbnailImage, generateCreativePrompt } from './services/geminiService';
import { Music2, Github } from 'lucide-react';

const App: React.FC = () => {
  const [params, setParams] = useState<GenerationParams>({
    prompt: DEFAULT_PROMPT,
    style: DEFAULT_STYLE,
    mood: DEFAULT_MOOD,
    aspectRatio: '16:9'
  });

  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [overlays, setOverlays] = useState<TextOverlay[]>([
    {
      id: '1',
      text: 'Lofi Beats to Study/Relax To',
      x: 50,
      y: 50,
      fontSize: 40,
      color: '#ffffff',
      fontFamily: FontStyle.Retro,
      shadow: true,
      opacity: 1
    }
  ]);

  const canvasRef = useRef<ThumbnailCanvasHandle>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const imageBase64 = await generateThumbnailImage(params.prompt, params.style, params.mood);
      setGeneratedImage(imageBase64);
    } catch (error) {
      console.error("Failed to generate image", error);
      alert("Failed to generate image. Please check your API key and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSurpriseMe = async () => {
    setIsGenerating(true);
    try {
      const creativePrompt = await generateCreativePrompt(params.prompt || "lo-fi study");
      setParams(prev => ({ ...prev, prompt: creativePrompt }));
    } catch (error) {
      console.error("Failed to generate prompt", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (canvasRef.current) {
      canvasRef.current.downloadImage();
    }
  };

  return (
    <div className="h-screen w-full flex overflow-hidden bg-[#0f0c1a] text-white">
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Background Ambient Glow */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
           <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-purple-900/20 blur-[120px] rounded-full"></div>
           <div className="absolute top-[30%] -right-[10%] w-[40%] h-[60%] bg-indigo-900/20 blur-[100px] rounded-full"></div>
        </div>

        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 z-10 bg-[#0f0c1a]/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-purple-900/40">
                <Music2 size={18} className="text-white" />
             </div>
             <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
               Lo-Fi Studio
             </h1>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-xs text-gray-500 uppercase font-medium tracking-widest">AI Powered Thumbnail Gen</span>
             <a href="#" className="text-gray-400 hover:text-white transition-colors">
               <Github size={20} />
             </a>
          </div>
        </header>

        {/* Canvas Area */}
        <main className="flex-1 flex items-center justify-center p-8 z-10 overflow-y-auto">
          <div className="max-w-5xl w-full">
            <ThumbnailCanvas 
              ref={canvasRef}
              backgroundImage={generatedImage} 
              overlays={overlays}
              isGenerating={isGenerating}
            />
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-white/5 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
                  <h3 className="font-semibold text-purple-300 mb-1">Step 1: Dream</h3>
                  <p className="text-sm text-gray-400">Describe your ideal cozy scene or let AI surprise you with a creative prompt.</p>
               </div>
               <div className="bg-white/5 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
                  <h3 className="font-semibold text-indigo-300 mb-1">Step 2: Generate</h3>
                  <p className="text-sm text-gray-400">Create a unique, high-quality background using the Gemini AI model.</p>
               </div>
               <div className="bg-white/5 rounded-xl p-4 border border-white/5 backdrop-blur-sm">
                  <h3 className="font-semibold text-pink-300 mb-1">Step 3: Customize</h3>
                  <p className="text-sm text-gray-400">Add text, choose retro fonts, and position elements to fit your vibe.</p>
               </div>
            </div>
          </div>
        </main>
      </div>

      {/* Sidebar Controls */}
      <div className="w-96 h-full z-20 shadow-2xl">
        <ControlPanel 
          params={params}
          setParams={setParams}
          onGenerate={handleGenerate}
          onSurpriseMe={handleSurpriseMe}
          isGenerating={isGenerating}
          overlays={overlays}
          setOverlays={setOverlays}
          onDownload={handleDownload}
        />
      </div>
    </div>
  );
};

export default App;
