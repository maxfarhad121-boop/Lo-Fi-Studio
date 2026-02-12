import React from 'react';
import { ArtStyle, Mood, FontStyle, TextOverlay, GenerationParams } from '../types';
import { ART_STYLES, MOODS, FONT_STYLES, GOOGLE_FONTS_MAP } from '../constants';
import { Wand2, Type, Layout, Palette, Image as ImageIcon, Sparkles, Trash2, Plus } from 'lucide-react';

interface ControlPanelProps {
  params: GenerationParams;
  setParams: React.Dispatch<React.SetStateAction<GenerationParams>>;
  onGenerate: () => void;
  onSurpriseMe: () => void;
  isGenerating: boolean;
  overlays: TextOverlay[];
  setOverlays: React.Dispatch<React.SetStateAction<TextOverlay[]>>;
  onDownload: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  params,
  setParams,
  onGenerate,
  onSurpriseMe,
  isGenerating,
  overlays,
  setOverlays,
  onDownload
}) => {

  const updateOverlay = (id: string, updates: Partial<TextOverlay>) => {
    setOverlays(prev => prev.map(o => o.id === id ? { ...o, ...updates } : o));
  };

  const addOverlay = () => {
    const newOverlay: TextOverlay = {
      id: Date.now().toString(),
      text: 'New Text',
      x: 50,
      y: 50,
      fontSize: 24,
      color: '#ffffff',
      fontFamily: FontStyle.Standard,
      shadow: true,
      opacity: 1
    };
    setOverlays([...overlays, newOverlay]);
  };

  const removeOverlay = (id: string) => {
    setOverlays(prev => prev.filter(o => o.id !== id));
  };

  return (
    <div className="bg-[#161321] h-full flex flex-col border-l border-white/5 overflow-y-auto">
      
      {/* --- Section: Image Generation --- */}
      <div className="p-5 border-b border-white/5 space-y-5">
        <div className="flex items-center gap-2 text-purple-400 mb-2">
          <ImageIcon size={18} />
          <h2 className="font-semibold text-sm uppercase tracking-wider">Background</h2>
        </div>

        <div className="space-y-3">
          <label className="text-xs text-gray-400 uppercase font-bold">Prompt</label>
          <div className="relative">
            <textarea
              value={params.prompt}
              onChange={(e) => setParams({ ...params, prompt: e.target.value })}
              className="w-full bg-[#0f0c1a] border border-white/10 rounded-lg p-3 text-sm text-gray-200 focus:outline-none focus:border-purple-500 transition-colors h-24 resize-none"
              placeholder="Describe your scene..."
            />
            <button
              onClick={onSurpriseMe}
              disabled={isGenerating}
              className="absolute bottom-2 right-2 p-1.5 bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 rounded-md transition-colors"
              title="Enhance / Surprise Prompt"
            >
              <Sparkles size={14} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs text-gray-400 uppercase font-bold">Style</label>
            <select
              value={params.style}
              onChange={(e) => setParams({ ...params, style: e.target.value as ArtStyle })}
              className="w-full bg-[#0f0c1a] border border-white/10 rounded-lg p-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500"
            >
              {ART_STYLES.map(style => <option key={style} value={style}>{style}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs text-gray-400 uppercase font-bold">Mood</label>
            <select
              value={params.mood}
              onChange={(e) => setParams({ ...params, mood: e.target.value as Mood })}
              className="w-full bg-[#0f0c1a] border border-white/10 rounded-lg p-2 text-sm text-gray-200 focus:outline-none focus:border-purple-500"
            >
              {MOODS.map(mood => <option key={mood} value={mood}>{mood}</option>)}
            </select>
          </div>
        </div>

        <button
          onClick={onGenerate}
          disabled={isGenerating}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium py-3 rounded-lg shadow-lg shadow-purple-900/20 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isGenerating ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              Generating...
            </>
          ) : (
            <>
              <Wand2 size={18} />
              Generate Background
            </>
          )}
        </button>
      </div>

      {/* --- Section: Text Overlays --- */}
      <div className="p-5 space-y-6 flex-1">
        <div className="flex items-center justify-between text-purple-400 mb-2">
          <div className="flex items-center gap-2">
            <Type size={18} />
            <h2 className="font-semibold text-sm uppercase tracking-wider">Text Layers</h2>
          </div>
          <button 
            onClick={addOverlay}
            className="text-xs bg-white/5 hover:bg-white/10 text-white px-2 py-1 rounded flex items-center gap-1 transition-colors"
          >
            <Plus size={12} /> Add
          </button>
        </div>

        <div className="space-y-6">
          {overlays.length === 0 && (
             <div className="text-center py-8 text-gray-600 text-sm italic border-2 border-dashed border-white/5 rounded-lg">
               No text layers. Add one to start.
             </div>
          )}
          
          {overlays.map((overlay, index) => (
            <div key={overlay.id} className="bg-[#0f0c1a] border border-white/5 rounded-lg p-3 space-y-3 group hover:border-white/10 transition-colors">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={overlay.text}
                  onChange={(e) => updateOverlay(overlay.id, { text: e.target.value })}
                  className="flex-1 bg-transparent border-b border-white/10 focus:border-purple-500 text-white pb-1 text-sm focus:outline-none font-medium"
                  placeholder="Enter text..."
                />
                <button 
                  onClick={() => removeOverlay(overlay.id)}
                  className="text-gray-600 hover:text-red-400 transition-colors"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              {/* Controls Grid */}
              <div className="grid grid-cols-2 gap-3">
                {/* Font Family */}
                <div className="col-span-2">
                  <label className="text-[10px] text-gray-500 uppercase font-bold block mb-1">Font</label>
                  <select
                    value={overlay.fontFamily}
                    onChange={(e) => updateOverlay(overlay.id, { fontFamily: e.target.value as FontStyle })}
                    className="w-full bg-[#161321] border border-white/10 rounded px-2 py-1 text-xs text-gray-300"
                    style={{ fontFamily: GOOGLE_FONTS_MAP[overlay.fontFamily] }}
                  >
                    {FONT_STYLES.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>

                {/* Color */}
                <div>
                   <label className="text-[10px] text-gray-500 uppercase font-bold block mb-1">Color</label>
                   <div className="flex items-center gap-2">
                      <input 
                        type="color" 
                        value={overlay.color}
                        onChange={(e) => updateOverlay(overlay.id, { color: e.target.value })}
                        className="w-6 h-6 rounded cursor-pointer bg-transparent border-none p-0"
                      />
                      <span className="text-xs text-gray-400 uppercase">{overlay.color}</span>
                   </div>
                </div>

                {/* Size */}
                <div>
                  <label className="text-[10px] text-gray-500 uppercase font-bold block mb-1">Size: {overlay.fontSize}px</label>
                  <input 
                    type="range" 
                    min="10" 
                    max="100" 
                    value={overlay.fontSize}
                    onChange={(e) => updateOverlay(overlay.id, { fontSize: parseInt(e.target.value) })}
                    className="w-full accent-purple-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                
                 {/* Position X */}
                 <div>
                  <label className="text-[10px] text-gray-500 uppercase font-bold block mb-1">Pos X: {Math.round(overlay.x)}%</label>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={overlay.x}
                    onChange={(e) => updateOverlay(overlay.id, { x: parseInt(e.target.value) })}
                    className="w-full accent-purple-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                 {/* Position Y */}
                 <div>
                  <label className="text-[10px] text-gray-500 uppercase font-bold block mb-1">Pos Y: {Math.round(overlay.y)}%</label>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={overlay.y}
                    onChange={(e) => updateOverlay(overlay.id, { y: parseInt(e.target.value) })}
                    className="w-full accent-purple-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                
                {/* Opacity & Shadow */}
                <div className="col-span-2 flex items-center justify-between pt-1">
                   <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        id={`shadow-${overlay.id}`}
                        checked={overlay.shadow}
                        onChange={(e) => updateOverlay(overlay.id, { shadow: e.target.checked })}
                        className="rounded border-white/20 bg-white/5 accent-purple-500"
                      />
                      <label htmlFor={`shadow-${overlay.id}`} className="text-xs text-gray-400">Drop Shadow</label>
                   </div>
                   
                   <div className="flex items-center gap-1 w-24">
                      <span className="text-[10px] text-gray-500">OP:</span>
                      <input 
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={overlay.opacity}
                        onChange={(e) => updateOverlay(overlay.id, { opacity: parseFloat(e.target.value) })}
                        className="w-full accent-purple-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                      />
                   </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* --- Footer Download --- */}
      <div className="p-5 border-t border-white/5 bg-[#0f0c1a]">
        <button 
          onClick={onDownload}
          className="w-full bg-white text-black hover:bg-gray-100 font-bold py-3 rounded-lg shadow-lg transition-colors flex items-center justify-center gap-2"
        >
          <Layout size={18} />
          Download Thumbnail
        </button>
      </div>

    </div>
  );
};

export default ControlPanel;