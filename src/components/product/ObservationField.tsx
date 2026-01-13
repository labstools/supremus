interface ObservationFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export function ObservationField({ value, onChange }: ObservationFieldProps) {
  return (

    <div className="mt-2">
      <h3 className="font-semibold mb-2">Observações</h3>

    <div>
      <h3 className="font-semibold mb-2">Observações</h3>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ex: Sem açúcar, bem gelado..."
        rows={3}

        className="
          w-full 
          p-3 
          rounded-lg 
          border 
          resize-none 
          focus:ring-2 
          focus:ring-purple-500
          bg-white

        className="w-full p-3 rounded-lg border resize-none focus:ring-2 focus:ring-purple-500"

      />
    </div>
  );
}
