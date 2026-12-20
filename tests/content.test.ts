import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PAGE_SLUGS} from '../lib/content-types';
import {defaultPage} from '../lib/default-content';
import {validatePage,imagePath,ValidationError} from '../lib/content-validation';
import {media} from '../lib/media';
import {getPageContent} from '../lib/content';
test('all six bundled pages are valid and preserve existing content',()=>{
 for(const slug of PAGE_SLUGS){
  const original=defaultPage(slug);
  const valid=validatePage(slug,original);
  assert.equal(valid.slug,slug);
  assert.equal(valid.sections.length,original.sections.length);
  assert.equal(valid.banner.src,original.banner.src);
 }
});
test('all nine original sponsor cards are retained',()=>{
 const valid=validatePage('sponsors',defaultPage('sponsors'));
 assert.equal(valid.sponsors?.length,9);
 assert.equal(valid.sponsors?.filter(s=>s.featured).length,2);
});
test('serves the same bundled content without a server or database',()=>{
 for(const slug of PAGE_SLUGS) assert.deepEqual(getPageContent(slug),defaultPage(slug));
 const banner=defaultPage('company').banner.src!;
 assert.equal(imagePath(banner),banner);
 assert.equal(media(banner),(process.env.NEXT_PUBLIC_BASE_PATH||'')+'/media/'+banner);
});
test('rejects former upload-only paths',()=>{
 assert.throws(()=>imagePath('uploads/98765432-abcd-4567-babc-012345678901'),ValidationError);
});
test('rejects traversal, external and dangerous links, and invalid structure',()=>{
 assert.throws(()=>imagePath('../../secret'),ValidationError);
 assert.throws(()=>imagePath('https://example.com/image.png'),ValidationError);
 const page=defaultPage('about');
 page.sections[12].columns[1].find(b=>b.kind==='link')!.href='javascript:alert(1)';
 assert.throws(()=>validatePage('about',page),ValidationError);
 const missing=defaultPage('about');
 missing.sections.splice(12,1);
 assert.throws(()=>validatePage('about',missing),ValidationError);
});
