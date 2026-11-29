import { useState } from "react";

interface SearchFormProps {
  recipeSearch: string;
  setRecipeSearch: React.Dispatch<React.SetStateAction<string>>;
  onSearch: (searchRecipe: string, limits: number) => void;
}

const SearchForm = (props: SearchFormProps) => {
  const [limit, setLimit] = useState(10);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    props.setRecipeSearch(e.target.value);
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (limit < 1 || limit > 10) return;
    props.onSearch(props.recipeSearch, limit);
  };
  return (
    <form
      className="relative mx-auto flex w-full max-w-xl flex-col gap-3"
      onSubmit={handleSubmit}
    >
      <div className="relative">
        <svg
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <circle cx="11" cy="11" r="7" />
          <path strokeLinecap="round" d="m16 16 4 4" />
        </svg>

        <input
          placeholder="Search"
          value={props.recipeSearch}
          onChange={handleOnChange}
          className="block w-full rounded-xl border border-stone-200 bg-white py-3 pl-12 pr-5 text-sm text-[#302A25] shadow-sm outline-none transition-all placeholder:text-stone-400 hover:border-stone-400 focus:border-[#B85C38] focus:ring-2 focus:ring-[#B85C38]/20"
        />
      </div>
      <div className="flex items-end gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-stone-600">
            Result limit
          </label>
          <input
            type="number"
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            min={1}
            max={10}
            className="w-24 rounded-lg border border-stone-200 bg-white px-3 py-2.5 text-sm text-[#302A25] outline-none transition focus:border-[#B85C38] focus:ring-2 focus:ring-[#B85C38]/20"
          />
        </div>
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#B85C38] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9F4D30] active:scale-[0.98]"
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchForm;
