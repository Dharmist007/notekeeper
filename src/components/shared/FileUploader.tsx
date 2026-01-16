import React, { useState } from "react";
import { Upload, X } from "lucide-react";

interface FileUploaderProps {
  title: string;
  allowMultiple?: boolean;
  acceptedFileTypes?: string;
  onFilesChange: (files: File[]) => void;
  maxFiles?: number;
  files: File[];
  showPreview?: boolean;
}

const FileUploader: React.FC<FileUploaderProps> = ({
  title,
  allowMultiple = false,
  acceptedFileTypes = "*",
  onFilesChange,
  maxFiles = 5,
  files = [],
  showPreview = true,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files);
      const validFiles = newFiles.slice(0, maxFiles - files.length);
      onFilesChange([...files, ...validFiles]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      const validFiles = newFiles.slice(0, maxFiles - files.length);
      onFilesChange([...files, ...validFiles]);
    }
  };

  const removeFile = (index: number) => {
    const newFiles = [...files];
    newFiles.splice(index, 1);
    onFilesChange(newFiles);
  };

  // Preview placeholder based on file type
  const renderPlaceholder = (file: File) => {
    // Show image preview for image files regardless of fileType prop
    if (file.type.startsWith("image/")) {
      return (
        <div className="relative h-full w-full">
          <img
            src={URL.createObjectURL(file)}
            alt="Preview"
            className="h-full w-full object-cover rounded-md"
          />
        </div>
      );
    }
    // Show PDF preview for PDF files
    else if (file.type === "application/pdf") {
      return (
        <div className="flex flex-col items-center justify-center h-full w-full bg-red-50 rounded-md">
          <div className="text-red-600 text-xs font-medium">PDF</div>
          <div className="text-xs text-gray-500 mt-1 truncate w-full text-center px-1">
            {file.name.split(".")[0]}
          </div>
        </div>
      );
    }
    // Show document preview for other file types
    else {
      const extension = file.name.split(".").pop()?.toUpperCase() || "DOC";
      return (
        <div className="flex flex-col items-center justify-center h-full w-full bg-blue-50 rounded-md">
          <div className="text-blue-600 text-xs font-medium">{extension}</div>
          <div className="text-xs text-gray-500 mt-1 truncate w-full text-center px-1">
            {file.name.split(".")[0]}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="w-full mb-6">
      {files.length < maxFiles && (
        <h3 className="text-sm font-medium text-gray-700 mb-2">{title}</h3>
      )}

      {showPreview && (
        <div className="grid grid-cols-4 gap-4 mb-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="relative h-24 border rounded-md bg-gray-50"
            >
              {renderPlaceholder(file)}
              <button
                type="button"
                onClick={() => removeFile(index)}
                className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow border text-red-500 hover:text-red-700"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upload area - always visible */}
      {files.length < maxFiles && (
        <div
          className={`h-24 border-2 border-dashed rounded-md flex items-center justify-center cursor-pointer ${
            isDragging
              ? "border-primary bg-primary/10"
              : "border-gray-300 hover:border-primary"
          }`}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClick={() => document.getElementById(`fileInput-${title}`)?.click()}
        >
          <input
            id={`fileInput-${title}`}
            type="file"
            multiple={allowMultiple}
            accept={acceptedFileTypes}
            onChange={handleFileChange}
            className="hidden"
          />
          <div className="text-center p-4">
            <Upload size={24} className="mx-auto text-gray-400" />
            <span className="mt-2 block text-xs text-gray-500">Upload</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUploader;
