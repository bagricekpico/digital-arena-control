import React, { useState } from 'react';

interface MediaFilterBarProps {
  initialSearch?: string;
  onFilter: (filters: { search: string; minDuration?: number; maxDuration?: number }) => void;
}

const minOptions = [
  { label: 'No minimum', value: undefined },
  { label: '10+ minutes', value: 600 },
  { label: '30+ minutes', value: 1800 },
  { label: '1+ hour', value: 3600 }
];

const maxOptions = [
  { label: 'No maximum', value: undefined },
  { label: 'Up to 10 minutes', value: 600 },
  { label: 'Up to 30 minutes', value: 1800 },
  { label: 'Up to 1 hour', value: 3600 },
  { label: 'Feature length (90 min)', value: 5400 }
];

const MediaFilterBar: React.FC<MediaFilterBarProps> = ({ initialSearch = '', onFilter }) => {
  const [search, setSearch] = useState(initialSearch);
  const [minDuration, setMinDuration] = useState<number | undefined>(undefined);
  const [maxDuration, setMaxDuration] = useState<number | undefined>(undefined);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onFilter({ search, minDuration, maxDuration });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg shadow-black/30 sm:flex-row"
    >
      <div className="flex-1">
        <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">Search</label>
        <div className="mt-1 flex items-center rounded-xl border border-slate-700 bg-slate-950 px-3">
          <span className="mr-2 text-slate-500">🔍</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Find by filename"
            className="flex-1 bg-transparent py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500"
          />
        </div>
      </div>
      <div className="grid w-full grid-cols-1 gap-3 sm:w-auto sm:grid-cols-2">
        <div className="flex flex-col">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">Min duration</label>
          <select
            value={minDuration ?? ''}
            onChange={(event) => setMinDuration(event.target.value ? Number(event.target.value) : undefined)}
            className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-400 focus:outline-none"
          >
            {minOptions.map((option) => (
              <option key={option.label} value={option.value ?? ''} className="bg-slate-900 text-slate-100">
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-400">Max duration</label>
          <select
            value={maxDuration ?? ''}
            onChange={(event) => setMaxDuration(event.target.value ? Number(event.target.value) : undefined)}
            className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-indigo-400 focus:outline-none"
          >
            {maxOptions.map((option) => (
              <option key={option.label} value={option.value ?? ''} className="bg-slate-900 text-slate-100">
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="h-12 w-full rounded-xl bg-indigo-500 text-sm font-semibold text-white shadow transition hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-950 sm:w-40"
      >
        Apply filters
      </button>
    </form>
  );
};

export default MediaFilterBar;
