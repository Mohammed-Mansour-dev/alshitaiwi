export interface CustomerAddress {
  id: string;
  label?: string;
  country: string;
  city: string;
  district: string;
  street: string;
  building: string;
  notes?: string;
  isDefault: boolean;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  addresses: CustomerAddress[];
  /** Mock account flag until WooCommerce authentication is integrated. */
  isMock: true;
}
