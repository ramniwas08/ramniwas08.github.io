import test from 'node:test';
import assert from 'node:assert/strict';
import {mergeListings, buildCatalog, parseShopifyPartner, normalizeApple, validAssetUrl, resolveShopifyProfile} from '../scripts/catalog-core.mjs';
const old={id:'ios:1',platform:'iOS',storeId:'1',title:'First app',url:'https://apps.apple.com/app/id1',description:'A useful app',icon:'https://is1-ssl.mzstatic.com/icon.jpg',screenshots:[]};
test('a failed or empty store response never erases published apps',()=>{
 assert.deepEqual(mergeListings([old],[]),[old]);
 const next={...old,title:'Renamed app'};
 assert.equal(mergeListings([old],[next]).length,1);
 assert.equal(mergeListings([old],[next])[0].title,'Renamed app');
});
test('new apps get stable IDs and do not merge just because names match',()=>{
 const second={...old,id:'ios:2',storeId:'2'};
 const first=buildCatalog([], [old,second]);
 assert.equal(first.length,2); assert.notEqual(first[0].slug,first[1].slug);
 const renamed=buildCatalog([], [{...old,title:'A new name'},second]);
 assert.equal(renamed.find(a=>a.stores[0].id===old.id).slug,first.find(a=>a.stores[0].id===old.id).slug);
});
test('curated cross-platform apps keep their URL without duplicate imported cards',()=>{
 const curated=[{slug:'tapcardo',name:'TapCardo / ScratchGo',summary:'Curated overview',description:'About',features:[],screenshots:[1],stores:[{platform:'iOS',url:'https://apps.apple.com/app/id1'},{platform:'Android',url:'https://play.google.com/store/apps/details?id=com.example'}]}];
 const android={...old,id:'android:com.example',platform:'Android',storeId:'com.example',title:'ScratchGo',url:'https://play.google.com/store/apps/details?id=com.example'};
 const result=buildCatalog(curated,[old,android]);
 assert.equal(result.length,1);assert.equal(result[0].slug,'tapcardo');assert.equal(result[0].stores.length,2);assert.equal(result[0].summary,'Curated overview');
});
test('Shopify discovery accepts only app cards linked from the correct developer page',()=>{
 const html='<title>Apps by Ramniwas Saharan on the Shopify App Store</title><a href="/packly-2?surface_type=partners">Packly</a><a href="/another-app?surface_type=partners">App</a><a href="/categories/bundles">Category</a><a href="https://evil.example/app?surface_type=partners">Fake</a><a href="/partners/none8109?page=2">Next</a>';
 const result=parseShopifyPartner(html,'https://apps.shopify.com/partners/none8109');
 assert.deepEqual(result.apps,['https://apps.shopify.com/another-app','https://apps.shopify.com/packly-2']);
 assert.deepEqual(result.pages,['https://apps.shopify.com/partners/none8109?page=2']);
 assert.throws(()=>parseShopifyPartner('<title>Access denied</title>','https://apps.shopify.com/partners/none8109'));
});
test('Apple discovery rejects another publisher and non-public records',()=>{
 const records=[{wrapperType:'software',trackId:1,artistId:1872939489,trackName:'Mine',trackViewUrl:'https://apps.apple.com/app/id1',description:'App',artworkUrl512:old.icon},{wrapperType:'software',trackId:2,artistId:999,trackName:'Not mine'}];
 assert.equal(normalizeApple(records,1872939489).length,1);
});
test('download URLs must be HTTPS store artwork URLs, never arbitrary hosts',()=>{
 assert.equal(validAssetUrl('https://cdn.shopify.com/app-store/icon.png'),true);
 assert.equal(validAssetUrl('https://play-lh.googleusercontent.com/icon'),true);
 for(const url of ['http://127.0.0.1/private','https://evil.example/a.png','file:///etc/passwd','https://cdn.shopify.com.evil.example/image'])assert.equal(validAssetUrl(url),false);
});

test('Shopify profile handle changes are discovered from the verified developer link',()=>{assert.equal(resolveShopifyProfile('<a href="https://apps.shopify.com/partners/new-handle">Ramniwas Saharan</a>'),'https://apps.shopify.com/partners/new-handle');assert.throws(()=>resolveShopifyProfile('<a href="https://evil.example/partners/new-handle">Ramniwas Saharan</a>'))});
test('a newly discovered Shopify app creates a Shopify detail entry',()=>{
 const row={...old,id:'shopify:packly-2',storeId:'packly-2',platform:'Shopify',title:'Packly',url:'https://apps.shopify.com/packly-2',assets:{icon:'/store-assets/packly.jpg',screenshots:[]}};
 const [app]=buildCatalog([], [row]);assert.equal(app.slug,'shopify-packly-2');assert.equal(app.kind,'shopify');assert.equal(app.stores[0].label,'Shopify App Store');assert.equal(app.icon,'/store-assets/packly.jpg');
});

test('Apple preorders with a future release date are not imported as live apps',()=>{const row={wrapperType:'software',trackId:3,artistId:1872939489,trackName:'Not released',trackViewUrl:'https://apps.apple.com/app/id3',releaseDate:'2999-01-01T00:00:00Z'};assert.deepEqual(normalizeApple([row],1872939489),[])});
