"use client";

import { KeyboardEvent, ReactNode, useId, useState } from "react";
import styles from "./AccessibleTabs.module.css";

export type AccessibleTabItem = {
  id: string;
  label: string;
  content: ReactNode;
};

type AccessibleTabsProps = {
  label: string;
  items: AccessibleTabItem[];
};

export function AccessibleTabs({ label, items }: AccessibleTabsProps) {
  const baseId = useId();
  const [activeIndex, setActiveIndex] = useState(0);

  function focusTab(index: number) {
    const tab = document.getElementById(`${baseId}-tab-${items[index]?.id}`);
    tab?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const lastIndex = items.length - 1;
    let nextIndex = index;

    if (event.key === "ArrowRight") {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === "ArrowLeft") {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIndex;
    } else {
      return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    focusTab(nextIndex);
  }

  return (
    <div className={styles.tabs}>
      <div aria-label={label} className={styles.list} role="tablist">
        {items.map((item, index) => {
          const selected = index === activeIndex;

          return (
            <button
              aria-controls={`${baseId}-panel-${item.id}`}
              aria-selected={selected}
              className={styles.tab}
              id={`${baseId}-tab-${item.id}`}
              key={item.id}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              role="tab"
              tabIndex={selected ? 0 : -1}
              type="button"
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item, index) => (
        <section
          aria-labelledby={`${baseId}-tab-${item.id}`}
          className={styles.panel}
          hidden={index !== activeIndex}
          id={`${baseId}-panel-${item.id}`}
          key={item.id}
          role="tabpanel"
          tabIndex={0}
        >
          {item.content}
        </section>
      ))}
    </div>
  );
}
