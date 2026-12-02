'use client';

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';

export function useSelect(
  options: readonly string[],
  value: string,
  onChange: (value: string) => void,
) {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<'top' | 'bottom'>('bottom');
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef({ text: '', time: 0 });

  useLayoutEffect(() => {
    if (!open) return;
    function positionMenu() {
      const trigger = triggerRef.current;
      const list = listRef.current;
      if (!trigger || !list) return;
      const bounds = trigger.getBoundingClientRect();
      const availableBelow = window.innerHeight - bounds.bottom;
      setPlacement(
        availableBelow < list.offsetHeight + 7 && bounds.top > availableBelow
          ? 'top'
          : 'bottom',
      );
    }
    positionMenu();
    window.addEventListener('resize', positionMenu);
    return () => window.removeEventListener('resize', positionMenu);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    const option = list?.children[activeIndex];
    if (!open || !list || !(option instanceof HTMLElement)) return;
    if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop;
    else if (
      option.offsetTop + option.offsetHeight >
      list.scrollTop + list.clientHeight
    ) {
      list.scrollTop =
        option.offsetTop + option.offsetHeight - list.clientHeight;
    }
  }, [open, activeIndex]);

  function toggle() {
    setActiveIndex(Math.max(0, options.indexOf(value)));
    searchRef.current.text = '';
    setOpen(!open);
  }

  function choose(index: number) {
    const option = options[index];
    if (option === undefined) return;
    onChange(option);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!options.length) return;
    const selectedIndex = Math.max(0, options.indexOf(value));
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        event.preventDefault();
        const direction = event.key === 'ArrowDown' ? 1 : -1;
        setActiveIndex(
          open
            ? (activeIndex + direction + options.length) % options.length
            : selectedIndex,
        );
        setOpen(true);
        return;
      }
      case 'Home':
      case 'End':
        event.preventDefault();
        setActiveIndex(event.key === 'Home' ? 0 : options.length - 1);
        setOpen(true);
        return;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (open) choose(activeIndex);
        else toggle();
        return;
      case 'Escape':
        if (open) {
          event.preventDefault();
          event.stopPropagation();
          setOpen(false);
        }
        return;
      case 'Tab':
        setOpen(false);
        return;
    }
    if (
      event.key.length !== 1 ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    const now = Date.now();
    const previous =
      now - searchRef.current.time < 700 ? searchRef.current.text : '';
    const text = previous + event.key.toLowerCase();
    searchRef.current = { text, time: now };
    const prefix = [...text].every((character) => character === text[0])
      ? text[0]
      : text;
    const start = open ? activeIndex : selectedIndex;
    const offset = previous && prefix.length > 1 ? 0 : 1;
    for (let step = 0; step < options.length; step++) {
      const index = (start + offset + step) % options.length;
      if (options[index].toLowerCase().startsWith(prefix)) {
        setActiveIndex(index);
        if (!open) onChange(options[index]);
        break;
      }
    }
  }

  return {
    open,
    placement,
    setOpen,
    activeIndex,
    setActiveIndex,
    rootRef,
    triggerRef,
    listRef,
    toggle,
    choose,
    onKeyDown,
  };
}
