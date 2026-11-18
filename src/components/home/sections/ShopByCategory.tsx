"use client"
import { useI18n } from "@/providers/i18n-provider";
import type { Category } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect, useCallback } from "react";

const ShopByCategory = ({ categories }: { categories: Category[] }) => {
  const { dict, href, text, locale } = useI18n();
  const direction = locale === "ar" ? "rtl" : "ltr";

  const containerRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{ width: string; right?: string; left?: string }>({
    width: "20%",
    right: "0%",
  });

  // Drag state refs to avoid unnecessary re-renders during mousemove
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftPos = useRef(0);

  const categoryList = categories.filter((category) => !category.isPseudo).slice(0, 8);

  const updateIndicator = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const scrollWidth = container.scrollWidth - container.clientWidth;
    if (scrollWidth <= 0) return;

    const scrolledFraction = Math.abs(container.scrollLeft) / scrollWidth;
    const visibleRatio = container.clientWidth / container.scrollWidth;

    const indicatorWidthPct = Math.max(visibleRatio * 100, 12);
    const availableSpacePct = 100 - indicatorWidthPct;
    
    // Adjust position calculation based on text direction (RTL vs LTR)
    if (direction === "rtl") {
      const rightPosition = scrolledFraction * availableSpacePct;
      setIndicatorStyle({
        width: `${indicatorWidthPct}%`,
        right: `${rightPosition}%`,
      });
    } else {
      const leftPosition = scrolledFraction * availableSpacePct;
      setIndicatorStyle({
        width: `${indicatorWidthPct}%`,
        left: `${leftPosition}%`,
      });
    }
  }, [direction]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    updateIndicator();
    container.addEventListener("scroll", updateIndicator);
    window.addEventListener("resize", updateIndicator);

    return () => {
      container.removeEventListener("scroll", updateIndicator);
      window.removeEventListener("resize", updateIndicator);
    };
  }, [updateIndicator]);

  const handleScroll = (amount: number) => {
    if (containerRef.current) {
      const scrollAmount = direction === "rtl" ? -amount : amount;
      containerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Drag-to-scroll handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    isDragging.current = true;
    containerRef.current.style.scrollBehavior = "auto";
    startX.current = e.pageX - containerRef.current.offsetLeft;
    scrollLeftPos.current = containerRef.current.scrollLeft;
  };

  const handleMouseLeaveOrUp = () => {
    isDragging.current = false;
    if (containerRef.current) {
      containerRef.current.style.scrollBehavior = "smooth";
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    containerRef.current.scrollLeft = scrollLeftPos.current - walk;
  };

  return (
    <section className="py-16 sm:py-20" aria-labelledby="categories-title" dir={direction}>
      <div className="container-lux relative group">
        {/* Section Header */}
        <div className="mb-8 flex items-end justify-between gap-5">
          <div>
            <h2 id="categories-title" className="mt-2 font-display text-4xl sm:text-5xl">
              {dict.home.shopByCategory.title}
            </h2>
          </div>
        </div>


 {/* Next Button (Left arrow in RTL) */}
        <button
          onClick={() => handleScroll(320)}
          aria-label="Previous categories"
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        {/* Previous Button (Right arrow in RTL) */}
        <button
          onClick={() => handleScroll(-320)}
          aria-label="Next categories"
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
       

        {/* Categories Carousel */}
        <div
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeaveOrUp}
          onMouseUp={handleMouseLeaveOrUp}
          onMouseMove={handleMouseMove}
          className="flex gap-4 overflow-x-auto hide-scrollbar scroll-smooth cursor-grab active:cursor-grabbing py-4 px-1"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {categoryList.map((category, index) => {
            const isLast = index === categoryList.length - 1 ? "underline underline-offset-4" : "";
            return (
              <Link
                key={category.id}
                href={href(`/category/${category.slug}`)}
                className="flex-none  w-44 sm:w-52 md:w-56 bg-sand-50 flex flex-col items-center justify-between pb-10 transition-transform duration-300 hover:scale-[1.02]"
              >
                <div className="h-46 group flex w-full items-center justify-center  relative px-4">
                  <Image
                    src={category.image}
                    alt={text(category.name)}
                    fill
                    sizes="(max-width: 640px) 176px, (max-width: 768px) 208px, 224px"
                    className="max-h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="px-4 text-center mt-6">
                
                  <h3
                    className={`text-xs group-hover:underline md:text-sm font-bold text-gray-800 tracking-wider ${isLast}`}
                  >
                    {text(category.name)}
                  </h3>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Dynamic Scroll Progress Bar */}
        <div className="w-full bg-[#E5E1DA] h-0.5 mt-6 relative overflow-hidden">
          <div
            className="absolute top-0 bottom-0 bg-[#2D2A26] transition-all duration-75"
            style={indicatorStyle}
          />
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;