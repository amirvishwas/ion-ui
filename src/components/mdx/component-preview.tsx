"use client";

import React, { Suspense, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

interface ComponentPreviewProps {
  name: string;
}

export function ComponentPreview({ name }: ComponentPreviewProps) {
  const [Component, setComponent] = useState<React.ComponentType<any> | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Dynamically import the component from the ui folder
    import(`@/components/ui/${name}`)
      .then((module) => {
        // Find the first exported component (or default if it exists)
        const exportedComp = module.default || Object.values(module)[0];
        setComponent(() => exportedComp as React.ComponentType<any>);
      })
      .catch((err) => {
        console.error(`Failed to load component ${name}:`, err);
        setError(true);
      });
  }, [name]);

  if (error) {
    return (
      <div className="flex items-center justify-center p-10 border rounded-xl bg-destructive/10 text-destructive text-sm font-medium">
        Failed to load component preview for "{name}".
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[350px] p-10 mt-4 mb-8 bg-zinc-950/50 border border-white/10 rounded-xl overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/[0.03] to-transparent pointer-events-none" />
      <div className="relative z-10 w-full flex justify-center">
        <Suspense fallback={<Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />}>
          {Component ? <Component items={[
            { icon: <span className="w-4 h-4 rounded-full bg-white/20" />, label: "A" },
            { icon: <span className="w-4 h-4 rounded-full bg-white/20" />, label: "B" },
            { icon: <span className="w-4 h-4 rounded-full bg-white/20" />, label: "C" }
          ]} /> : <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />}
        </Suspense>
      </div>
    </div>
  );
}
