'use client';

import { PLOTS, everyPlant, type PlotId } from '@/content/studio';
import { saveDesign, useDesign } from '@/lib/design';

/** The first question in both studios. The plot decides the GrowBox and the size of the home. */
export function PlotPicker({ plot }: { plot: PlotId }) {
  const { plants } = useDesign();
  return (
    <fieldset className="pick plots">
      <legend>Choose your plot size</legend>
      <div>
        {PLOTS.map(({ id, size, area, place, growBox, home }) => (
          <label key={id}>
            <input
              type="radio" name="plot" checked={id === plot}
              onChange={() => saveDesign({ plot: id, plants: plants?.filter((plant) => everyPlant(id).includes(plant)) })}
            />
            <b>{size}</b><span>{area}</span><span>{place}</span><span>{growBox}</span><span>Home: {home}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
