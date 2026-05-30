'use client'

import { useState } from 'react'
import { ITEM_CATEGORIES } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface ItemSelectorProps {
  value: string
  onChange: (value: string) => void
  error?: string
}

/**
 * ItemSelector
 *
 * Tabbed item type selector supporting Golf, Firearms, and Custom/Other.
 * Each tab reveals a grid of card-based radio inputs.
 * Accessible — built on real <input type="radio"> elements.
 *
 * Exported as `ClubSelector` for backwards compatibility with QuoteForm.
 */
export function ClubSelector({ value, onChange, error }: ItemSelectorProps) {
  // Default to the category that contains the currently selected value,
  // or the first category if nothing is selected yet.
  const defaultCategory = (() => {
    for (const cat of ITEM_CATEGORIES) {
      if (cat.items.some((item) => item.value === value)) return cat.key
    }
    return ITEM_CATEGORIES[0].key
  })()

  const [activeCategory, setActiveCategory] = useState<string>(defaultCategory)

  const currentItems =
    ITEM_CATEGORIES.find((c) => c.key === activeCategory)?.items ?? ITEM_CATEGORIES[0].items

  return (
    <div>
      <fieldset>
        <legend className="font-sans text-[0.6875rem] uppercase tracking-[0.12em] text-platinum/60 mb-4">
          Item Type
        </legend>

        {/* Category tabs */}
        <div
          className="flex gap-0 mb-4 border border-fog/40 rounded-full p-[3px]"
          role="tablist"
          aria-label="Item categories"
        >
          {ITEM_CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={cn(
                'flex-1 h-8 rounded-full font-sans text-[0.65rem] uppercase tracking-[0.1em] transition-all duration-250',
                activeCategory === cat.key
                  ? 'bg-gold text-obsidian font-semibold'
                  : 'text-platinum/55 hover:text-silver',
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Item grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {currentItems.map((item) => {
            const isSelected = value === item.value
            return (
              <label
                key={item.value}
                className={cn(
                  'relative flex items-center justify-center h-12 px-3 cursor-pointer',
                  'rounded-md border font-sans text-sm tracking-[0.04em] transition-all duration-250',
                  isSelected
                    ? 'border-gold text-gold bg-gold/5'
                    : 'border-fog text-platinum/70 hover:border-platinum/30 hover:text-silver',
                )}
              >
                <input
                  type="radio"
                  name="itemType"
                  value={item.value}
                  checked={isSelected}
                  onChange={() => onChange(item.value)}
                  className="sr-only"
                />
                {item.label}
                {isSelected && (
                  <span className="absolute top-1 right-1" aria-hidden="true">
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path
                        d="M1 4L3 6L7 2"
                        stroke="#C9A84C"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                )}
              </label>
            )
          })}
        </div>
      </fieldset>

      {error && (
        <p className="mt-2 font-sans text-xs text-red-400/80" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
