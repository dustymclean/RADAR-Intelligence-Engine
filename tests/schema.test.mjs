import {test} from 'node:test';
import assert from 'node:assert/strict';
import {valid} from '../services/local-api.mjs';
test('analysis checks required fields',()=>{assert.ok(valid('analyze',{trends:[],anomalies:[],insights:'A',hypothesis:'B'}));assert.ok(!valid('analyze',{trends:[7]}));});
test('rejects malformed advice',()=>assert.ok(!valid('advise',[{type:'Recommended'}])));
test('report requires text',()=>{assert.ok(valid('report','Draft'));assert.ok(!valid('report',''));});
