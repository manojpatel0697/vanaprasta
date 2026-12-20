'use client';

import Link from 'next/link';
import { CONTAINER_SIZES, DEFAULT_FARM, DEFAULT_HOME, chosenTypes, everyPlant, houseOf, suggestedMix, typesFor, type FarmDesign } from '@/content/studio';
import { saveDesign, useDesign } from '@/lib/design';
import { Chips, toggle } from './Chips';
import { Photo } from './Photo';

/** The visitor picks plants, and sees them take their place on a plan of the farm. */
export function FarmStudio() {
  const { farm = DEFAULT_FARM, home } = useDesign();
  const change = (next: Partial<FarmDesign>) => saveDesign({ farm: { ...farm, ...next } });
  const chosen = chosenTypes(farm);
  const count = chosen.reduce((sum, { plants }) => sum + plants.length, 0);
  const inContainer = chosen.filter(({ place }) => place === 'container');
  const house = houseOf(home ?? DEFAULT_HOME);
  const sizeLabel = CONTAINER_SIZES.find(({ id }) => id === farm.size)?.label;

  return (
    <div className="studio">
      <div className="studio-choices">
        <div className="included">
          <Photo img="farm-container" alt="" sizes="120px" />
          <div><h3>Your container farm</h3><p>Included with every farm. It is a growing room with solar panels on its roof.</p></div>
        </div>
        <Chips
          type="radio" title="Choose the container size" options={CONTAINER_SIZES.map(({ label }) => label)} selected={sizeLabel ? [sizeLabel] : []}
          onPick={(label) => {
            const size = CONTAINER_SIZES.find((option) => option.label === label)!.id;
            // The berries that come with the bigger container are chosen at first, like the rest of the mix.
            const added = suggestedMix(size).filter((plant) => !everyPlant(farm.size).includes(plant));
            change({ size, plants: [...farm.plants.filter((plant) => everyPlant(size).includes(plant)), ...added] });
          }}
        />
        <div className="studio-tools">
          <button type="button" onClick={() => change({ plants: everyPlant(farm.size) })}>Choose all plants</button>
          <button type="button" onClick={() => change({ plants: suggestedMix(farm.size) })}>Use our suggested mix</button>
          <button type="button" onClick={() => change({ plants: [] })}>Clear</button>
        </div>
        {typesFor(farm.size).map(({ name, text, plants }) => (
          <Chips key={name} type="checkbox" title={name} text={text} options={plants} selected={farm.plants} onPick={(plant) => change({ plants: toggle(farm.plants, plant) })} />
        ))}
      </div>

      <div className="studio-output" id="output">
        <h3>Your farm</h3>
        <p role="status">{count === 0 ? 'No plants chosen yet.' : `${count} ${count === 1 ? 'plant' : 'plants'} chosen`}</p>
        <div className="plan">
          {chosen.filter(({ place }) => place === 'land').map(({ name, plants }) => (
            <div className={name === 'Timber trees' ? 'zone timber' : 'zone orchard'} key={name}>
              <div className="trees" aria-hidden="true">{plants.flatMap((plant) => [1, 2, 3].map((n) => <i key={plant + n} />))}</div>
              <h4>{name}</h4><p>{plants.join(', ')}</p>
            </div>
          ))}
          <div className="zone plan-home">
            <Photo img={house.img} alt="" sizes="260px" />
            <div><h4>{home ? house.name : 'Your home'}</h4><Link href="/home-studio">{home ? 'Change your home' : 'Design your home'}</Link></div>
          </div>
          <div className="zone box">
            <div className="panels" aria-hidden="true" />
            <h4>{farm.size === 'bigger' ? 'Your bigger container' : 'Your container'}</h4>
            {inContainer.length ? (
              <ul>{inContainer.map(({ name, plants }) => <li key={name}><b>{name}</b> {plants.join(', ')}</li>)}</ul>
            ) : <p>Empty shelves, ready for your plants.</p>}
          </div>
        </div>
        <a className="btn btn-primary" href="#join" onClick={() => saveDesign({ farm })}>Send this farm to our team</a>
        <p className="note">This is an idea, not a final plan. Our team will check what suits your soil, water and container.</p>
      </div>
    </div>
  );
}
