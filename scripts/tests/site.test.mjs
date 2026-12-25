// Tests for the terminal's steps, security.txt and the certifications. Run with `npm test`.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';

import { appliedSkills, certs, expiredCerts, inDate, levels } from '../../lib/certs.ts';
import { securityTxt } from '../../lib/security-txt.ts';
import { examples, firstFrame, nextStep } from '../../lib/terminal.ts';

test('the terminal prints every example once, in order, then rests on the last', () => {
    const printed = [];
    let frame = firstFrame;
    let elapsed = 0;
    for (let step = nextStep(frame); step; step = nextStep(frame)) {
        assert.ok(step.wait > 0);
        elapsed += step.wait;
        frame = step.frame;
        assert.ok(frame.typed <= examples[frame.example].cmd.length);
        if (frame.printed) {
            assert.equal(frame.typed, examples[frame.example].cmd.length, 'output came before the whole command');
            printed.push(frame.example);
        }
        assert.ok(printed.length <= examples.length, 'the animation started again');
    }
    assert.deepEqual(printed, examples.map((_, i) => i));
    assert.ok(elapsed < 90_000, `a pass takes ${elapsed} ms`);
});

test('each output fits the terminal on a small phone: two lines of about 40 characters', () => {
    for (const { cmd, output } of examples) {
        const lines = output.split('\n').reduce((n, line) => n + Math.ceil(line.length / 40), 0);
        assert.ok(lines <= 2, `${cmd} prints ${lines} lines`);
        assert.ok(cmd.length <= 68, `${cmd} wraps onto a third line`);
    }
});

test('security.txt has what RFC 9116 requires, and is valid for less than a year', () => {
    const now = new Date('2026-12-25T05:23:00Z');
    const text = securityTxt({ url: 'https://example.com', email: 'me@example.com', now });
    const field = (name) => [...text.matchAll(new RegExp(`^${name}: (.+)$`, 'gm'))].map((m) => m[1]);
    assert.deepEqual(field('Contact'), ['mailto:me@example.com']);
    assert.deepEqual(field('Canonical'), ['https://example.com/.well-known/security.txt']);
    assert.equal(field('Expires').length, 1);
    const days = (new Date(field('Expires')[0]) - now) / 86_400_000;
    assert.ok(days > 300 && days < 365, `valid for ${days} days`);
    assert.ok(text.endsWith('\n'));
});

test('each certification has its picture, a page of its own and a real date', () => {
    for (const cert of [...certs, ...appliedSkills, ...expiredCerts]) {
        assert.ok(existsSync(new URL(`../../public${cert.image}`, import.meta.url)), `${cert.image} is missing`);
        assert.match(cert.href, /^https:\/\/(www\.credly\.com\/badges\/[0-9a-f-]{36}\/public_url|learn\.microsoft\.com\/en-gb\/users\/craig-thacker\/credentials\/[0-9a-f]{15,16})$/);
        if (cert.expires) assert.equal(new Date(cert.expires).toISOString().slice(0, 10), cert.expires);
        if (cert.year) assert.ok(cert.year >= 2020 && cert.year <= 2026, `${cert.name}: ${cert.year}`);
    }
    const all = [...certs, ...appliedSkills, ...expiredCerts];
    assert.equal(new Set(all.map((cert) => cert.href)).size, all.length);
    assert.equal(new Set(all.map((cert) => cert.name)).size, all.length);
});

test('every certification has a score out of 10 and a take, and each list runs hardest first', () => {
    for (const cert of [...certs, ...expiredCerts]) {
        assert.ok(Number.isInteger(cert.score) && cert.score >= 0 && cert.score <= 10, `${cert.name}: ${cert.score}`);
        assert.ok(cert.thoughts.length > 40, `${cert.name} has no take`);
    }
    for (const list of [...Object.keys(levels).map((level) => certs.filter((cert) => cert.level === level)), expiredCerts]) {
        const scores = list.map((cert) => cert.score);
        assert.deepEqual(scores, [...scores].sort((a, b) => b - a));
    }
});

test('a certification shows on its last day and not on the day after', () => {
    const [cert] = certs;
    const one = [{ ...cert, expires: '2028-08-02' }];
    assert.equal(inDate(one, '2028-08-02').length, 1);
    assert.equal(inDate(one, '2028-08-03').length, 0);
    assert.equal(inDate([{ ...cert, expires: undefined }], '2099-01-01').length, 1, 'one that never runs out stays');
});
