"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { AIModulePanel } from "./AIModulePanel";
import { cn } from "@/lib/utils/cn";

const availableLanguages = ["Spanish", "French", "Portuguese", "Arabic", "Japanese"];

export function MultilingualAssistantModule() {
  const [announcement, setAnnouncement] = React.useState(
    "Gate 3 is temporarily closed. Please use Gate 1 or Gate 4.",
  );
  const [selectedLanguages, setSelectedLanguages] = React.useState<string[]>(["Spanish", "French"]);
  const [payload, setPayload] = React.useState<{ announcement: string; targetLanguages: string[] } | null>(
    null,
  );

  function toggleLanguage(language: string) {
    setSelectedLanguages((prev) =>
      prev.includes(language) ? prev.filter((l) => l !== language) : [...prev, language],
    );
  }

  return (
    <AIModulePanel
      title="Multilingual Assistant"
      icon="languages"
      description="Translates stadium announcements into multiple languages for fan-facing signage and PA."
      endpoint="/api/ai/translate"
      payload={payload ?? {}}
      enabled={payload !== null}
      controls={
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (announcement.trim().length === 0 || selectedLanguages.length === 0) return;
            setPayload({ announcement, targetLanguages: selectedLanguages });
          }}
          className="space-y-2.5"
        >
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-muted-foreground">Announcement</span>
            <textarea
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
              maxLength={500}
              rows={2}
              className="w-full resize-none rounded-md border border-border bg-background px-2.5 py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <div>
            <span className="mb-1.5 block text-xs font-medium text-muted-foreground">Target languages</span>
            <div className="flex flex-wrap gap-1.5">
              {availableLanguages.map((language) => (
                <button
                  type="button"
                  key={language}
                  onClick={() => toggleLanguage(language)}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors",
                    selectedLanguages.includes(language)
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:bg-secondary",
                  )}
                  aria-pressed={selectedLanguages.includes(language)}
                >
                  {language}
                </button>
              ))}
            </div>
          </div>
          <Button
            type="submit"
            size="sm"
            className="w-full"
            disabled={announcement.trim().length === 0 || selectedLanguages.length === 0}
          >
            Translate
          </Button>
        </form>
      }
    />
  );
}
