import assert from 'node:assert/strict';
import { test } from 'node:test';
import { withWordTips } from '../src/lib/words/lessonWordTips.ts';

test('marks listed words and their forms, never inside a tag', () => {
	const out = withWordTips('<p class="abandon">He <b>abandoned</b> the Plan, then Reduced it.</p>');
	assert.match(out, /<span [^>]*data-he="[^"]+">abandoned<\/span>/);
	assert.match(out, />Reduced<\/span>/);
	assert.ok(out.includes('<p class="abandon">'));
	assert.ok(!out.includes('>Plan<'));
});

test('leaves whole other words alone', () => {
	assert.equal(withWordTips('<p>a brother</p>'), '<p>a brother</p>');
});
