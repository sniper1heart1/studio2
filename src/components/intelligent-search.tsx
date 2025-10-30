'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { intelligentSearchSuggestions } from '@/ai/flows/intelligent-search-suggestions';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function IntelligentSearch() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    router.push(`/products?q=${encodeURIComponent(searchQuery.trim())}`);
    setQuery('');
    setSuggestions([]);
    setIsFocused(false);
  };
  
  const debouncedFetchSuggestions = useCallback(
    async (searchQuery: string) => {
      if (searchQuery.length > 2) {
        setIsLoading(true);
        try {
          const result = await intelligentSearchSuggestions({ query: searchQuery });
          setSuggestions(result.suggestions);
        } catch (error) {
          console.error("Failed to fetch suggestions:", error);
          setSuggestions([]);
        } finally {
          setIsLoading(false);
        }
      } else {
        setSuggestions([]);
      }
    },
    []
  );

  useEffect(() => {
    const handler = setTimeout(() => {
      debouncedFetchSuggestions(query);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [query, debouncedFetchSuggestions]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const showSuggestions = isFocused && (suggestions.length > 0 || isLoading);

  return (
    <div className="relative w-full" ref={searchContainerRef}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search products..."
          className="w-full pl-9"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSearch(query);
            }
          }}
        />
        {isLoading && (
          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
        )}
      </div>

      <div
        className={cn(
          'absolute top-full z-10 mt-2 w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-lg transition-all',
          showSuggestions ? 'opacity-100 visible' : 'opacity-0 invisible'
        )}
      >
        {suggestions.length > 0 && (
          <ul>
            {suggestions.map((suggestion, index) => (
              <li key={index}>
                <button
                  className="w-full text-left px-4 py-2 text-sm hover:bg-accent"
                  onClick={() => handleSearch(suggestion)}
                >
                  {suggestion}
                </button>
              </li>
            ))}
          </ul>
        )}
         {isLoading && !suggestions.length && (
            <div className="p-4 text-sm text-center text-muted-foreground">Generating suggestions...</div>
        )}
      </div>
    </div>
  );
}
