import React, { useState, useMemo, useRef, useEffect, forwardRef, useImperativeHandle } from 'react';

// =====================================
// REUSABLE VIRTUALIZED SELECT COMPONENT
// =====================================

const VirtualizedSelect = forwardRef(({
  options = [],
  value = null,
  onChange = () => {},
  onInputChange = () => {},
  placeholder = "Pilih opsi...",
  isSearchable = true,
  isClearable = true,
  isDisabled = false,
  isMulti = false,
  maxMenuHeight = 200,
  itemHeight = 40,
  maxInitialOptions = 100,
  maxSearchResults = 50,
  noOptionsMessage = "Tidak ada opsi",
  loadingMessage = "Memuat...",
  className = "",
  menuClassName = "",
  optionClassName = "",
  isLoading = false,
  filterOption = null, // Custom filter function
  getOptionLabel = (option) => option.label,
  getOptionValue = (option) => option.value,
  isOptionDisabled = () => false,
  onMenuOpen = () => {},
  onMenuClose = () => {},
  onFocus = () => {},
  onBlur = () => {},
  autoFocus = false,
  ...props
}, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [scrollTop, setScrollTop] = useState(0);

  const inputRef = useRef(null);
  const listRef = useRef(null);
  const containerRef = useRef(null);

  // Expose methods via ref
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
    openMenu: () => setIsOpen(true),
    closeMenu: () => setIsOpen(false),
    clearValue: () => handleClear()
  }), []);

  // Filter options
  const filteredOptions = useMemo(() => {
    let filtered = options;

    // Apply custom filter if provided
    if (filterOption && inputValue) {
      filtered = options.filter(option => filterOption(option, inputValue));
    } else if (inputValue.trim()) {
      // Default filtering
      filtered = options.filter(option =>
        getOptionLabel(option).toLowerCase().includes(inputValue.toLowerCase())
      );
    }

    // Limit results for performance
    if (!inputValue.trim()) {
      return filtered.slice(0, maxInitialOptions);
    }
    return filtered.slice(0, maxSearchResults);
  }, [options, inputValue, filterOption, getOptionLabel, maxInitialOptions, maxSearchResults]);

  // Virtualization calculations
  const visibleCount = Math.floor(maxMenuHeight / itemHeight);
  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = Math.min(startIndex + visibleCount + 2, filteredOptions.length);
  const visibleOptions = filteredOptions.slice(startIndex, endIndex);

  // Handle selection
  const handleSelect = (option) => {
    if (isOptionDisabled(option)) return;

    if (isMulti) {
      const currentValues = Array.isArray(value) ? value : [];
      const optionValue = getOptionValue(option);
      const isSelected = currentValues.some(v => getOptionValue(v) === optionValue);

      let newValue;
      if (isSelected) {
        newValue = currentValues.filter(v => getOptionValue(v) !== optionValue);
      } else {
        newValue = [...currentValues, option];
      }
      onChange(newValue);
    } else {
      onChange(option);
      setInputValue('');
      setIsOpen(false);
      setFocusedIndex(0);
    }
  };

  // Handle clear
  const handleClear = (e) => {
    if (e) e.stopPropagation();
    onChange(isMulti ? [] : null);
    setInputValue('');
    if (inputRef.current) inputRef.current.focus();
  };

  // Remove single value (for multi-select)
  const handleRemoveValue = (optionToRemove, e) => {
    e.stopPropagation();
    if (isMulti && Array.isArray(value)) {
      const newValue = value.filter(v => getOptionValue(v) !== getOptionValue(optionToRemove));
      onChange(newValue);
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (isDisabled) return;

    if (!isOpen) {
      if (e.key === 'Enter' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        setIsOpen(true);
        onMenuOpen();
        return;
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setFocusedIndex(prev => {
          const next = Math.min(prev + 1, filteredOptions.length - 1);
          scrollIntoView(next);
          return next;
        });
        break;
      case 'ArrowUp':
        e.preventDefault();
        setFocusedIndex(prev => {
          const next = Math.max(prev - 1, 0);
          scrollIntoView(next);
          return next;
        });
        break;
      case 'Enter':
        e.preventDefault();
        if (filteredOptions[focusedIndex]) {
          handleSelect(filteredOptions[focusedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setFocusedIndex(0);
        onMenuClose();
        inputRef.current?.blur();
        break;
      case 'Tab':
        setIsOpen(false);
        onMenuClose();
        break;
    }
  };

  // Scroll into view
  const scrollIntoView = (index) => {
    if (!listRef.current) return;

    const itemTop = index * itemHeight;
    const itemBottom = itemTop + itemHeight;
    const containerTop = scrollTop;
    const containerBottom = scrollTop + maxMenuHeight;

    if (itemTop < containerTop) {
      listRef.current.scrollTop = itemTop;
    } else if (itemBottom > containerBottom) {
      listRef.current.scrollTop = itemBottom - maxMenuHeight;
    }
  };

  // Handle scroll
  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop);
  };

  // Outside click handler
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
        onMenuClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onMenuClose]);

  // Reset focused index when options change
  useEffect(() => {
    setFocusedIndex(0);
  }, [filteredOptions]);

  // Auto focus
  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  // Handle input change
  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onInputChange(newValue);
    if (!isOpen) {
      setIsOpen(true);
      onMenuOpen();
    }
  };

  // Check if option is selected (for multi-select)
  const isOptionSelected = (option) => {
    if (!value) return false;
    if (isMulti && Array.isArray(value)) {
      return value.some(v => getOptionValue(v) === getOptionValue(option));
    }
    return getOptionValue(value) === getOptionValue(option);
  };

  // Render selected values for multi-select
  const renderMultiValue = () => {
    if (!isMulti || !Array.isArray(value) || value.length === 0) return null;

    return value.map((selectedValue, index) => (
      <div
        key={`${getOptionValue(selectedValue)}-${index}`}
        className="flex items-center bg-gray-100 text-gray-800 text-sm px-2 py-1 rounded mr-1 mb-1"
      >
        <span className="truncate max-w-24">{getOptionLabel(selectedValue)}</span>
        <button
          onClick={(e) => handleRemoveValue(selectedValue, e)}
          className="ml-1 text-gray-500 hover:text-gray-700"
          type="button"
        >
          ✕
        </button>
      </div>
    ));
  };

  const hasValue = isMulti ? (Array.isArray(value) && value.length > 0) : value;
  const showPlaceholder = !hasValue && !inputValue;

  return (
    <div ref={containerRef} className={`relative w-full ${className}`} {...props}>
      {/* Control */}
      <div
        className={`
          flex items-center min-h-[38px] px-3 py-1 border rounded transition-colors
          ${isDisabled
            ? 'bg-gray-100 cursor-not-allowed opacity-60'
            : 'bg-white cursor-text'
          }
          ${isOpen
            ? 'border-blue-500 ring-1 ring-blue-500 shadow-sm'
            : 'border-gray-300 hover:border-gray-400'
          }
          ${!isSearchable && !isOpen && !isDisabled ? 'cursor-pointer' : ''}
        `}
        onClick={() => !isSearchable && !isDisabled && setIsOpen(!isOpen)}
      >
        {/* Value Container */}
        <div className="flex-1 min-w-0 flex flex-wrap items-center">
          {isMulti && renderMultiValue()}

          {!isMulti && hasValue && !isOpen ? (
            <span className="truncate text-gray-900">
              {getOptionLabel(value)}
            </span>
          ) : (
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              onFocus={(e) => {
                if (!isDisabled) {
                  setIsOpen(true);
                  onMenuOpen();
                  onFocus(e);
                }
              }}
              onBlur={onBlur}
              onKeyDown={handleKeyDown}
              placeholder={showPlaceholder ? placeholder : ''}
              className="flex-1 min-w-0 outline-none bg-transparent text-gray-900 placeholder-gray-400"
              readOnly={!isSearchable}
              disabled={isDisabled}
            />
          )}
        </div>

        {/* Indicators */}
        <div className="flex items-center gap-1 ml-2">
          {isClearable && hasValue && !isDisabled && (
            <button
              onClick={handleClear}
              className="text-gray-400 hover:text-gray-600 p-1"
              type="button"
              tabIndex={-1}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          )}

          {isLoading ? (
            <div className="animate-spin w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full"></div>
          ) : (
            <div className="text-gray-400">
              <svg className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Menu */}
      {isOpen && !isDisabled && (
        <div className={`absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-gray-300 rounded shadow-lg ${menuClassName}`}>
          {isLoading ? (
            <div className="px-3 py-2 text-gray-500 text-sm flex items-center">
              <div className="animate-spin w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full mr-2"></div>
              {loadingMessage}
            </div>
          ) : filteredOptions.length === 0 ? (
            <div className="px-3 py-2 text-gray-500 text-sm">
              {inputValue ? noOptionsMessage : 'Ketik untuk mencari...'}
            </div>
          ) : (
            <>
              {/* Virtualized list */}
              <div
                ref={listRef}
                className="overflow-auto"
                style={{ height: Math.min(maxMenuHeight, filteredOptions.length * itemHeight) }}
                onScroll={handleScroll}
              >
                {/* Spacer before visible items */}
                <div style={{ height: startIndex * itemHeight }} />

                {/* Visible options */}
                {visibleOptions.map((option, index) => {
                  const actualIndex = startIndex + index;
                  const isFocused = actualIndex === focusedIndex;
                  const isSelected = isOptionSelected(option);
                  const isOptDisabled = isOptionDisabled(option);

                  return (
                    <div
                      key={getOptionValue(option)}
                      onClick={() => !isOptDisabled && handleSelect(option)}
                      onMouseEnter={() => !isOptDisabled && setFocusedIndex(actualIndex)}
                      className={`
                        px-3 py-2 text-sm transition-colors relative
                        ${isOptDisabled
                          ? 'cursor-not-allowed opacity-50'
                          : 'cursor-pointer'
                        }
                        ${isFocused && !isOptDisabled ? 'bg-blue-100 text-blue-900' : ''}
                        ${isSelected ? 'bg-blue-500 text-white' : ''}
                        ${!isFocused && !isSelected && !isOptDisabled ? 'hover:bg-gray-50' : ''}
                        ${optionClassName}
                      `}
                      style={{ height: itemHeight }}
                    >
                      <div className="flex items-center">
                        {isMulti && (
                          <div className={`w-4 h-4 border rounded mr-2 flex items-center justify-center text-xs ${
                            isSelected ? 'bg-white border-white' : 'border-gray-300'
                          }`}>
                            {isSelected && <span className="text-blue-500">✓</span>}
                          </div>
                        )}
                        <div className="truncate flex-1">{getOptionLabel(option)}</div>
                        {isOptDisabled && (
                          <span className="text-xs text-gray-400 ml-2">Disabled</span>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Spacer after visible items */}
                <div style={{
                  height: (filteredOptions.length - endIndex) * itemHeight
                }} />
              </div>

              {/* Footer */}
              <div className="px-3 py-1 text-xs text-gray-500 bg-gray-50 border-t">
                {filteredOptions.length < options.length
                  ? `Menampilkan ${filteredOptions.length} dari ${options.length} opsi`
                  : `${filteredOptions.length} opsi`
                }
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
});

VirtualizedSelect.displayName = 'VirtualizedSelect';
