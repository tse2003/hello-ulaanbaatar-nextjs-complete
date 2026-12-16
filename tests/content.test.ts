import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PAGE_SLUGS} from '../lib/content-types';
import {defaultPage} from '../lib/default-content';
import {validatePage,imagePath,uploadedIds,ValidationError} from '../lib/content-validation';
import {media} from '../lib/media';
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
test('accepts an uploaded image and uses public API path',()=>{
 const page=defaultPage('company');
 const id='98765432-abcd-4567-babc-012345678901';
 page.banner.src='uploads/'+id;
 assert.deepEqual(uploadedIds(validatePage('company',page)),[id]);
 assert.equal(media(page.banner.src),'/api/media/'+id);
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
