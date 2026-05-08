import React, { useCallback, useState } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImageUploaderProps {
  onImageSelect: (imageUrl: string) => void;
  disabled?: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, disabled }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFile = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      onImageSelect(url);
    }
  }, [onImageSelect]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const clearImage = useCallback(() => {
    setPreviewUrl(null);
  }, []);

  if (previewUrl) {
    return (
      <div className="relative w-full animate-scale-in">
        <div className="relative overflow-hidden rounded-2xl shadow-elevated">
          <img 
            src={previewUrl} 
            alt="Uploaded interior" 
            className="w-full h-auto max-h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
        </div>
        {!disabled && (
          <button
            onClick={clearImage}
            className="absolute top-4 right-4 p-2 rounded-full bg-card/90 backdrop-blur-sm text-foreground shadow-medium hover:bg-card transition-all duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`
        relative w-full min-h-[400px] rounded-2xl border-2 border-dashed
        transition-all duration-300 cursor-pointer
        ${isDragging 
          ? 'border-primary bg-primary/5 scale-[1.02]' 
          : 'border-border hover:border-primary/50 hover:bg-secondary/50'
        }
      `}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        disabled={disabled}
      />
      
      <div className="absolute inset-0 flex flex-col items-center justify-center p-8 pointer-events-none">
        <div className={`
          p-6 rounded-2xl mb-6 transition-all duration-300
          ${isDragging ? 'bg-primary/10 scale-110' : 'bg-secondary'}
        `}>
          {isDragging ? (
            <ImageIcon className="w-12 h-12 text-primary animate-pulse-soft" />
          ) : (
            <Upload className="w-12 h-12 text-muted-foreground" />
          )}
        </div>
        
        <h3 className="font-display text-2xl text-foreground mb-2">
          {isDragging ? 'Drop your image here' : 'Upload Interior Photo'}
        </h3>
        <p className="text-muted-foreground text-center max-w-sm mb-6">
          Drag and drop an image of your room, or click to browse. 
          We'll analyze it and provide personalized design recommendations.
        </p>
        
        <Button variant="elegant" size="lg" className="pointer-events-none">
          <Upload className="w-4 h-4 mr-2" />
          Choose Image
        </Button>
      </div>
    </div>
  );
};

export default ImageUploader;
