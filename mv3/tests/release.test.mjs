import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
const manifest=JSON.parse(readFileSync('extension/manifest.json','utf8'));
test('release manifest uses MV3 with narrowly scoped resources and packaged scripts',()=>{
 assert.equal(manifest.manifest_version,3);
 assert.deepEqual(manifest.permissions,['storage']);
 assert.ok(!manifest.host_permissions);
 for(const entry of manifest.content_scripts) for(const file of entry.js) assert.ok(existsSync(`extension/${file}`));
 assert.ok(existsSync(`extension/${manifest.action.default_popup}`));
 assert.ok(existsSync(`extension/${manifest.background.service_worker}`));
 assert.equal(manifest.web_accessible_resources.length,1);
 assert.deepEqual(manifest.web_accessible_resources[0].resources,['fonts/*.ttf']);
 for(const file of ['settings.js','content.js','popup.js','background.js']){
  const code=readFileSync(`extension/${file}`,'utf8');
  assert.ok(!/\beval\s*\(|new Function\s*\(|\bfetch\s*\(|innerHTML\s*=/.test(code),file);
 }
});
