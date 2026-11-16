import type { Category, Collection, Branch, Testimonial } from "@/types";
import {
  mockBranchRepository,
  mockCategoryRepository,
  mockCollectionRepository,
  mockTestimonialRepository,
} from "@/lib/repositories/catalog.repository";

/** Catalogue services — thin wrappers that future WooCommerce services will mirror. */

export async function getAllCategories(): Promise<Category[]> {
  return mockCategoryRepository.getAll();
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return mockCategoryRepository.getBySlug(slug);
}

export async function getAllCollections(): Promise<Collection[]> {
  return mockCollectionRepository.getAll();
}

export async function getCollectionBySlug(slug: string): Promise<Collection | null> {
  return mockCollectionRepository.getBySlug(slug);
}

export async function getAllBranches(): Promise<Branch[]> {
  return mockBranchRepository.getAll();
}

export async function getBranchBySlug(slug: string): Promise<Branch | null> {
  return mockBranchRepository.getBySlug(slug);
}

export async function getAllTestimonials(): Promise<Testimonial[]> {
  return mockTestimonialRepository.getAll();
}
