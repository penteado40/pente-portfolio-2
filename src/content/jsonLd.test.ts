import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readDictionary } from '../i18n/readDictionary.ts';
import { hubJsonLd, personaJsonLd } from './jsonLd.ts';

test('a persona page is a ProfilePage at its own URL and language', () => {
  const page = personaJsonLd('audio', 'pt', readDictionary('pt', 'audio'));
  assert.equal(page['@type'], 'ProfilePage');
  assert.equal(page.url, 'https://www.felipepenteado.com.br/pt/audio');
  assert.equal(page.inLanguage, 'pt-BR');
  assert.equal(page.mainEntity.jobTitle, 'Engenheiro de Áudio');
});

test('every page describes the same Person', () => {
  const dev = personaJsonLd('dev', 'en', readDictionary('en', 'dev')).mainEntity['@id'];
  const audio = personaJsonLd('audio', 'pt', readDictionary('pt', 'audio')).mainEntity['@id'];
  const [site, person] = hubJsonLd('en', readDictionary('en', 'hub'))['@graph'];
  assert.equal(dev, audio);
  assert.equal(person['@id'], dev);
  assert.deepEqual('publisher' in site && site.publisher, { '@id': dev });
});
