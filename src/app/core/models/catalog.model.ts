export interface CatalogSection {
  id: string;
  name: string;
  sortOrder: number;
  families: { id: string; name: string; productCount: number }[];
}

export interface FamilyCard {
  id: string;
  name: string;
  sectionName: string;
  application: string | null;
  sizeCount: number;
  imageUrl: string | null;
}

export interface FamilyPage {
  items: FamilyCard[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  capacities: { value: string; label: string }[];
}

export interface FamilyProduct {
  id: string;
  code: string;
  name: string;
  brand: string | null;
  imageUrl: string | null;
  specifications: { label: string; value: string; unit: string | null }[];
}

export interface FamilyDetail {
  id: string;
  name: string;
  description: string | null;
  section: { id: string; name: string };
  application: string | null;
  products: FamilyProduct[];
}

export interface FamilyQuery {
  search?: string;
  /** Several values widen the result within a group; the groups narrow each other. */
  sectionId?: string[];
  familyId?: string[];
  capacity?: string[];
  featured?: boolean;
  page?: number;
  pageSize?: number;
}

/** The published catalogue download. */
export interface CataloguePdf {
  editionText: string;
  publishedAt: string;
  sizeBytes: number;
  fileName: string;
}
