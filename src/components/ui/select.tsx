'use client';

import { useId, type ComponentPropsWithoutRef } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { useSelect } from '@/hooks/use-select';

type SelectProps = Omit<
  ComponentPropsWithoutRef<'button'>,
  'children' | 'value' | 'onChange' | 'name' | 'type'
> & {
  name: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
};

export function Select({
  id,
  name,
  value,
  options,
  onChange,
  className = '',
  onKeyDown,
  ...rest
}: SelectProps) {
  const generatedId = useId();
  const triggerId = id ?? generatedId;
  const listId = `${triggerId}-options`;
  const select = useSelect(options, value, onChange);

  return (
    <div
      className="select"
      ref={select.rootRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          select.setOpen(false);
      }}
    >
      <input type="hidden" name={name} value={value} disabled={rest.disabled} />
      <button
        {...rest}
        id={triggerId}
        ref={select.triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={select.open}
        aria-controls={listId}
        aria-activedescendant={
          select.open ? `${listId}-${select.activeIndex}` : undefined
        }
        className={`select-trigger ${className}`}
        onClick={select.toggle}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!event.defaultPrevented) select.onKeyDown(event);
        }}
      >
        <span>{value}</span>
        <ChevronDown size={16} className="select-chevron" aria-hidden="true" />
      </button>
      {select.open && (
        <ul
          id={listId}
          ref={select.listRef}
          role="listbox"
          data-placement={select.placement}
          aria-labelledby={triggerId}
          className="select-menu"
        >
          {options.map((option, index) => (
            <li
              key={option}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={option === value}
              data-active={index === select.activeIndex || undefined}
              className="select-option"
              onMouseDown={(event) => event.preventDefault()}
              onPointerMove={(event) => {
                if (event.pointerType === 'mouse') select.setActiveIndex(index);
              }}
              onClick={() => select.choose(index)}
            >
              <span>{option}</span>
              {option === value && <Check size={16} aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
