"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/format";

interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

/** Accessible disclosure accordion (FAQ etc.). */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenId(open ? null : item.id)}
                aria-expanded={open}
                aria-controls={`faq-${item.id}`}
                className="flex w-full items-center justify-between gap-4 py-5 text-start"
              >
                <span className="text-sm font-medium text-brown-900 sm:text-base">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    "size-4 shrink-0 text-gold-500 transition-transform duration-300",
                    open && "rotate-180",
                  )}
                  aria-hidden
                />
              </button>
            </h3>
            <div
              id={`faq-${item.id}`}
              className={cn(
                "grid transition-all duration-300 ease-[var(--ease-lux)]",
                open ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <p className="overflow-hidden text-sm leading-7 text-muted-500">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
