import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const context = vm.createContext({});
vm.runInContext(readFileSync('extension/settings.js','utf8'), context);
const {normalize,effective} = context.Wudooh;
test('rejects invalid font names and clamps imported numeric values', () => {
 const result = normalize({font:'url(https://evil.invalid)',size:999,lineHeight:-2});
 assert.equal(result.font,'Vazirmatn'); assert.equal(result.size,250); assert.equal(result.lineHeight,100);
});
test('global disable always wins over a site override', () => {
 assert.equal(effective({global:{enabled:false},sites:{'example.org':{enabled:true}}},'example.org').enabled,false);
});
test('site overrides inherit unchanged global controls', () => {
 const result = effective({global:{font:'Amiri',size:140},sites:{'example.org':{size:160}}},'example.org');
 assert.equal(result.font,'Amiri'); assert.equal(result.size,160);
});
