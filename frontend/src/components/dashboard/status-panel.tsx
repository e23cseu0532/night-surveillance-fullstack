"use client";

import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { healthCheck } from "@/lib/api";
import type { HealthStatus } from "@/types";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Server, AlertTriangle, RefreshCw, Cpu } from "lucide-react";

interface StatusPanelProps {
  healthStatus: HealthStatus | null;
  setHealthStatus: Dispatch<SetStateAction<HealthStatus | null>>;
}

export function StatusPanel({
  healthStatus,
  setHealthStatus,
}: StatusPanelProps) {
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const checkStatus = async () => {
    setIsLoading(true);
    try {
      const status = await healthCheck();
      setHealthStatus(status);
    } catch (error) {
      setHealthStatus(null);
      toast({
        variant: "destructive",
        title: "Backend Offline",
        description: "Could not connect to the analysis server.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkStatus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isOnline = healthStatus?.status === "ok";

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium font-headline">
          Backend Status
        </CardTitle>
        <Server className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center space-x-2">
            <RefreshCw className="h-4 w-4 animate-spin text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Checking status...</p>
          </div>
        ) : (
          <div className="flex flex-col space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {isOnline ? (
                  <Badge variant="default" className="bg-green-500 hover:bg-green-600">Online</Badge>
                ) : (
                  <Badge variant="destructive">Offline</Badge>
                )}
                 <p className="text-sm font-medium">
                  {isOnline ? "Service is operational" : "Service is unavailable"}
                </p>
              </div>
               {!isOnline && (
                <Button variant="ghost" size="icon" onClick={checkStatus}>
                  <RefreshCw className="h-4 w-4" />
                </Button>
              )}
            </div>

            {isOnline && healthStatus.device && (
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Cpu className="h-4 w-4" />
                <span>Device: <span className="font-semibold uppercase text-foreground">{healthStatus.device}</span></span>
              </div>
            )}
             {!isOnline && (
              <div className="flex items-center space-x-2 text-sm text-destructive">
                <AlertTriangle className="h-4 w-4" />
                <span>Could not reach backend.</span>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
