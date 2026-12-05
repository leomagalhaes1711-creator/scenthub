"use client";

import Link from "next/link";
import { useState, useRef, useEffect, useCallback } from "react";

type Category = {
  id: string;
  label: string;
  href: string;
  description: string;
  image?: string;
};

const categories: Category[] = [
  {
    id: "feminino",
    label: "Perfumes Femininos",
    href: "/perfumes?category=Floral",
    description: "Florais, frutados, orientais e gourmands",
    image: "/images/category-feminino.jpg",
  },
  {
    id: "masculino",
    label: "Perfumes Masculinos",
    href: "/perfumes?category=Amadeirado",
    description: "Amadeirados, aromáticos, fougères e couros",
    image: "/images/category-masculino.jpg",
  },
  {
    id: "unissex",
    label: "Perfumes Unissex",
    href: "/perfumes?category=Unissex",
    description: "Cítricos, aquáticos, âmbar e nicho",
    image: "/images/category-unissex.jpg",
  },
];

export default function MegaMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Click outside to close (desktop)
  useEffect(() => {
    if (isMobile) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        closeMenu();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobile]);

  const openMenu = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    setIsOpen(true);
    setActiveCategory(categories[0].id);
  }, []);

  const closeMenu = useCallback(() => {
    if (isMobile) {
      setIsOpen(false);
      setActiveCategory(null);
      return;
    }

    // Desktop: delayed close to prevent flickering
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
      setActiveCategory(null);
    }, 150);
  }, [isMobile]);

  const handleTriggerMouseEnter = () => {
    if (!isMobile) openMenu();
  };

  const handleTriggerMouseLeave = () => {
    if (!isMobile) closeMenu();
  };

  const handleMenuMouseEnter = () => {
    if (!isMobile && closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
  };

  const handleMenuMouseLeave = () => {
    if (!isMobile) closeMenu();
  };

  const handleTriggerClick = () => {
    if (isMobile) {
      setIsOpen(!isOpen);
      if (!isOpen) setActiveCategory(categories[0].id);
      else setActiveCategory(null);
    }
  };

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (isMobile) {
      setIsOpen(false);
    }
  };

  const handleCategoryKeyDown = (e: React.KeyboardEvent, categoryId: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleCategoryClick(categoryId);
    }
  };

  // Render category image placeholder if no image provided
  const renderCategoryImage = (category: Category) => {
    if (category.image) {
      return (
        <img
          src={category.image}
          alt=""
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />
      );
    }

    // Fallback: elegant gradient placeholder using PARFYMER palette
    const gradients: Record<string, string> = {
      feminino: "linear-gradient(135deg, #f5e6e8 0%, #e8d5da 100%)",
      masculino: "linear-gradient(135deg, #d8e8f0 0%, #c5d8e8 100%)",
      unissex: "linear-gradient(135deg, #e8f0e8 0%, #d8e8d8 100%)",
    };

    return (
      <div
        className="w-full h-full"
        style={{ background: gradients[category.id] }}
        aria-hidden="true"
      />
    );
  };

  return (
    <>
      {/* Trigger Button - Desktop */}
      <button
        ref={triggerRef}
        type="button"
        className="text-small font-medium text-black underline underline-offset-4 hover:text-gray-500 transition-colors focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-md px-1 -mx-1 relative"
        onMouseEnter={handleTriggerMouseEnter}
        onMouseLeave={handleTriggerMouseLeave}
        onClick={handleTriggerClick}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-controls="mega-menu"
        aria-label={isOpen ? "Fechar menu de perfumes" : "Abrir menu de perfumes"}
      >
        Perfumes
        <span className="ml-1 inline-block transition-transform duration-200" style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
          ▾
        </span>
      </button>

      {/* Mega Menu Panel */}
      <div
        ref={menuRef}
        id="mega-menu"
        role="menu"
        aria-label="Categorias de perfumes"
        className={`
          fixed left-0 right-0 z-50 origin-top
          transition-all duration-300 ease-out
          ${isOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-2"}
          ${isMobile ? "static inset-auto shadow-lg rounded-xl mt-2" : "top-full"}
        `}
        onMouseEnter={handleMenuMouseEnter}
        onMouseLeave={handleMenuMouseLeave}
      >
        {/* Desktop: Full-width panel below navbar */}
        {!isMobile && (
          <div className="bg-white border-b border-gray-200 shadow-lg">
            <div className="container-page py-8">
              <div className="grid grid-cols-3 gap-8">
                {categories.map((category) => (
                  <CategoryCard
                    key={category.id}
                    category={category}
                    isActive={activeCategory === category.id}
                    onClick={() => handleCategoryClick(category.id)}
                    onKeyDown={(e) => handleCategoryKeyDown(e, category.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile: Expandable accordion */}
        {isMobile && isOpen && (
          <div className="bg-white border-t border-gray-200 animate-fade-in">
            <div className="px-6 py-4 space-y-3">
              {categories.map((category) => (
                <MobileCategoryItem
                  key={category.id}
                  category={category}
                  isActive={activeCategory === category.id}
                  onClick={() => handleCategoryClick(category.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// Desktop Category Card
function CategoryCard({
  category,
  isActive,
  onClick,
  onKeyDown,
}: {
  category: Category;
  isActive: boolean;
  onClick: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}) {
  return (
    <article
      className="group relative"
      onClick={onClick}
      onKeyDown={onKeyDown}
      role="menuitem"
      tabIndex={0}
      aria-selected={isActive}
    >
      {/* Image Area */}
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 mb-4">
        {renderCategoryImage(category)}
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
        {/* Category Label on Image */}
        <div className="absolute bottom-4 left-4 right-4 text-white px-4 py-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="font-display text-lg font-medium">{category.label}</h3>
          <p className="text-sm opacity-90 mt-1">{category.description}</p>
        </div>
      </div>

      {/* Text Content */}
      <div className="text-center">
        <h3 className="font-display text-lg font-medium text-black mb-1">{category.label}</h3>
        <p className="text-small text-gray-500 mb-3">{category.description}</p>
        <Link
          href={category.href}
          className="inline-flex items-center gap-1 text-small font-medium text-black underline underline-offset-4 hover:text-gray-500 transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          Explorar
          <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

// Mobile Category Item (Accordion)
function MobileCategoryItem({
  category,
  isActive,
  onClick,
}: {
  category: Category;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <details className="group border border-gray-200 rounded-xl overflow-hidden bg-white" open={isActive}>
      <summary
        className="flex items-center justify-between p-4 cursor-pointer list-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
        onClick={(e) => {
          e.preventDefault();
          onClick();
        }}
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-gray-100 flex-shrink-0 overflow-hidden">
            {renderCategoryImage(category)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display text-base font-medium text-black">{category.label}</h3>
            <p className="text-xs text-gray-500 truncate">{category.description}</p>
          </div>
        </div>
        <svg
          className="w-5 h-5 text-gray-400 transition-transform duration-200 group-open:rotate-180"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="px-4 pb-4 border-t border-gray-100 animate-fade-in">
        <Link
          href={category.href}
          className="inline-flex items-center gap-1 text-small font-medium text-black underline underline-offset-4 hover:text-gray-500 transition-colors"
        >
          Ver todos os {category.label.toLowerCase()}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </details>
  );
}

// Helper function (moved outside component for reuse)
function renderCategoryImage(category: Category) {
  if (category.image) {
    return (
      <img
        src={category.image}
        alt=""
        className="w-full h-full object-cover"
        loading="lazy"
      />
    );
  }

  const gradients: Record<string, string> = {
    feminino: "linear-gradient(135deg, #f5e6e8 0%, #e8d5da 100%)",
    masculino: "linear-gradient(135deg, #d8e8f0 0%, #c5d8e8 100%)",
    unissex: "linear-gradient(135deg, #e8f0e8 0%, #d8e8d8 100%)",
  };

  return (
    <div className="w-full h-full" style={{ background: gradients[category.id] }} aria-hidden="true" />
  );
}