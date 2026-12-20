import { describe, expect, it } from 'vitest';
import { DEFAULT_FARM, PLANT_TYPES, chosenTypes, everyPlant, farmText } from '@/content/studio';

describe('the farm mix', () => {
  it('gives every plant its own name, because a farm is stored by name', () => {
    const names = PLANT_TYPES.flatMap(({ plants }) => plants);
    expect(new Set(names).size).toBe(names.length);
  });
  it('starts with all ten types', () => {
    expect(chosenTypes(DEFAULT_FARM)).toHaveLength(10);
  });
  it('keeps the extra berries for the bigger container', () => {
    expect(everyPlant('standard')).not.toContain('Blueberries');
    expect(farmText({ size: 'standard', plants: ['Blueberries', 'Mango'] })).toBe('Standard container. Fruit trees: Mango');
    expect(farmText({ size: 'bigger', plants: ['Blueberries'] })).toBe('Bigger container. More berries: Blueberries');
  });
});
