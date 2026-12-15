/*
 * Privacy Notice, version 1.0. The wording is the owner's; do not edit it without approval.
 * When it changes, raise the version, set a new effective date, and keep the old text.
 */

export const PRIVACY_VERSION = '1.0';
export const PRIVACY_EFFECTIVE_DATE = '15 December 2026';

export const PRIVACY_INTRODUCTION = [
  'At Stien Glassware and Equipments, we respect your privacy and are committed to handling your personal information responsibly.',
  'This Privacy Notice explains what personal information we collect, why we collect it, how we use and protect it, and the choices and rights available to you.',
];

export interface PrivacyRow {
  label?: string;
  text: string;
  href?: string;
}

export type PrivacyBlock =
  | { text: string }
  | { subheading: string }
  | { list: string[] }
  | { lines: string[]; title?: string }
  | { contact: PrivacyRow[]; title?: string };

export interface PrivacySection {
  title: string;
  blocks: PrivacyBlock[];
}

const ADDRESS = [
  '15/6, Kumaara Veethi,',
  'Veeramanickapuram, Tirunelveli,',
  'Tamil Nadu – 627005, India.',
];

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    title: '1. About us',
    blocks: [
      { text: 'Stien Glassware and Equipments is a manufacturer and supplier of laboratory glassware and scientific equipment.' },
      { lines: ADDRESS, title: 'Stien Glassware and Equipments' },
      {
        contact: [
          { label: 'Website', text: 'stienglassware.com' },
          { label: 'Email', text: 'support@stienglassware.com', href: 'mailto:support@stienglassware.com' },
          { label: 'Telephone', text: '+91 98948 29932', href: 'tel:+919894829932' },
        ],
      },
    ],
  },
  {
    title: '2. Scope of this notice',
    blocks: [
      { text: 'This notice applies to personal information we collect when you:' },
      {
        list: [
          'Visit or interact with our website.',
          'Submit a product or general enquiry.',
          'Contact us by email, telephone, WhatsApp or in person.',
          'Request a quotation or place an order.',
          'Purchase or receive products and services from us.',
          'Communicate with us through procurement or tendering platforms.',
          'Request customer support or after-sales assistance.',
        ],
      },
    ],
  },
  {
    title: '3. Information we collect',
    blocks: [
      { text: 'Depending on your interaction with us, we may collect the following information.' },
      { subheading: 'Contact and identification information' },
      {
        list: [
          'Name.',
          'Email address.',
          'Telephone number.',
          'Organisation or institution name.',
          'Billing and delivery addresses.',
          'City, state and country.',
          'Tax registration details, where applicable.',
        ],
      },
      { subheading: 'Enquiry and transaction information' },
      {
        list: [
          'Product enquiries and specifications.',
          'Product quantities, sizes and customisation requirements.',
          'Drawings and supporting documents you provide.',
          'Quotations, purchase orders and sales orders.',
          'Invoice, payment and delivery information.',
          'Customer correspondence and service requests.',
        ],
      },
      { subheading: 'Website and technical information' },
      {
        text: 'When you visit our website, our website infrastructure and service providers may process technical information such as:',
      },
      {
        list: [
          'IP address.',
          'Browser and device information.',
          'Pages visited.',
          'Website referral information.',
          'Website performance and security-related information.',
        ],
      },
      { text: 'We aim to collect only information reasonably necessary for the purposes described in this notice.' },
    ],
  },
  {
    title: '4. How we use your information',
    blocks: [
      { text: 'We use personal information for purposes including:' },
      {
        list: [
          'Responding to enquiries and customer communications.',
          'Understanding product requirements and preparing quotations.',
          'Processing orders and arranging product supply.',
          'Manufacturing or sourcing customised products.',
          'Managing billing, payments and deliveries.',
          'Providing customer support and resolving complaints.',
          'Maintaining appropriate business and transaction records.',
          'Improving our website, products and services.',
          'Protecting our systems and preventing misuse.',
          'Complying with applicable legal, tax and regulatory obligations.',
        ],
      },
      { text: 'Where consent is required, we seek your consent for the relevant processing activity.' },
    ],
  },
  {
    title: '5. Website storage and analytics',
    blocks: [
      { subheading: 'Browser storage' },
      {
        text: 'Our website may use browser storage to remember your preferences, including your selected website theme and products added to your enquiry list.',
      },
      { text: 'This helps maintain your preferences and enquiry list between visits.' },
      { text: "You can remove locally stored information by clearing the website's data through your browser settings." },
      { subheading: 'Website analytics' },
      {
        text: 'We use Cloudflare Web Analytics to understand website usage and performance, helping us improve the website and the experience of our visitors.',
      },
      { text: 'We do not use website analytics to create advertising profiles or conduct targeted advertising.' },
    ],
  },
  {
    title: '6. Marketing communications',
    blocks: [
      {
        text: 'We do not automatically subscribe you to promotional communications when you submit an enquiry, request a quotation or purchase a product.',
      },
      {
        text: 'Where we offer marketing communications, we will seek separate consent before sending promotional information.',
      },
      { text: 'You may withdraw your marketing consent or unsubscribe at any time.' },
      {
        text: 'Communications necessary to respond to your enquiry, fulfil an order, provide customer support or meet legal obligations are separate from promotional communications.',
      },
      { text: 'We do not sell personal information.' },
    ],
  },
  {
    title: '7. Sharing personal information',
    blocks: [
      {
        text: 'We may share relevant personal information with third parties where necessary to conduct our business, provide our products and services or comply with applicable laws.',
      },
      { text: 'These may include:' },
      {
        list: [
          'Website hosting, cloud infrastructure and technology service providers.',
          'Email and communication service providers.',
          'Courier, logistics and transportation providers.',
          'Manufacturers and suppliers assisting with order fulfilment.',
          'Banks and payment service providers.',
          'Accountants, auditors and professional advisers.',
          'Government authorities and regulatory bodies where legally required.',
        ],
      },
      { text: 'We seek to limit the information shared to what is reasonably necessary for the relevant purpose.' },
    ],
  },
  {
    title: '8. International data processing',
    blocks: [
      { text: 'Some of our technology infrastructure and service providers are located outside India.' },
      {
        text: 'Accordingly, your personal information may be stored, accessed or processed in India or other countries.',
      },
      { text: 'We seek to use appropriate safeguards when selecting and using service providers.' },
    ],
  },
  {
    title: '9. Data retention',
    blocks: [
      {
        text: 'We retain personal information for as long as reasonably necessary to fulfil the purposes for which it was collected, support legitimate business requirements and comply with applicable legal obligations.',
      },
      {
        text: 'Retention periods may vary depending on the nature of the information, the customer relationship and relevant statutory requirements.',
      },
      {
        text: 'Information relating to orders, invoices, payments and other business transactions may be retained for periods required under applicable tax, accounting and other laws.',
      },
      {
        text: 'Where backup copies exist, information removed from active systems may remain in those copies until they are replaced or deleted.',
      },
    ],
  },
  {
    title: '10. Information security',
    blocks: [
      {
        text: 'We take reasonable technical and organisational measures to protect personal information against unauthorised access, misuse, alteration, disclosure and loss.',
      },
      {
        text: 'These measures are reviewed and improved as appropriate to the nature of our business and the information we handle.',
      },
      { text: 'No electronic system or method of transmission can be guaranteed to be completely secure.' },
      {
        text: 'If a personal data breach occurs, we will take appropriate steps to investigate, contain and address the incident and provide notifications where required by applicable law.',
      },
    ],
  },
  {
    title: '11. Your privacy rights',
    blocks: [
      { text: 'Subject to applicable law, you may have the right to:' },
      {
        list: [
          'Request information about the personal data we process about you.',
          'Request correction, completion or updating of your personal information.',
          'Request erasure of personal information.',
          'Withdraw consent where processing is based on consent.',
          'Raise a grievance concerning the handling of your personal information.',
          'Nominate another person to exercise applicable privacy rights on your behalf in the event of your death or incapacity.',
        ],
      },
      {
        text: 'Certain information may need to be retained where required by law or otherwise permitted under applicable legal provisions.',
      },
      {
        text: 'Withdrawing consent may affect our ability to respond to an enquiry or provide a service where the relevant information is necessary for that purpose.',
      },
    ],
  },
  {
    title: '12. Exercising your rights and raising grievances',
    blocks: [
      {
        text: 'You may submit a privacy request, withdraw consent or raise a concern about our handling of your personal information using the following contact details.',
      },
      {
        title: 'Privacy and Grievance Contact',
        contact: [
          { label: 'Email', text: 'privacy@stienglassware.com', href: 'mailto:privacy@stienglassware.com' },
          { label: 'Telephone', text: '+91 98948 29932', href: 'tel:+919894829932' },
        ],
      },
      { text: 'Postal address:' },
      { lines: ADDRESS, title: 'Stien Glassware and Equipments' },
      { text: 'We may request reasonable information to verify your identity before processing certain requests.' },
      { text: 'We respond to privacy requests and grievances within 30 calendar days of receipt.' },
      {
        text: 'Where applicable, you may also approach the Data Protection Board of India or another competent authority in accordance with the relevant legal procedures.',
      },
    ],
  },
  {
    title: '13. Third-party websites',
    blocks: [
      { text: 'Our website may contain links to external websites or services.' },
      {
        text: 'Those websites and services are governed by their respective privacy practices. We encourage you to review their privacy notices when interacting with them.',
      },
    ],
  },
  {
    title: '14. Changes to this notice',
    blocks: [
      {
        text: 'We may update this Privacy Notice to reflect changes in our business activities, technology, data-handling practices or applicable legal requirements.',
      },
      { text: 'The updated version and its effective date will be made available on our website.' },
      {
        text: 'Where appropriate or legally required, we will notify affected individuals of material changes and obtain fresh consent.',
      },
    ],
  },
  {
    title: '15. Contact us',
    blocks: [
      {
        text: 'If you have questions about this Privacy Notice or how we handle your personal information, please contact us at:',
      },
      {
        contact: [{ text: 'privacy@stienglassware.com', href: 'mailto:privacy@stienglassware.com' }],
      },
      { lines: ['Tirunelveli, Tamil Nadu, India.'], title: 'Stien Glassware and Equipments' },
    ],
  },
];
