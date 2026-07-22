import { Checkbox } from "@/components/ui/checkbox";

export function CheckboxList({
  options,
  selectedIds,
  onChange,
  emptyLabel = "No hay opciones disponibles.",
}: {
  options: { id: string; name: string }[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  emptyLabel?: string;
}) {
  function toggle(id: string) {
    onChange(selectedIds.includes(id) ? selectedIds.filter((x) => x !== id) : [...selectedIds, id]);
  }

  if (options.length === 0) {
    return <p className="text-sm text-muted-foreground">{emptyLabel}</p>;
  }

  return (
    <div className="grid max-h-56 grid-cols-2 gap-2 overflow-y-auto rounded-md border p-3 sm:grid-cols-3">
      {options.map((option) => (
        <label key={option.id} className="flex items-center gap-2 text-sm">
          <Checkbox checked={selectedIds.includes(option.id)} onCheckedChange={() => toggle(option.id)} />
          {option.name}
        </label>
      ))}
    </div>
  );
}
