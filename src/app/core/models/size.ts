import { FamilyProduct } from './catalog.model';

export type Specification = FamilyProduct['specifications'][number];

export function specificationValue(specification: Specification): string {
  return [specification.value, specification.unit].filter(Boolean).join(' ');
}

/** How a size is named to a visitor: its first specification, or the product name without one. */
export function sizeOf(product: FamilyProduct): string {
  const [first] = product.specifications;
  return first ? specificationValue(first) : product.name;
}
