'use client';

import Link from 'next/link';
import { DEFAULT_HOME, HOME_EXTRAS, HOME_QUESTIONS, HOUSES, chosenTypes, homeSentence, houseOf, type HomeDesign } from '@/content/studio';
import { saveDesign, useDesign } from '@/lib/design';
import { Chips, toggle } from './Chips';
import { Photo } from './Photo';

/** The visitor picks a house and its finishes, and sees them as one home. */
export function HomeStudio() {
  const { farm, home = DEFAULT_HOME } = useDesign();
  const change = (next: Partial<HomeDesign>) => saveDesign({ home: { ...home, ...next } });
  const house = houseOf(home);
  const extras = HOME_EXTRAS.filter(({ name }) => home.extras.includes(name));
  const withPhoto = extras.flatMap(({ name, img }) => (img ? [{ name, img }] : []));

  return (
    <div className="studio">
      <div className="studio-choices">
        <fieldset className="pick houses">
          <legend>Choose your house</legend>
          {HOUSES.map(({ name, text, img }) => (
            <label key={name}>
              <input type="radio" name="house" checked={name === house.name} onChange={() => change({ house: name })} />
              <Photo img={img} alt="" sizes="160px" /><span><b>{name}</b> {text}</span>
            </label>
          ))}
        </fieldset>
        {HOME_QUESTIONS.map(({ id, title, options }) => (
          <Chips key={id} type="radio" title={title} options={options.map(({ name }) => name)} selected={[home[id]]} onPick={(name) => change({ [id]: name })} />
        ))}
        <Chips type="checkbox" title="Rooms and extras" text="Choose as many as you like." options={HOME_EXTRAS.map(({ name }) => name)} selected={home.extras} onPick={(name) => change({ extras: toggle(home.extras, name) })} />
      </div>

      <div className="studio-output" id="output">
        <h3>Your home</h3>
        <p role="status">{homeSentence(home)}</p>
        <Photo className="house" img={house.img} alt={house.alt} />
        {withPhoto.length > 0 && <div className="rooms">{withPhoto.map(({ name, img }) => <figure key={name}><Photo img={img} alt="" sizes="200px" /><figcaption>{name}</figcaption></figure>)}</div>}
        {extras.length > withPhoto.length && <p><b>Also in your home:</b> {extras.filter(({ img }) => !img).map(({ name }) => name).join(', ')}</p>}
        <p><b>Around it:</b> {farm ? `your farm, with ${chosenTypes(farm).length} types of plants.` : 'your farm, with a container farm included.'} <Link href="/farm-studio">{farm ? 'Change your farm' : 'Design your farm'}</Link></p>
        <a className="btn btn-primary" href="#join" onClick={() => saveDesign({ home })}>Send this home to our team</a>
        <p className="note">The photos show the style, not your exact design. Our team will plan the size, layout and cost with you.</p>
      </div>
    </div>
  );
}
