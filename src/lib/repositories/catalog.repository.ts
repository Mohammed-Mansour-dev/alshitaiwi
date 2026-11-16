import type { Branch, Category, Collection, Testimonial } from "@/types";
import { CATEGORIES } from "@/lib/data/categories";
import { COLLECTIONS } from "@/lib/data/collections";
import { BRANCHES } from "@/lib/data/branches";
import { TESTIMONIALS } from "@/lib/data/testimonials";

/**
 * Catalogue repositories — mock implementations over local demo data.
 * Each interface is the swap point for WooCommerce endpoints later.
 */

export interface CategoryRepository {
  getAll(): Promise<Category[]>;
  getById(id: string): Promise<Category | null>;
  getBySlug(slug: string): Promise<Category | null>;
}

export const mockCategoryRepository: CategoryRepository = {
  async getAll() {
    "use cache";
    return [...CATEGORIES].sort((a, b) => a.sortOrder - b.sortOrder);
  },
  async getById(id) {
    "use cache";
    return CATEGORIES.find((c) => c.id === id) ?? null;
  },
  async getBySlug(slug) {
    "use cache";
    return CATEGORIES.find((c) => c.slug === slug) ?? null;
  },
};

export interface CollectionRepository {
  getAll(): Promise<Collection[]>;
  getBySlug(slug: string): Promise<Collection | null>;
}

export const mockCollectionRepository: CollectionRepository = {
  async getAll() {
    "use cache";
    return [...COLLECTIONS];
  },
  async getBySlug(slug) {
    "use cache";
    return COLLECTIONS.find((c) => c.slug === slug) ?? null;
  },
};

export interface BranchRepository {
  getAll(): Promise<Branch[]>;
  getBySlug(slug: string): Promise<Branch | null>;
}

export const mockBranchRepository: BranchRepository = {
  async getAll() {
    "use cache";
    return [...BRANCHES];
  },
  async getBySlug(slug) {
    "use cache";
    return BRANCHES.find((b) => b.slug === slug) ?? null;
  },
};

export interface TestimonialRepository {
  getAll(): Promise<Testimonial[]>;
}

export const mockTestimonialRepository: TestimonialRepository = {
  async getAll() {
    "use cache";
    return [...TESTIMONIALS];
  },
};
