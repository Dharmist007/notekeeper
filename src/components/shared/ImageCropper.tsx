import React, { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { Info, ZoomIn } from "lucide-react";

interface ImageCropperProps {
  isOpen: boolean;
  onClose: () => void;
  onCropComplete: (croppedImageFile: File) => void;
  imageSrc: string;
  fileName: string;
}

interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

export const ImageCropper: React.FC<ImageCropperProps> = ({
  isOpen,
  onClose,
  onCropComplete,
  imageSrc,
  fileName,
}) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<CropArea | null>(
    null
  );
  const [isProcessing, setIsProcessing] = useState(false);

  const onCropChange = useCallback((crop: { x: number; y: number }) => {
    setCrop(crop);
  }, []);

  const onCropCompleteCallback = useCallback(
    (_croppedArea: CropArea, croppedAreaPixels: CropArea) => {
      setCroppedAreaPixels(croppedAreaPixels);
    },
    []
  );

  const onZoomChange = useCallback((zoom: number) => {
    setZoom(zoom);
  }, []);

  const createImage = (url: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.addEventListener("load", () => resolve(image));
      image.addEventListener("error", (error) => reject(error));
      image.setAttribute("crossOrigin", "anonymous");
      image.src = url;
    });

  const getCroppedImg = async (
    imageSrc: string,
    pixelCrop: CropArea
  ): Promise<Blob> => {
    const image = await createImage(imageSrc);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      throw new Error("Could not get canvas context");
    }

    const { width: cropWidth, height: cropHeight } = pixelCrop;

    // Set canvas size to the cropped area
    canvas.width = cropWidth;
    canvas.height = cropHeight;

    // Enable image smoothing for better quality
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // Draw the cropped image with exact pixel mapping
    ctx.drawImage(
      image,
      Math.round(pixelCrop.x),
      Math.round(pixelCrop.y),
      Math.round(pixelCrop.width),
      Math.round(pixelCrop.height),
      0,
      0,
      Math.round(pixelCrop.width),
      Math.round(pixelCrop.height)
    );

    // Check if the original image has transparency by examining the file extension
    const hasTransparency =
      fileName.toLowerCase().includes(".png") ||
      fileName.toLowerCase().includes(".gif") ||
      fileName.toLowerCase().includes(".webp");

    return new Promise((resolve) => {
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          }
        },
        hasTransparency ? "image/png" : "image/jpeg",
        hasTransparency ? 1.0 : 0.95 // PNG uses 1.0 quality, JPEG uses 0.95
      );
    });
  };

  const handleCropComplete = async () => {
    if (!croppedAreaPixels) return;

    setIsProcessing(true);
    try {
      const croppedImageBlob = await getCroppedImg(imageSrc, croppedAreaPixels);

      // Determine the correct MIME type based on transparency
      const hasTransparency =
        fileName.toLowerCase().includes(".png") ||
        fileName.toLowerCase().includes(".gif") ||
        fileName.toLowerCase().includes(".webp");

      const mimeType = hasTransparency ? "image/png" : "image/jpeg";
      const fileExtension = hasTransparency ? "png" : "jpg";

      // Create a File object from the blob
      const croppedImageFile = new File(
        [croppedImageBlob],
        `cropped_${fileName.replace(/\.[^/.]+$/, "")}.${fileExtension}`,
        { type: mimeType }
      );

      onCropComplete(croppedImageFile);
      onClose();
    } catch (error) {
      console.error("Error cropping image:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl w-[95vw] max-h-[95vh] overflow-hidden p-0">
        <div className="flex flex-col h-full">
          <DialogHeader className="px-6 py-4 border-b border-slate-200 bg-slate-50">
            <DialogTitle className="flex items-center gap-2 text-lg font-semibold text-slate-800">
              Crop Your Logo
              <div className="relative group">
                <button className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-100 hover:bg-blue-200 transition-colors">
                  <Info className="h-3 w-3 text-blue-600" />
                </button>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 hidden group-hover:block z-[60]">
                  <div className="w-80 p-4 bg-slate-800 text-white rounded-lg shadow-lg">
                    <div className="space-y-3">
                      <p className="font-semibold text-base">Best Practices:</p>
                      <ul className="space-y-2 text-sm">
                        <li>• Use 16:9 aspect ratio for best results</li>
                        <li>• Upload HD photos (minimum 1920x1080px)</li>
                        <li>• Ensure logo is centered and well-framed</li>

                        <li>• Avoid text that's too small to read</li>
                      </ul>
                    </div>
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-slate-800"></div>
                  </div>
                </div>
              </div>
            </DialogTitle>
          </DialogHeader>

          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            {/* Cropper Container */}
            <div className="flex-1 min-h-[400px] lg:min-h-[500px] bg-slate-50 relative flex items-center justify-center p-4">
              <div className="w-full max-w-4xl aspect-[16/9]">
                <Cropper
                  image={imageSrc}
                  crop={crop}
                  zoom={zoom}
                  aspect={16 / 9}
                  onCropChange={onCropChange}
                  onCropComplete={onCropCompleteCallback}
                  onZoomChange={onZoomChange}
                  showGrid={true}
                  style={{
                    containerStyle: {
                      width: "100%",
                      height: "100%",
                      position: "relative",
                    },
                  }}
                />
              </div>
            </div>

            {/* Controls Sidebar */}
            <div className="w-full lg:w-80 bg-white border-l border-slate-200 p-6 space-y-6 overflow-y-auto">
              <div className="space-y-4">
                {/* Zoom Control */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700 flex items-center gap-2">
                      <ZoomIn className="h-4 w-4" />
                      Zoom
                    </label>
                    <span className="text-sm font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded">
                      {Math.round(zoom * 100)}%
                    </span>
                  </div>
                  <Slider
                    value={[zoom]}
                    onValueChange={(value) => onZoomChange(value[0])}
                    min={1}
                    max={3}
                    step={0.1}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50">
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={onClose}
                disabled={isProcessing}
              >
                Cancel
              </Button>
              <Button
                onClick={handleCropComplete}
                disabled={isProcessing || !croppedAreaPixels}
                className="bg-blue-600 hover:bg-blue-700 px-6"
              >
                {isProcessing ? "Processing..." : "Crop & Save"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
