"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { useSearch } from "@/components/search-provider";
import { Search, FileText, Component, ArrowRight } from "lucide-react";
import registry from "../../public/registry/components.json";
import { cn } from "@/lib/utils";

export function SearchDialog() {
  const { isOpen, setIsOpen, toggleSearch } = useSearch();
  const router = useRouter();


  const handleSelect = (href: string) => {
    setIsOpen(false);
    const [path, hash] = href.split("#");
    if (window.location.pathname === path && hash) {
      window.location.hash = hash;
    } else {
      router.push(href);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0">
      <div className="fixed left-[50%] top-[50%] z-50 w-full max-w-2xl translate-x-[-50%] translate-y-[-50%] p-4">
        <Command
          className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-border/50 bg-[#09090b] shadow-2xl"
          shouldFilter={true}
        >
          <div className="flex items-center border-b border-border/50 px-4">
            <Search className="mr-2 h-5 w-5 shrink-0 opacity-50" />
            <Command.Input
              autoFocus
              placeholder="Search components, docs, and more..."
              className="flex h-14 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
            />
            <button 
              onClick={() => toggleSearch()}
              className="rounded-md bg-white/10 px-2 py-1 text-xs text-white/50 hover:bg-white/20 hover:text-white"
            >
              ESC
            </button>
          </div>
          <Command.List className="max-h-[60vh] overflow-y-auto overflow-x-hidden p-2">
            <Command.Empty className="py-10 text-center text-sm text-muted-foreground">
              No results found.
            </Command.Empty>
            
            <Command.Group heading="Documentation" className="px-2 py-1.5 text-xs font-medium text-muted-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5">
              <Command.Item
                value="Introduction"
                onSelect={() => handleSelect("/docs#introduction")}
                onPointerUp={() => handleSelect("/docs#introduction")}
                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-2.5 text-sm text-foreground outline-none aria-selected:bg-accent aria-selected:text-accent-foreground"
              >
                <FileText className="mr-2 h-4 w-4 text-ion-500" />
                <span>Introduction</span>
              </Command.Item>
              <Command.Item
                value="Getting Started"
                onSelect={() => handleSelect("/docs#getting-started")}
                onPointerUp={() => handleSelect("/docs#getting-started")}
                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-2.5 text-sm text-foreground outline-none aria-selected:bg-accent aria-selected:text-accent-foreground"
              >
                <ArrowRight className="mr-2 h-4 w-4 text-ion-500" />
                <span>Getting Started</span>
              </Command.Item>
              <Command.Item
                value="Installation"
                onSelect={() => handleSelect("/docs#installation")}
                onPointerUp={() => handleSelect("/docs#installation")}
                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-2.5 text-sm text-foreground outline-none aria-selected:bg-accent aria-selected:text-accent-foreground"
              >
                <ArrowRight className="mr-2 h-4 w-4 text-ion-500" />
                <span>Installation</span>
              </Command.Item>
              <Command.Item
                value="CLI Usage"
                onSelect={() => handleSelect("/docs#cli")}
                onPointerUp={() => handleSelect("/docs#cli")}
                className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-2.5 text-sm text-foreground outline-none aria-selected:bg-accent aria-selected:text-accent-foreground"
              >
                <ArrowRight className="mr-2 h-4 w-4 text-ion-500" />
                <span>CLI Usage</span>
              </Command.Item>
            </Command.Group>

            <Command.Separator className="-mx-1 my-1 h-px bg-border/50" />

            <Command.Group heading="Components" className="px-2 py-1.5 text-xs font-medium text-muted-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5">
              {registry.map((component: any) => {
                const componentHashMapping: Record<string, string> = {
                  "cardsmarquee": "tilted-marquee",
                  "dot-matrix-background": "dot-matrix-bg",
                  "button": "buttons",
                  "badge": "badges",
                  "card": "cards",
                  "cardstack": "card-stack",
                  "input": "inputs",
                  "avatar": "avatars",
                  "switch": "switches",
                  "alert": "alerts",
                };
                const hash = componentHashMapping[component.name] || component.name;

                return (
                  <Command.Item
                    key={component.name}
                    value={component.name}
                    onSelect={() => handleSelect(`/components#${hash}`)}
                    onPointerUp={() => handleSelect(`/components#${hash}`)}
                    className="relative flex cursor-pointer select-none items-center rounded-sm px-2 py-2.5 text-sm text-foreground outline-none aria-selected:bg-accent aria-selected:text-accent-foreground"
                  >
                    <Component className="mr-2 h-4 w-4 text-ion-400" />
                    <span className="capitalize">{component.name.replace(/-/g, ' ')}</span>
                  </Command.Item>
                );
              })}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
      {/* Click outside to close handler overlay */}
      <div className="absolute inset-0 z-40" onClick={() => setIsOpen(false)} />
    </div>
  );
}
