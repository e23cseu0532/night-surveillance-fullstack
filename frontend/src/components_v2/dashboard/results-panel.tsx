"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import {
  UploadCloud,
  Loader2,
  FileImage,
  X,
  UserCheck,
  UserX,
  BarChart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Analysis, Face } from "@/types";
import { cn } from "@/lib/utils";

interface ResultsPanelProps {
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
  onAnalyze: () => void;
  isLoading: boolean;
  analysis: Analysis | null;
}

const formatBytes = (bytes: number, decimals = 2) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
};

export function ResultsPanel({
  onFileSelect,
  selectedFile,
  onAnalyze,
isLoading,
  analysis,
}: ResultsPanelProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [imageRenderSize, setImageRenderSize] = useState({
    width: 0,
    height: 0,
  });
  
  const previewUrl = selectedFile ? URL.createObjectURL(selectedFile) : null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleDragEvents = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };
  
  const handleImageLoad = useCallback(() => {
    if (imageRef.current) {
      setImageRenderSize({
        width: imageRef.current.width,
        height: imageRef.current.height,
      });
    }
  }, []);

  useEffect(() => {
    handleImageLoad();
    window.addEventListener('resize', handleImageLoad);
    return () => window.removeEventListener('resize', handleImageLoad);
  }, [analysis, handleImageLoad]);

  const faces = analysis?.result.faces ?? [];
  const originalSize = analysis?.originalImageSize;

  const renderBoundingBoxes = () => {
    if (!originalSize || !imageRenderSize.width || !imageRenderSize.height) return null;

    const xScale = imageRenderSize.width / originalSize.width;
    const yScale = imageRenderSize.height / originalSize.height;

    return faces.map((face, index) => {
      const { bbox, is_intruder, identity, confidence } = face;
      const [x1, y1, x2, y2] = bbox;

      const style = {
        left: `${x1 * xScale}px`,
        top: `${y1 * yScale}px`,
        width: `${(x2 - x1) * xScale}px`,
        height: `${(y2 - y1) * yScale}px`,
      };

      const label = `${identity ?? "Unknown"} (${(confidence * 100).toFixed(1)}%)`;

      return (
        <div
          key={index}
          className={cn(
            "absolute border-2 rounded-md transition-all duration-300 group",
            is_intruder
              ? "border-red-500 shadow-md shadow-red-500/50"
              : "border-green-500 shadow-md shadow-green-500/50"
          )}
          style={style}
        >
          <div
            className={cn(
              "absolute -top-6 left-0 text-xs px-1.5 py-0.5 rounded-t-md text-white whitespace-nowrap",
              is_intruder ? "bg-red-500" : "bg-green-500"
            )}
          >
            {label}
          </div>
        </div>
      );
    });
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-headline">Analysis & Results</CardTitle>
        <CardDescription>
          Upload an image to detect and recognize individuals.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {selectedFile ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-lg bg-muted/50">
              <div className="flex items-center gap-3">
                <FileImage className="h-6 w-6 text-primary" />
                <div>
                  <p className="text-sm font-medium">{selectedFile.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatBytes(selectedFile.size)}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onFileSelect(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <Button
              onClick={onAnalyze}
              disabled={isLoading}
              className="w-full"
              size="lg"
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <BarChart className="mr-2 h-4 w-4" />
              )}
              {isLoading ? "Analyzing..." : "Analyze Image"}
            </Button>
          </div>
        ) : (
          <div
            className={cn(
              "relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors",
              isDragging && "border-primary bg-accent"
            )}
            onDragEnter={handleDragEvents}
            onDragLeave={handleDragEvents}
            onDragOver={handleDragEvents}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
          >
            <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-4 font-semibold">
              Click to upload or drag & drop
            </p>
            <p className="text-sm text-muted-foreground">
              PNG or JPG images
            </p>
            <input
              ref={inputRef}
              type="file"
              className="hidden"
              accept="image/png, image/jpeg"
              onChange={handleFileChange}
            />
          </div>
        )}

        {analysis && (
          <div className="space-y-6">
            <Card>
              <CardContent className="p-4">
                <div className="relative mx-auto w-full max-w-full overflow-hidden rounded-md">
                   <Image
                    ref={imageRef}
                    src={URL.createObjectURL(analysis.file)}
                    alt="Analysis Preview"
                    width={analysis.originalImageSize.width}
                    height={analysis.originalImageSize.height}
                    className="w-full h-auto object-contain"
                    onLoad={handleImageLoad}
                  />
                  {renderBoundingBoxes()}
                </div>
              </CardContent>
            </Card>

            {faces.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>No persons or faces detected in this image.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">#</TableHead>
                      <TableHead>Identity</TableHead>
                      <TableHead>Confidence</TableHead>
                      <TableHead>Intruder?</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {faces.map((face, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{index + 1}</TableCell>
                        <TableCell>{face.identity || "Unknown"}</TableCell>
                        <TableCell>
                          {(face.confidence * 100).toFixed(1)}%
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              face.is_intruder ? "destructive" : "default"
                            }
                            className={cn(!face.is_intruder && "bg-green-500 hover:bg-green-600")}
                          >
                            {face.is_intruder ? (
                              <UserX className="mr-1 h-3.5 w-3.5" />
                            ) : (
                              <UserCheck className="mr-1 h-3.5 w-3.5" />
                            )}
                            {face.is_intruder ? "Yes" : "No"}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        )}
        {!analysis && !isLoading && selectedFile && (
          <div className="text-center py-8 text-muted-foreground">
            <p>Click "Analyze Image" to process the selected file.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
