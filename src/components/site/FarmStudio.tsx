'use client';

import Link from 'next/link';
import { DEFAULT_HOME, DEFAULT_PLOT, chosenTypes, everyPlant, houseOf, plotOf, suggestedMix, typesFor } from '@/content/studio';
import { saveDesign, useDesign } from '@/lib/design';
import { Chips, toggle } from './Chips';
import { Photo } from './Photo';
import { PlotPicker } from './PlotPicker';

/** The visitor picks a plot and its plants, and sees them take their place on a plan of the farm. */
export function FarmStudio() {
  const { plot = DEFAULT_PLOT, home, ...design } = useDesign();
  const plants = design.plants ?? suggestedMix(plot); // until the visitor changes it, the mix follows the plot
  const choose = (next: readonly string[]) => saveDesign({ plants: next });
  const { size, growBox } = plotOf(plot);
  const chosen = chosenTypes(plot, plants);
  const count = chosen.reduce((sum, type) => sum + type.plants.length, 0);
  const inGrowBox = chosen.filter(({ place }) => place === 'container');
  const house = houseOf(home ?? DEFAULT_HOME);

  return (
    <div className="studio">
      <div className="studio-choices">
        <PlotPicker plot={plot} />
        <div className="included">
          <Photo img="farm-container" alt="" sizes="120px" />
          <div><h3>Your GrowBox</h3><p>{growBox}. It is a growing room in a container, planned for every farm.</p></div>
        </div>
        <div className="studio-tools">
          <button type="button" onClick={() => choose(everyPlant(plot))}>Choose all plants</button>
          <button type="button" onClick={() => choose(suggestedMix(plot))}>Use our suggested mix</button>
          <button type="button" onClick={() => choose([])}>Clear</button>
        </div>
        {typesFor(plot).map((type) => (
          <Chips key={type.name} type="checkbox" title={type.name} text={type.text} options={type.plants} selected={plants} onPick={(plant) => choose(toggle(plants, plant))} />
        ))}
      </div>

      <div className="studio-output" id="output">
        <h3>Your farm, {size === 'One acre' ? 'one acre' : size}</h3>
        <p role="status">{count === 0 ? 'No plants chosen yet.' : `${count} ${count === 1 ? 'plant' : 'plants'} chosen`}</p>
        <div className="plan">
          {chosen.filter(({ place }) => place === 'land').map((type) => (
            <div className={type.name === 'Timber trees' ? 'zone timber' : 'zone orchard'} key={type.name}>
              <div className="trees" aria-hidden="true">{type.plants.flatMap((plant) => [1, 2, 3].map((n) => <i key={plant + n} />))}</div>
              <h4>{type.name}</h4><p>{type.plants.join(', ')}</p>
            </div>
          ))}
          <div className="zone plan-home">
            <Photo img={house.img} alt="" sizes="260px" />
            <div><h4>{home ? house.name : 'Your home'}</h4><Link href="/home-studio">{home ? 'Change your home' : 'Design your home'}</Link></div>
          </div>
          <div className="zone box">
            <div className="panels" aria-hidden="true" />
            <h4>{growBox}</h4>
            {inGrowBox.length ? (
              <ul>{inGrowBox.map((type) => <li key={type.name}><b>{type.name}</b> {type.plants.join(', ')}</li>)}</ul>
            ) : <p>Empty shelves, ready for your plants.</p>}
          </div>
        </div>
        <a className="btn btn-primary" href="#join" onClick={() => saveDesign({ plot, plants })}>Send this farm to our team</a>
        <p className="note">This is an idea, not a final plan or an offer. What suits the soil, the water and the GrowBox still has to be checked.</p>
      </div>
    </div>
  );
}
