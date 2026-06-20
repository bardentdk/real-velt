"use client";

import { ReactNode, useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import styles from "./AccessibleAccordion.module.css";

export type AccessibleAccordionItem = {
  title: string;
  content: ReactNode;
};

type AccessibleAccordionProps = {
  items: AccessibleAccordionItem[];
  defaultOpenIndex?: number;
};

export function AccessibleAccordion({ items, defaultOpenIndex = 0 }: AccessibleAccordionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);

  return (
    <div className={styles.accordion}>
      {items.map((item, index) => {
        const open = index === openIndex;
        const buttonId = `${baseId}-button-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <section className={styles.item} key={item.title}>
            <h3>
              <button
                aria-controls={panelId}
                aria-expanded={open}
                id={buttonId}
                onClick={() => setOpenIndex(open ? -1 : index)}
                type="button"
              >
                <span>{item.title}</span>
                <ChevronDown aria-hidden="true" className={styles.icon} size={20} />
              </button>
            </h3>
            <div
              aria-labelledby={buttonId}
              className={styles.panel}
              hidden={!open}
              id={panelId}
              role="region"
            >
              {item.content}
            </div>
          </section>
        );
      })}
    </div>
  );
}
