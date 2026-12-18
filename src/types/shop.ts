export type CollectionSlug =
  | 'bone-straight'
  | 'deep-wave'
  | 'body-wave'
  | 'water-wave'
  | 'pixie-curls'
  | 'bouncing-curls'
  | 'kinky-curly'
  | 'burmese-curls'
  | 'short-cap-wigs'
  | 'other-curly-styles'
  | 'other-hairstyles'
  | 'uncategorised';

export type AvailabilityStatus =
  | 'Available for Enquiry'
  | 'Ready to Wear'
  | 'Made to Order'
  | 'Limited Studio Batch';

export type PageView = 'home' | 'shop' | 'checkout';

export interface CollectionInfo {
  slug: CollectionSlug;
  name: string;
  tagline: string;
  description: string;
  image?: string;
  imagePosition?: string;
}

export interface Product {
  id: string;
  name: string;
  collection: CollectionSlug;
  collectionLabel: string;
  texture: string;
  /** Internal admin pricing field — intentionally not displayed in customer UI */
  internalPriceNGN?: number;
  availableLengths: number[];
  availableColours: string[];
  laceType: string;
  density: string;
  availability: AvailabilityStatus;
  styleCategory:
    | 'Glueless Lace Front'
    | 'HD 5x5 Closure'
    | '360 Full Lace'
    | 'Ready-to-Wear Pixie'
    | 'Short Cap Wig';
  occasions: (
    | 'Everyday Elegance'
    | 'Bridal & Gala'
    | 'Editorial & Photoshoot'
    | 'Effortless Travel'
  )[];
  image: string;
  galleryImages: string[];
  imagePosition?: string;
  isBestSeller?: boolean;
  isFeaturedUpload?: boolean;
  shortDescription: string;
  craftDetails: string[];
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  collectionLabel: string;
  texture: string;
  laceType: string;
  image: string;
  selectedLength: number;
  selectedColour: string;
  quantity: number;
}

export interface CustomerOrderInfo {
  fullName: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  state: string;
  city: string;
  address: string;
  instructions: string;
}

export interface SampleReview {
  id: string;
  initials: string;
  reviewerLabel: string;
  location: string;
  wigPurchased: string;
  rating: number;
  quote: string;
  isSamplePlaceholder: true;
}
