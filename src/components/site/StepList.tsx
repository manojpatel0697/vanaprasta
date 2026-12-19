export function StepList({ steps }: { steps: readonly { title: string; text: string }[] }) {
  return (
    <div className="steps">
      {steps.map(({ title, text }) => <div className="step" key={title}><h3>{title}</h3><p>{text}</p></div>)}
    </div>
  );
}
