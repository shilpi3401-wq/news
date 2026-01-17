import { Search } from "lucide-react";
import { useState, useEffect } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  initialQuery?: string;
  isSearching?: boolean;
}

export function SearchBar({ onSearch, initialQuery = "", isSearching = false }: SearchBarProps) {
  const [value, setValue] = useState(initialQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-2xl mx-auto">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors duration-200">
          <Search className="h-6 w-6" />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Ask me to recommend news about..."
          className="block w-full pl-12 pr-4 py-4 rounded-full border-2 border-border/60 bg-white/50 backdrop-blur-sm text-lg shadow-sm placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-300"
        />
        <div className="absolute inset-y-0 right-2 flex items-center">
          <button
            type="submit"
            disabled={!value.trim() || isSearching}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {isSearching ? "Searching..." : "Search"}
          </button>
        </div>
      </div>
      
      {/* Search suggestions/examples (static for now) */}
      <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm text-muted-foreground">
        <span>Try searching:</span>
        <button 
          type="button" 
          onClick={() => { setValue("Asian markets"); onSearch("Asian markets"); }}
          className="hover:text-primary hover:underline"
        >
          "Asian markets"
        </button>
        <span className="opacity-50">•</span>
        <button 
          type="button" 
          onClick={() => { setValue("Technology trends"); onSearch("Technology trends"); }}
          className="hover:text-primary hover:underline"
        >
          "Technology trends"
        </button>
        <span className="opacity-50">•</span>
        <button 
          type="button" 
          onClick={() => { setValue("Climate change policy"); onSearch("Climate change policy"); }}
          className="hover:text-primary hover:underline"
        >
          "Climate change policy"
        </button>
      </div>
    </form>
  );
}
