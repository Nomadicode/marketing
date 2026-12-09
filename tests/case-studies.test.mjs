import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { caseStudyEntries, getCaseStudies } from '../app/data/case-studies.ts';

const locales = ['en', 'es'];
const caseStudies = locales.flatMap((locale) => getCaseStudies(locale));

// These carry over the CHECK constraints the case_studies table enforced.
const maxLengths = {
  name: 100,
  tag: 80,
  blurb: 280,
  summary: 400,
  started: 400,
  discovered: 400,
  did: 400,
  went: 400,
  nextStep: 400,
  technical: 600,
};

test('case study slugs are unique kebab-case', () => {
  const slugs = caseStudyEntries.map((entry) => entry.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});

test('case study text fits its display limits', () => {
  for (const caseStudy of caseStudies) {
    assert.ok(caseStudy.name.trim().length > 0, `${caseStudy.slug}: name`);
    for (const value of Object.values(caseStudy))
      if (typeof value === 'string')
        assert.equal(value, value.trim(), `${caseStudy.slug}: extra spaces`);
    for (const [field, max] of Object.entries(maxLengths)) {
      const value = caseStudy[field];
      if (value === null) continue;
      assert.ok(
        value.length <= max,
        `${caseStudy.slug}: ${field} is ${value.length} characters, limit ${max}`,
      );
    }
  }
});

test('case study links are HTTPS and local images exist', () => {
  for (const caseStudy of caseStudies) {
    if (caseStudy.projectUrl !== null)
      assert.match(caseStudy.projectUrl, /^https:\/\//, caseStudy.slug);
    if (caseStudy.imageUrl === null) continue;
    assert.match(caseStudy.imageUrl, /^(https:\/\/|\/)/, caseStudy.slug);
    if (caseStudy.imageUrl.startsWith('/'))
      assert.ok(
        existsSync(new URL(`../public${caseStudy.imageUrl}`, import.meta.url)),
        `${caseStudy.slug}: public${caseStudy.imageUrl} is missing`,
      );
  }
});

test('every case study is written in English and Spanish alike', () => {
  for (const entry of caseStudyEntries) {
    assert.deepEqual(Object.keys(entry.text).sort(), [...locales].sort());
    const fields = Object.keys(entry.text.en);
    assert.deepEqual(Object.keys(entry.text.es).sort(), [...fields].sort());
    for (const field of fields)
      assert.equal(
        entry.text.en[field] === null,
        entry.text.es[field] === null,
        `${entry.slug}: ${field} is filled in only one language`,
      );
  }
});

test('localized case studies keep order, links, and images', () => {
  for (const locale of locales)
    assert.deepEqual(
      getCaseStudies(locale).map(({ slug, imageUrl, projectUrl }) => ({
        slug,
        imageUrl,
        projectUrl,
      })),
      caseStudyEntries.map(({ slug, imageUrl, projectUrl }) => ({
        slug,
        imageUrl,
        projectUrl,
      })),
    );
});
