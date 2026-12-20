import { useId } from 'react';

type Props = {
  type: 'checkbox' | 'radio'; title: string; text?: string;
  options: readonly string[]; selected: readonly string[]; onPick: (option: string) => void;
};

/** A question whose answers are small buttons. */
export function Chips({ type, title, text, options, selected, onPick }: Props) {
  const name = useId();
  return (
    <fieldset className="pick">
      <legend>{title}</legend>
      {text && <p>{text}</p>}
      <div className="chips">
        {options.map((option) => (
          <label key={option}><input type={type} name={name} checked={selected.includes(option)} onChange={() => onPick(option)} /><span>{option}</span></label>
        ))}
      </div>
    </fieldset>
  );
}

/** The list with the option added, or taken out if it was there. */
export const toggle = (list: readonly string[], option: string) =>
  list.includes(option) ? list.filter((item) => item !== option) : [...list, option];
