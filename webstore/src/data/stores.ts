export interface Store {
  name: string;
  domain: string;
  category: string;
  thumbnail: string;
  status: 'active' | 'suspended' | 'inactive';
  kind: 'commercial' | 'demo' | 'learn';
  publicListingApproved: boolean;
  featured: boolean;
  displayOrder: number;
  added: string;
}

// Use the date added to this directory (YYYY-MM-DD), not the shop's launch date.
// Keep screenshots in public/stores/ at a 10:7 aspect ratio.
const catalogue: Store[] = [
  {
    name: 'Action.pk', domain: 'action.pk', category: 'Marketplace',
    thumbnail: '/stores/action.pk.webp', status: 'active', kind: 'commercial',
    publicListingApproved: true, featured: true, displayOrder: 1, added: '2026-12-29',
  },
  {
    name: 'E-Bazar', domain: 'e-bazar.pk', category: 'Fashion & accessories',
    thumbnail: '/stores/e-bazar.pk.webp', status: 'active', kind: 'commercial',
    publicListingApproved: true, featured: true, displayOrder: 2, added: '2026-12-29',
  },
  {
    name: 'TeaShell', domain: 'teashellsoap.pk', category: 'Skincare',
    thumbnail: '/stores/teashellsoap.pk.webp', status: 'active', kind: 'commercial',
    publicListingApproved: true, featured: true, displayOrder: 3, added: '2026-12-29',
  },
  {
    name: 'A2Z Products', domain: 'a2z.webstore.pk', category: 'General store',
    thumbnail: '/stores/a2z.webstore.pk.webp', status: 'active', kind: 'commercial',
    publicListingApproved: true, featured: true, displayOrder: 4, added: '2026-12-29',
  },
];

export const stores = catalogue
  .filter(store => store.kind === 'commercial' && store.status === 'active' && store.publicListingApproved)
  .sort((a, b) => Number(b.featured) - Number(a.featured) || a.displayOrder - b.displayOrder);

export const homepageStores = stores.slice(0, 4);
