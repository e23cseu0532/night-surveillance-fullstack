"use client";

import { useState } from "react";
import type { Analysis, HealthStatus } from "@/types";
import { runInference } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { v4 as uuidv4 } from 'uuid';
import { Header } from "@/components/dashboard/header";
import { StatusPanel } from "@/components/dashboard/status-panel";
import { ResultsPanel } from "@/components_v2/dashboard/results-panel";
import { HistoryPanel } from "@/components/dashboard/history-panel";

// Since uuid is not available in the environment, let's polyfill it.
const v4 = () => (Date.now().toString(36) + Math.random().toString(36).substring(2));

export default function Home() {
  const { toast } = useToast();
  const [healthStatus, setHealthStatus] = useState<HealthStatus | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [selectedAnalysisId, setSelectedAnalysisId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [originalImageSize, setOriginalImageSize] = useState<{width: number, height: number} | null>(null);


  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file);
    if (file) {
      const img = new Image();
      img.onload = () => {
        setOriginalImageSize({ width: img.width, height: img.height });
      };
      img.src = URL.createObjectURL(file);
    } else {
      setOriginalImageSize(null);
    }

    // When a new file is selected, it's a new analysis, so clear previous results
    const currentAnalysis = analyses.find(a => a.id === selectedAnalysisId);
    if(currentAnalysis && currentAnalysis.file !== file) {
      setSelectedAnalysisId(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      toast({
        variant: "destructive",
        title: "No file selected",
        description: "Please choose an image to analyze.",
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await runInference(selectedFile);
      const newAnalysis: Analysis = {
        id: v4(),
        timestamp: Date.now(),
        fileName: selectedFile.name,
        fileSize: selectedFile.size,
        file: selectedFile,
        result: result,
        originalImageSize: originalImageSize!,
      };

      setAnalyses(prev => [newAnalysis, ...prev.slice(0, 9)]);
      setSelectedAnalysisId(newAnalysis.id);

    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "An unknown error occurred.",
      });
      setSelectedAnalysisId(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleHistorySelect = (analysisId: string) => {
    setSelectedAnalysisId(analysisId);
    const selected = analyses.find(a => a.id === analysisId);
    if(selected) {
      setSelectedFile(selected.file);
    }
  };

  const selectedAnalysis = analyses.find(a => a.id === selectedAnalysisId) ?? null;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-3 flex flex-col gap-6">
            <StatusPanel
              healthStatus={healthStatus}
              setHealthStatus={setHealthStatus}
            />
            <HistoryPanel analyses={analyses} onSelect={handleHistorySelect} selectedAnalysisId={selectedAnalysisId} />
          </div>
          <div className="lg:col-span-9">
            <ResultsPanel
              onFileSelect={handleFileSelect}
              selectedFile={selectedFile}
              onAnalyze={handleAnalyze}
              isLoading={isLoading}
              analysis={selectedAnalysis}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
