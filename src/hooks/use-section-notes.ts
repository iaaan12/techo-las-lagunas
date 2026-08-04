"use client";

import * as React from "react";
import { useLocalStorage } from "./use-local-storage";

const STORAGE_KEY = "techo-las-lagunas-notes-v1";

export interface SectionNote {
  text: string;
  updatedAt: number;
}

/** Hook para gestionar notas personales por sección, persistidas en localStorage. */
export function useSectionNotes() {
  const [notes, setNotes, hydrated] = useLocalStorage<Record<string, SectionNote>>(
    STORAGE_KEY,
    {}
  );

  const getNote = React.useCallback(
    (sectionId: string): string => notes[sectionId]?.text ?? "",
    [notes]
  );

  const setNote = React.useCallback(
    (sectionId: string, text: string) => {
      setNotes((prev) => {
        const trimmed = text.trim();
        const next = { ...prev };
        if (trimmed) {
          next[sectionId] = { text: trimmed, updatedAt: Date.now() };
        } else {
          delete next[sectionId];
        }
        return next;
      });
    },
    [setNotes]
  );

  const deleteNote = React.useCallback(
    (sectionId: string) => {
      setNotes((prev) => {
        const next = { ...prev };
        delete next[sectionId];
        return next;
      });
    },
    [setNotes]
  );

  const notesCount = React.useMemo(
    () => Object.keys(notes).length,
    [notes]
  );

  const sectionsWithNotes = React.useMemo(
    () => Object.keys(notes),
    [notes]
  );

  return { notes, getNote, setNote, deleteNote, notesCount, sectionsWithNotes, hydrated };
}
