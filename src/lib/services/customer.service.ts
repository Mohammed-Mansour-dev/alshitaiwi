import type { Customer, CustomerAddress } from "@/types";

/**
 * Customer service — MOCK AUTHENTICATION ONLY.
 *
 * There is no real security here: the session lives in localStorage and any
 * email/password combination creates a demo session. When WooCommerce is
 * integrated this service will talk to `/jwt-auth/v1/token` and customer
 * endpoints. Do not ship this behaviour as-is to production.
 */

export interface RegisterInput {
  name: string;
  email: string;
  phone?: string;
}

/** Creates a demo customer from submitted data. */
export function createMockCustomer(input: RegisterInput): Customer {
  return {
    id: `cust_${Date.now()}`,
    name: input.name,
    email: input.email,
    phone: input.phone,
    addresses: [],
    isMock: true,
  };
}

/** Mock "login": any credentials produce a demo session for that email. */
export function mockLogin(email: string, name?: string): Customer {
  return createMockCustomer({
    name: name || email.split("@")[0] || "Guest",
    email,
  });
}

export function defaultAddress(): Omit<CustomerAddress, "id"> {
  return {
    label: undefined,
    country: "اليمن",
    city: "",
    district: "",
    street: "",
    building: "",
    notes: undefined,
    isDefault: false,
  };
}

export function makeAddressId(): string {
  return `addr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}
