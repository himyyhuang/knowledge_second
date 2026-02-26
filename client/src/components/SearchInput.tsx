import React, { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useAppStore } from '@/stores/useAppStore';

const SearchInput: React.FC = () => {
  const {
    searchQuery,
    suggestions,
    showSuggestions,
    setSearchQuery,
    setSuggestions,
    setShowSuggestions,
    searchDocuments,
    clearSearch,
    fetchSuggestions
  } = useAppStore();

  const [inputValue, setInputValue] = useState(searchQuery);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInputValue(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [setShowSuggestions]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setSearchQuery(value);
    
    // 防抖获取建议
    const timer = setTimeout(() => {
      if (value.trim()) {
        fetchSuggestions(value);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  };

  const handleInputFocus = () => {
    if (inputValue.trim() && suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleSearch = async () => {
    if (!inputValue.trim()) return;

    setIsSearching(true);
    setShowSuggestions(false);
    
    try {
      await searchDocuments(inputValue);
    } finally {
      setIsSearching(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      inputRef.current?.blur();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    handleSearch();
  };

  const handleClearSearch = () => {
    setInputValue('');
    setSearchQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    clearSearch();
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full">
      <div className="relative flex items-center">
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          placeholder="输入检索关键词、提问或需求修改指令..."
          className="w-full px-4 py-3 pr-24 border border-border rounded-lg focus:outline-none focus:border-primary"
          disabled={isSearching}
        />
        
        <div className="absolute right-2 flex items-center gap-1">
          {inputValue && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="p-1 rounded hover:bg-secondary"
              title="清除搜索"
            >
              <X size={16} />
            </button>
          )}
          
          <button
            type="button"
            onClick={handleSearch}
            disabled={!inputValue.trim() || isSearching}
            className="p-2 rounded hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            title="搜索"
          >
            {isSearching ? (
              <div className="loading-spinner" />
            ) : (
              <Search size={16} />
            )}
          </button>
        </div>
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div
          ref={suggestionsRef}
          className="absolute z-10 w-full mt-1 bg-white border border-border rounded-lg shadow-lg max-h-60 overflow-y-auto"
        >
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="px-4 py-2 hover:bg-secondary cursor-pointer border-b border-border-light last:border-b-0"
              onClick={() => handleSuggestionClick(suggestion)}
            >
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchInput;