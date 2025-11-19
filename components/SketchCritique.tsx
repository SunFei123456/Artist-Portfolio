import React, { useState, useRef } from 'react';
import { Upload, Sparkles, RefreshCw, AlertCircle } from 'lucide-react';
import { analyzeSketch } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

export const SketchCritique: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [critique, setCritique] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Reset previous state
    setCritique(null);
    setError(null);

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      // Extract base64 data and mime type
      // result looks like "data:image/jpeg;base64,/9j/4AAQ..."
      const base64Data = result.split(',')[1];
      const type = result.split(';')[0].split(':')[1];
      
      setImage(result); // Set full string for preview
      setMimeType(type);
    };
    reader.readAsDataURL(file);
  };

  const triggerAnalyze = async () => {
    if (!image) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // We need to pass just the base64 part to the service
      const base64Data = image.split(',')[1];
      const result = await analyzeSketch(base64Data, mimeType);
      setCritique(result);
    } catch (err) {
      setError("The muse could not connect. Please check your API key or internet connection.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setCritique(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <section className="min-h-screen pt-12 pb-24 px-4 md:px-12 bg-[#1a1a1a] text-[#f5f5f0]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl text-gold mb-4">The Digital Muse</h2>
          <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">
            Upload a sketch or a work-in-progress. Our AI art critic will analyze composition, mood, and technique to offer a constructive, poetic critique.
          </p>
        </div>

        <div className="bg-[#252525] border border-gray-800 rounded-xl p-6 md:p-12 shadow-2xl">
          
          {!image ? (
            <div 
              className="border-2 border-dashed border-gray-700 rounded-lg h-64 flex flex-col items-center justify-center cursor-pointer hover:border-gold hover:bg-white/5 transition-all group"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="text-gray-500 group-hover:text-gold mb-4 transition-colors" size={48} />
              <p className="text-gray-400 group-hover:text-gray-200 font-serif text-lg">Click to upload your canvas</p>
              <p className="text-xs text-gray-600 mt-2">JPG, PNG up to 5MB</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*"
              />
            </div>
          ) : (
            <div className="space-y-8">
              {/* Image Preview */}
              <div className="relative w-full max-h-[500px] flex justify-center bg-black/50 rounded-lg overflow-hidden p-4">
                 <img src={image} alt="Upload preview" className="max-h-[400px] object-contain" />
                 <button 
                    onClick={reset}
                    className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full hover:bg-red-900/80 transition-colors"
                    title="Remove image"
                 >
                    <RefreshCw size={16} />
                 </button>
              </div>

              {/* Action Button */}
              {!critique && !loading && (
                <div className="flex justify-center">
                   <button 
                     onClick={triggerAnalyze}
                     className="flex items-center gap-3 bg-gold text-charcoal px-8 py-4 rounded-full font-bold tracking-widest hover:bg-white transition-all shadow-lg hover:shadow-gold/20"
                   >
                     <Sparkles size={20} />
                     ASK THE MUSE
                   </button>
                </div>
              )}

              {/* Loading State */}
              {loading && (
                <div className="text-center py-12 space-y-4">
                   <div className="inline-block w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
                   <p className="font-serif text-xl animate-pulse text-gold">Analyzing brushstrokes & emotion...</p>
                </div>
              )}

              {/* Error State */}
              {error && (
                <div className="bg-red-900/20 border border-red-800 p-4 rounded-lg flex items-center gap-4 text-red-200">
                  <AlertCircle />
                  <p>{error}</p>
                </div>
              )}

              {/* Result */}
              {critique && (
                <div className="animate-in fade-in slide-in-from-bottom-10 duration-700">
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-gold to-transparent mb-8 opacity-50"></div>
                  <div className="prose prose-invert prose-p:font-light prose-headings:font-serif prose-headings:text-gold prose-blockquote:border-l-gold max-w-none">
                    <ReactMarkdown>{critique}</ReactMarkdown>
                  </div>
                  <div className="mt-12 flex justify-center">
                     <button onClick={reset} className="text-gray-500 hover:text-gold text-sm uppercase tracking-widest border border-gray-700 hover:border-gold px-6 py-2 rounded-full transition-all">
                        Analyze Another Piece
                     </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};