import {curatedApps} from './curated-apps';
import snapshot from './store-catalog.json';
import sources from './store-sources.json';
import {buildCatalog} from '../scripts/catalog-core.mjs';
export const apps=buildCatalog(curatedApps,snapshot.listings);
export const catalogUpdatedAt=snapshot.updatedAt||'2026-12-10';
export const developerAccounts={
  android:`https://play.google.com/store/apps/dev?id=${sources.android.developerId}`,
  ios:`https://apps.apple.com/developer/id${sources.apple.artistId}`,
  shopify:snapshot.listings.find(row=>row.platform==='Shopify')?.developerProfile||sources.shopify.profile,
};
