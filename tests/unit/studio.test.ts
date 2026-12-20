import { describe, expect, it } from 'vitest';
import { DEFAULT_HOME, PLANT_TYPES, PLOTS, chosenTypes, everyPlant, farmText, homeText, suggestedMix } from '@/content/studio';

describe('the farm mix', () => {
  it('gives every plant its own name, because a farm is stored by name', () => {
    const names = PLANT_TYPES.flatMap(({ plants, larger = [] }) => [...plants, ...larger]);
    expect(new Set(names).size).toBe(names.length);
  });
  it('starts with all ten growing categories on every plot', () => {
    for (const { id } of PLOTS) expect(chosenTypes(id, suggestedMix(id))).toHaveLength(10);
  });
  it('keeps the extra berries for plots of 10 guntas and more', () => {
    expect(everyPlant('g5')).not.toContain('Blueberries');
    expect(farmText('g5', ['Blueberries', 'Mango'])).toBe('5.5 guntas (Orchard Courts). One GrowBox. Fruit trees: Mango');
    expect(farmText('g10', ['Blueberries'])).toBe('10 guntas (Garden Streets). Two connected GrowBoxes. Berries: Blueberries');
  });
});

it('a home is described with its plot, its size and solar-ready as standard', () => {
  expect(homeText('g5', { ...DEFAULT_HOME, extras: [] })).toBe('5.5 guntas (Orchard Courts), home covering about 600 sq ft. A terracotta house with a wide, shaded veranda. It has polished Araish lime walls and red oxide floors. Solar-ready.');
});
