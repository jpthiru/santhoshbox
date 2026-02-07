"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Floating WhatsApp Chat Widget.
 * Links directly to WhatsApp Business for immediate interaction.
 */
export function ChatWidget() {
  const [isExpanded, setIsExpanded] = useState(false);
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi! I'm interested in Sundar Compliance Box services. Can you help me?"
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded Chat Bubble */}
      {isExpanded && (
        <div className="mb-4 w-72 animate-in fade-in slide-in-from-bottom-4 rounded-2xl border border-border bg-card shadow-2xl sm:w-80">
          {/* Header */}
          <div className="flex items-center justify-between rounded-t-2xl bg-emerald-600 p-4 text-white">
            <div>
              <p className="text-sm font-semibold">Sundar Compliance</p>
              <p className="text-xs opacity-90">
                Typically replies within minutes
              </p>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="rounded-full p-1 hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4">
            <div className="mb-4 rounded-lg bg-muted p-3">
              <p className="text-sm text-muted-foreground">
                Hello! Need help with GST, Tax Filing, or Company Registration?
                Chat with our compliance experts instantly on WhatsApp.
              </p>
            </div>

            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-emerald-600 text-white hover:bg-emerald-700">
                <MessageCircle className="mr-2 h-4 w-4" />
                Chat on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-transform hover:scale-110 hover:bg-emerald-700 active:scale-95"
        aria-label="Chat with us on WhatsApp"
      >
        {isExpanded ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </button>
    </div>
  );
}
