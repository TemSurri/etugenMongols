import test from 'node:test';
import assert from 'node:assert/strict';
import {matchesDateFilter} from '../src/sections/admin/model/dateFilter.ts';
const now=new Date('2026-12-11T18:00:00Z');
test('initiative date filters preserve remaining occurrences and undated drafts',()=>{
 assert.equal(matchesDateFilter(['2026-12-01','2026-12-20'],'UPCOMING',now),true);
 assert.equal(matchesDateFilter(['2026-12-01','2026-12-20'],'PAST',now),false);
 assert.equal(matchesDateFilter(['2026-12-01'],'PAST',now),true);
 assert.equal(matchesDateFilter(['2026-12-11'],'UPCOMING',now),true);
 assert.equal(matchesDateFilter([],'ALL',now),true);
 assert.equal(matchesDateFilter([],'UPCOMING',now),false);
 assert.equal(matchesDateFilter([],'PAST',now),false);
});
test('date filtering uses the Calgary calendar across UTC midnight',()=>{
 assert.equal(matchesDateFilter(['2026-12-10'],'UPCOMING',new Date('2026-12-11T01:00:00Z')),true);
});
