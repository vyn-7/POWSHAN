import { describe, expect, it } from 'vitest';
import { CATS, CAT_TOTAL, type CatId } from '../src/data/cats';
import { QUESTS } from '../src/systems/quests';
import { defaultSave, parseSave } from '../src/systems/save';

const byId = (id: CatId) => CATS.find((cat) => cat.id === id);

describe('the valley cats', () => {
  it('keeps seven distinct cats with real behaviour knobs', () => {
    expect(CAT_TOTAL).toBe(7);
    expect(new Set(CATS.map((cat) => cat.id)).size).toBe(CAT_TOTAL);
    for (const cat of CATS) {
      expect(cat.name.length).toBeGreaterThan(1);
      expect(cat.temperament.answers).toBeGreaterThanOrEqual(0);
      expect(cat.temperament.keepAway).toBeGreaterThanOrEqual(0);
    }
  });

  it('draws Mumu white, with a dark saddle and one black tail', () => {
    const mumu = byId('mumu');
    expect(mumu).toBeDefined();
    if (!mumu) return;
    expect(mumu.colors.tail).toBeTruthy();
    expect(mumu.colors.tailDark).toBeTruthy();
    expect(mumu.headPatch).toBe(false);
    expect(mumu.temperament.dodgesPat).toBe(true);
    expect(mumu.temperament.answers).toBeGreaterThan(1);
    expect(mumu.temperament.follow).toBeGreaterThan(0.4);
  });

  it('gives Dani a white body, a tilapia head/back patch, and a loud voice', () => {
    const dani = byId('dani');
    expect(dani).toBeDefined();
    if (!dani) return;
    expect(dani.pronoun).toBe('he');
    expect(dani.headPatch).toBe(true);
    expect(dani.colors.patch).toBeTruthy();
    expect(dani.colors.fur.toLowerCase()).toBe('#f2ece1');
    expect(dani.temperament.chatter).toBeGreaterThan(0.5);
    expect(dani.temperament.settles).toBeGreaterThan(0);
  });

  it('draws Adidas mostly white with dark spots', () => {
    const adidas = byId('adidas');
    expect(adidas).toBeDefined();
    if (!adidas) return;
    expect(adidas.colors.fur.toLowerCase()).toBe('#f4efe6');
    expect(adidas.colors.belly.toLowerCase()).toBe('#fffaf1');
    expect(adidas.colors.patch?.toLowerCase()).toBe('#2b2724');
    expect(adidas.headPatch).toBe(false);
  });

  it('makes the other cats answer a call differently', () => {
    expect(byId('sean')?.temperament.answers).toBeGreaterThan(0.9);
    expect(byId('uling')?.temperament.answers).toBeLessThan(0.3);
    expect(byId('uling')?.temperament.keepAway).toBeGreaterThan(30);
    expect(byId('powi')?.temperament.settles).toBeGreaterThan(0);
  });

  it('counts all seven cats in the neighbours quest', () => {
    const quest = QUESTS.find((entry) => entry.id === 'cats');
    expect(quest?.goal).toBe(CAT_TOTAL);
  });
});

describe('farmer identity in saves', () => {
  it('starts with Sean and Powi already home', () => {
    const save = defaultSave();
    expect(save.farmer.name).toBe('Rowan');
    expect(save.farmer.avatar).toBe('boy');
    expect(save.cats.sean.met).toBe(true);
    expect(save.cats.powi.met).toBe(true);
    expect(save.quests.cats).toBe(2);
    expect(Object.keys(save.cats)).toHaveLength(CAT_TOTAL);
  });

  it('round-trips a chosen name and avatar', () => {
    const save = defaultSave();
    save.farmer = { name: 'Wren', avatar: 'girl' };
    const parsed = parseSave(JSON.stringify(save));
    expect(parsed.farmer).toEqual({ name: 'Wren', avatar: 'girl' });
  });

  it('sanitises missing or broken identity fields', () => {
    expect(parseSave('{"farmer":{"name":"   ","avatar":"wizard"}}').farmer).toEqual({
      name: 'Rowan',
      avatar: 'boy',
    });
    expect(parseSave('{"farmer":{"name":"A very long farmer name indeed"}}').farmer.name).toHaveLength(16);
  });
});
