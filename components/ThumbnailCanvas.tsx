import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import { TextOverlay } from '../types';
import { GOOGLE_FONTS_MAP } from '../constants';

interface ThumbnailCanvasProps {
  backgroundImage: string | null;
  overlays: TextOverlay[];
  isGenerating: boolean;
}

export interface ThumbnailCanvasHandle {
  downloadImage: () => void;
}

const ThumbnailCanvas = forwardRef<ThumbnailCanvasHandle, ThumbnailCanvasProps>(
  ({ backgroundImage, overlays, isGenerating }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Expose download method to parent
    useImperativeHandle(ref, () => ({
      downloadImage: () => {
        const canvas = canvasRef.current;
        if (canvas) {
          const link = document.createElement('a');
          link.download = `lofi-thumbnail-${Date.now()}.png`;
          link.href = canvas.toDataURL('image/png');
          link.click();
        }
      }
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Set canvas dimensions to standard 16:9 thumbnail resolution (1280x720)
      // We scale it down via CSS for display, but render at high res for download
      canvas.width = 1280;
      canvas.height = 720;

      // Clear
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Background
      if (backgroundImage) {
        const img = new Image();
        img.src = backgroundImage;
        img.onload = () => {
          // Draw image covering the canvas (cover)
          // Since we requested 16:9 from Gemini, it should match perfectly, but let's be safe
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          drawOverlays(ctx);
        };
      } else {
        // Placeholder background
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw grid pattern for empty state
        ctx.strokeStyle = '#2a2a4e';
        ctx.lineWidth = 1;
        const gridSize = 40;
        for(let x=0; x<canvas.width; x+=gridSize) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
        for(let y=0; y<canvas.height; y+=gridSize) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }

        ctx.fillStyle = '#4a4e69';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Generated Image Will Appear Here', canvas.width / 2, canvas.height / 2);
        drawOverlays(ctx);
      }
      
      // If we don't have a background image loaded yet (or it's null), we still want to draw overlays immediately 
      // (img.onload handles the async image loading case)
      if (!backgroundImage) {
         drawOverlays(ctx);
      }

    }, [backgroundImage, overlays]);

    const drawOverlays = (ctx: CanvasRenderingContext2D) => {
      overlays.forEach(overlay => {
        const xPos = (overlay.x / 100) * ctx.canvas.width;
        const yPos = (overlay.y / 100) * ctx.canvas.height;

        ctx.save();
        
        // Font settings
        // Map the font family enum to the actual CSS font string
        const fontStack = GOOGLE_FONTS_MAP[overlay.fontFamily] || 'sans-serif';
        // Need to clean the stack string for canvas font property (remove quotes if needed or just use name)
        // Canvas font string format: "style variant weight size/line-height family"
        // Let's simplify and just grab the family name if possible, or pass the full stack
        
        // Basic mapping to ensure canvas reads it correctly
        let fontFamily = 'Inter';
        if (overlay.fontFamily.includes('VT323')) fontFamily = 'VT323';
        if (overlay.fontFamily.includes('Pacifico')) fontFamily = 'Pacifico';
        if (overlay.fontFamily.includes('Comfortaa')) fontFamily = 'Comfortaa';
        if (overlay.fontFamily.includes('Abril')) fontFamily = 'Abril Fatface';
        
        ctx.font = `${overlay.fontSize * 3}px ${fontFamily}`; // Scale font size for 720p canvas
        ctx.fillStyle = overlay.color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.globalAlpha = overlay.opacity;

        if (overlay.shadow) {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
          ctx.shadowBlur = 8;
          ctx.shadowOffsetX = 4;
          ctx.shadowOffsetY = 4;
        }

        ctx.fillText(overlay.text, xPos, yPos);
        ctx.restore();
      });
    };

    return (
      <div ref={containerRef} className="w-full aspect-video rounded-lg overflow-hidden shadow-2xl border-2 border-indigo-900/50 relative group">
        <canvas ref={canvasRef} className="w-full h-full object-contain" />
        {isGenerating && (
          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center backdrop-blur-sm z-10">
             <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent mb-4"></div>
             <p className="text-purple-200 font-medium animate-pulse">Dreaming up a scene...</p>
          </div>
        )}
      </div>
    );
  }
);

ThumbnailCanvas.displayName = 'ThumbnailCanvas';
export default ThumbnailCanvas;
