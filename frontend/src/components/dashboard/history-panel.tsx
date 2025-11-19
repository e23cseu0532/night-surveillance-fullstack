"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { History, UserX, Users } from "lucide-react";
import type { Analysis } from "@/types";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

interface HistoryPanelProps {
  analyses: Analysis[];
  onSelect: (analysisId: string) => void;
  selectedAnalysisId: string | null;
}

export function HistoryPanel({ analyses, onSelect, selectedAnalysisId }: HistoryPanelProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium font-headline">
          Recent Analyses
        </CardTitle>
        <History className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[250px] pr-4">
          {analyses.length === 0 ? (
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              <p>No analyses yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {analyses.map((analysis) => {
                const facesCount = analysis.result.faces.length;
                const intrudersCount = analysis.result.faces.filter(
                  (f) => f.is_intruder
                ).length;
                return (
                  <button
                    key={analysis.id}
                    onClick={() => onSelect(analysis.id)}
                    className={cn(
                        "w-full text-left p-3 rounded-lg border transition-colors",
                        selectedAnalysisId === analysis.id ? "bg-accent border-primary" : "bg-card hover:bg-accent"
                    )}
                  >
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium truncate pr-2">
                        {analysis.fileName}
                        </p>
                        <p className="text-xs text-muted-foreground whitespace-nowrap">
                            {formatDistanceToNow(analysis.timestamp, { addSuffix: true })}
                        </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1" title={`${facesCount} faces detected`}>
                          <Users className="h-3.5 w-3.5" />
                          <span>{facesCount}</span>
                        </div>
                        <div className="flex items-center gap-1" title={`${intrudersCount} intruders detected`}>
                          <UserX className={cn("h-3.5 w-3.5", intrudersCount > 0 ? 'text-destructive' : '')} />
                          <span>{intrudersCount}</span>
                        </div>
                      </div>
                      <p>{(analysis.fileSize / 1024).toFixed(1)} KB</p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
