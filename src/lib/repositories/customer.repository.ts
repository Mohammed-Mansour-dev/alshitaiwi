import type { Customer, Order } from "@/types";
import type { CustomerAddress } from "@/types/customer";

/**
 * Customer & order repositories.
 *
 * DEMO PERSISTENCE: data lives in the browser (via Zustand stores). The
 * interfaces below define how a real backend (WooCommerce customers &
 * orders) will be plugged in later.
 */

export interface CustomerRepository {
  getProfile(): Promise<Customer | null>;
  updateProfile(patch: Partial<Pick<Customer, "name" | "email" | "phone">>): Promise<Customer>;
  listAddresses(): Promise<CustomerAddress[]>;
}

export interface OrderRepository {
  list(): Promise<Order[]>;
  getById(id: string): Promise<Order | null>;
  create(order: Omit<Order, "id" | "number">): Promise<Order>;
}
