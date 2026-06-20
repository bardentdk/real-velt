"use client";

import { useMemo, useState } from "react";
import { contactPreparation } from "@/config/public-content";
import styles from "./ContactReadinessChecklist.module.css";

export function ContactReadinessChecklist() {
  const [selected, setSelected] = useState<string[]>([]);
  const count = selected.length;
  const total = contactPreparation.length;
  const summary = useMemo(() => {
    if (count === total) {
      return "Votre demande est prête pour un cadrage plus précis.";
    }

    if (count === 0) {
      return "Cochez les éléments déjà clarifiés pour préparer l’échange.";
    }

    return `${count} élément${count > 1 ? "s" : ""} sur ${total} déjà clarifié${count > 1 ? "s" : ""}.`;
  }, [count, total]);

  function toggle(label: string) {
    setSelected((current) =>
      current.includes(label) ? current.filter((item) => item !== label) : [...current, label]
    );
  }

  return (
    <form className={styles.checklist}>
      <fieldset>
        <legend>Préparer votre demande</legend>
        <p id="contact-readiness-help">
          Ce module ne transmet aucune donnée. Il sert seulement à préparer un échange utile.
        </p>
        <div className={styles.items}>
          {contactPreparation.map((item) => (
            <label key={item.label}>
              <input
                aria-describedby="contact-readiness-help"
                checked={selected.includes(item.label)}
                onChange={() => toggle(item.label)}
                type="checkbox"
              />
              <span>
                <strong>{item.label}</strong>
                <small>{item.help}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <p aria-live="polite" className={styles.summary}>
        {summary}
      </p>
    </form>
  );
}
