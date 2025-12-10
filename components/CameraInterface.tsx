import React, { useRef, useState, useEffect } from 'react';
import { Camera, Upload, Image as ImageIcon, Loader2, RefreshCw, X } from 'lucide-react';
import AccessibleButton from './AccessibleButton';

interface CameraInterfaceProps {
  onImageSelected: (base64: string) => void;
  isLoading: boolean;
  demoImage?: string;
  highContrast?: boolean;
}

const CameraInterface: React.FC<CameraInterfaceProps> = ({ 
  onImageSelected, 
  isLoading, 
  demoImage,
  highContrast = false
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [error, setError] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [cameraPermissionError, setCameraPermissionError] = useState(false);

  // Cleanup stream on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      setError(null);
      setCameraPermissionError(false);
      
      // Request high resolution for better OCR results
      const constraints = {
        video: { 
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      };

      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(mediaStream);
      setIsCameraOpen(true);
      
      // Slight delay to ensure video element is rendered
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      }, 100);
    } catch (err) {
      console.error("Camera access error:", err);
      setCameraPermissionError(true);
      setError("Could not access camera. Please check permissions or use Upload.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsCameraOpen(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9); // High quality JPEG
        stopCamera();
        onImageSelected(dataUrl);
      }
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setError(null);
    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      setError("Image is too large. Please choose a smaller image.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      onImageSelected(result);
    };
    reader.onerror = () => {
      setError("Failed to read image file.");
    };
    reader.readAsDataURL(file);
  };

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const loadDemo = async () => {
    if (!demoImage) return;
    try {
      const response = await fetch(demoImage);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelected(reader.result as string);
      };
      reader.readAsDataURL(blob);
    } catch (e) {
      setError("Could not load demo image.");
    }
  };

  const borderColor = highContrast ? "border-yellow-400" : "border-[#1a237e]";
  const textColor = highContrast ? "text-yellow-400" : "text-[#1a237e]";
  const loadingColor = highContrast ? "text-yellow-400" : "text-[#1a237e]";

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-6" role="status" aria-live="polite">
        <Loader2 className={`w-24 h-24 animate-spin ${loadingColor}`} />
        <p className={`text-3xl font-bold ${textColor}`}>Analyzing...</p>
        <p className={`text-xl ${highContrast ? 'text-white' : 'text-gray-600'}`}>Please wait a moment.</p>
      </div>
    );
  }

  // Live Camera View
  if (isCameraOpen && !cameraPermissionError) {
    return (
      <div className="flex flex-col w-full max-w-2xl mx-auto space-y-4">
        <div className={`relative w-full bg-black rounded-xl overflow-hidden aspect-[3/4] md:aspect-video shadow-xl border-4 ${borderColor}`}>
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            className="w-full h-full object-cover"
          />
          <canvas ref={canvasRef} className="hidden" />
          
          <button 
            onClick={stopCamera}
            className="absolute top-4 right-4 p-3 bg-white/20 text-white rounded-full backdrop-blur-md hover:bg-white/30 transition-all focus:outline-none focus:ring-4 focus:ring-yellow-400"
            aria-label="Close Camera"
          >
            <X size={32} />
          </button>
        </div>

        <AccessibleButton
          label="Capture Photo"
          icon={Camera}
          onClick={capturePhoto}
          variant="primary"
          highContrast={highContrast}
          className="min-h-[100px] text-2xl"
        />
      </div>
    );
  }

  // Default View
  return (
    <div className="flex flex-col space-y-6 w-full max-w-2xl mx-auto p-4">
      {error && (
        <div className="bg-red-100 border-l-8 border-red-700 p-6 rounded" role="alert">
          <p className="text-xl font-bold text-red-900">Error</p>
          <p className="text-lg text-red-800">{error}</p>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
        id="camera-input"
      />

      {/* Main Camera Button - Now toggles live view */}
      <AccessibleButton
        label="Open Camera"
        subLabel="Take a photo now"
        icon={Camera}
        onClick={startCamera}
        variant="primary"
        highContrast={highContrast}
        className="min-h-[140px] text-2xl"
      />

      <div className="grid grid-cols-2 gap-4">
        {/* Upload Button */}
        <AccessibleButton
          label="Upload File"
          icon={Upload}
          onClick={handleUploadClick}
          variant="secondary"
          highContrast={highContrast}
        />

        {/* Demo Button */}
        <AccessibleButton
          label="Try Example"
          icon={ImageIcon}
          onClick={loadDemo}
          variant="secondary"
          disabled={!demoImage}
          highContrast={highContrast}
        />
      </div>
      
      <p className={`text-center text-lg mt-4 px-4 ${highContrast ? 'text-yellow-400' : 'text-gray-700'}`}>
        Tap "Open Camera" to use the viewfinder, or "Upload File" to pick an image from your device.
      </p>
    </div>
  );
};

export default CameraInterface;