import { useState, type FormEvent } from 'react';
import { Search, X } from 'lucide-react';

export function SearchBar({
  initialValue = '',
  placeholder = 'Search English or Telugu names (e.g., Avakaya, కారం పొడి, Prawn)...',
  onSearch,
  className = '',
  autoFocus = false,
}: {
  initialValue?: string;
  placeholder?: string;
  onSearch: (query: string) => void;
  className?: string;
  autoFocus?: boolean;
}) {
  const [value, setValue] = useState(initialValue);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form onSubmit={handleSubmit} className={`relative flex items-center ${className}`} role="search">
      <label htmlFor="nanny-search-input" className="sr-only">
        Search products
      </label>
      <Search
        className="pointer-events-none absolute left-4 h-4 w-4 text-earth-500"
        aria-hidden="true"
      />
      <input
        id="nanny-search-input"
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => {
          setValue(e.target.value);
          onSearch(e.target.value);
        }}
        placeholder={placeholder}
        className="h-11 w-full rounded-full border border-earth-900/15 bg-white pl-11 pr-10 text-sm text-earth-900 placeholder:text-earth-400 focus:border-chilli-500 focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            setValue('');
            onSearch('');
          }}
          aria-label="Clear search query"
          className="absolute right-3 cursor-pointer rounded-full p-1 text-earth-400 hover:bg-cream-200 hover:text-earth-900"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      )}
    </form>
  );
}
