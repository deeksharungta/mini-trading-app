interface ChoiceRowProps<Id> {
  title: string;
  choices: readonly { id: Id; name: string }[];
  used: Id;
  chosen: Id;
  onChoose: (id: Id) => void;
}

export function ChoiceRow<Id extends string>(props: ChoiceRowProps<Id>) {
  const { title, choices, used, chosen, onChoose } = props;
  return (
    <div role="group" aria-label={title}>
      <h3 className="pb-2 font-semibold">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {choices.map(({ id, name }) => (
          <button
            key={id}
            onClick={() => onChoose(id)}
            aria-pressed={id === chosen}
            className="min-h-10 rounded-full border border-line bg-card px-3.5 text-sm font-medium text-muted transition-colors hover:text-brand aria-pressed:border-brand aria-pressed:text-brand"
          >
            {name}
            {id === used && <span className="font-normal text-muted"> (in the app)</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
