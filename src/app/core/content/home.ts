// Homepage wording, as approved in Figma. Sections whose list is empty are not shown.

export const CONTEXT_FACTS = [
  { label: 'Founded', value: '2000' },
  { label: 'Made in', value: 'Tirunelveli, Tamil Nadu' },
  { label: 'Serving', value: 'Education, R&D and industry' },
  { label: 'Enquiry model', value: 'Institutions and individual buyers' },
];

export const FABRICATION_STEPS = [
  { title: 'Share requirement', icon: 'M4 5h16v11H9l-5 4V5Zm4 4h8m-8 3h5' },
  { title: 'Feasibility review', icon: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4-4M8 11l2 2 4-4' },
  { title: 'Confirm specification', icon: 'M6 3h9l4 4v14H6V3Zm3 9h7m-7 4h7m-7-8h3' },
  { title: 'Quotation', icon: 'M5 3h14v18l-3-2-4 2-4-2-3 2V3Zm4 5h6m-6 4h6' },
  { title: 'Fabrication', icon: 'M9 3h6m-5 0v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3m-6 12h10' },
  { title: 'Inspection & dispatch', icon: 'm12 3 8 4v10l-8 4-8-4V7l8-4Zm-8 4 8 4 8-4m-8 4v10' },
];

export const OFFERINGS = [
  {
    title: 'Catalogue products',
    body: 'Browse available products with clear names, codes and approved public specifications. Send an enquiry from any product page.',
  },
  {
    title: 'Custom laboratory glassware',
    body: 'Share a drawing or requirement. Feasibility, specification confirmation and quotation continue directly with our team.',
  },
];

export const INDUSTRIES = [
  {
    title: 'Education',
    uses: 'Teaching laboratories · Practical sessions · Institutional procurement',
    start: 'Start with catalogue products.',
  },
  {
    title: 'Research & development',
    uses: 'Experimental work · Research requirements · Drawing-led glassware',
    start: 'Start with catalogue products or custom fabrication.',
  },
  {
    title: 'Industrial & process',
    uses: 'Routine laboratory work · Testing · Process applications',
    start: 'Start with catalogue products or an application enquiry.',
  },
];

export const QUALITY_CHECKS = [
  { title: 'Material review', body: 'Material requirements are checked against the published or agreed product specification.' },
  { title: 'Application review', body: 'Intended use and any special chemical or thermal requirements are clarified during enquiry.' },
  { title: 'Dimensional control', body: 'Specified dimensions and interfaces are checked against the agreed requirement.' },
  { title: 'Final inspection', body: 'Products are inspected before dispatch against the applicable specification.' },
];

export interface Standard {
  name: string;
  covers: string;
  appliesTo: string;
}

/** Awaiting approved wording. */
export const STANDARDS: Standard[] = [];

export interface Question {
  question: string;
  answer: string;
}

/**
 * Awaiting answers. Approved questions: usual lead time; minimum order quantity; GST invoices;
 * how glassware is packed; where we deliver; what documentation we can provide.
 */
export const FAQ: Question[] = [];

export const HERITAGE = [
  { year: '2000', text: 'Founded in Tirunelveli, Tamil Nadu. Precision volumetric apparatus manufactured from the first production line.' },
  { year: '2002', text: 'Relocated to own manufacturing facility, establishing a dedicated production base.' },
  { year: '2005', text: 'First supply relationships established with institutions beyond South Tamil Nadu.' },
  { year: '2023', text: 'UDYAM registration achieved — formally recognised as a manufacturing enterprise.' },
  { year: '2024', text: 'Brand identity formalised with trademark registration.' },
  { year: '2025', text: '25th year of continuous manufacturing. 15+ product lines serving institutions across South India.' },
];

export const PRESENCE = [
  {
    label: 'Home territory',
    region: 'South Tamil Nadu',
    places: 'Tirunelveli · Thoothukudi (Tuticorin) · Nagercoil · Madurai · Virudhunagar · Sattur',
  },
  {
    label: 'Broader reach',
    region: 'Tamil Nadu',
    places: 'Chennai · Kancheepuram · Manaparai · Tiruppur · Udhagamandalam (Ooty)',
  },
  {
    label: 'Cross-state presence',
    region: 'Kerala',
    places: 'Kottayam · Changanacherry · Kayamkulam · Kollam · Kottarakkara',
  },
];

export const ORGANISATIONS = [
  'Manonmaniam Sundaranar University',
  'Tuticorin Alkali Chemicals and Fertilizers Limited',
  'Nova Carbons India Private Limited (Jacobi Group)',
  'Suganthi Devadason Marine Research Institute',
  'Sarah Tucker College',
  'St. Mary’s College (Autonomous)',
  'Austro Carbon Private Limited',
];
