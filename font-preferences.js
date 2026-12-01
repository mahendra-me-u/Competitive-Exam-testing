"use strict";

(function () {
  const STORAGE_KEY = "mcq-platform-font-preferences";
  const DEFAULT_PREFERENCES = {
    english: "inter",
    bengali: "notoSans"
  };

  const ENGLISH_FONTS = Object.freeze({
    inter: 'Inter, "Segoe UI", Roboto, Arial',
    system: '"Segoe UI", Roboto, Arial',
    serif: 'Georgia, "Times New Roman"'
  });

  const BENGALI_FONTS = Object.freeze({
    notoSans: '"Noto Sans Bengali", "Nirmala UI"',
    nirmala: '"Nirmala UI", "Noto Sans Bengali"',
    notoSerif: '"Noto Serif Bengali", "Nirmala UI"'
  });

  function normalizePreferences(preferences) {
    const values =
      preferences && typeof preferences === "object"
        ? preferences
        : {};

    return {
      english: Object.prototype.hasOwnProperty.call(
        ENGLISH_FONTS,
        values.english
      )
        ? values.english
        : DEFAULT_PREFERENCES.english,
      bengali: Object.prototype.hasOwnProperty.call(
        BENGALI_FONTS,
        values.bengali
      )
        ? values.bengali
        : DEFAULT_PREFERENCES.bengali
    };
  }

  function readPreferences() {
    let serialized;

    try {
      serialized = localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      console.error("Unable to read font preferences from local storage.", error);
      return { ...DEFAULT_PREFERENCES };
    }

    if (!serialized) {
      return { ...DEFAULT_PREFERENCES };
    }

    try {
      return normalizePreferences(JSON.parse(serialized));
    } catch (error) {
      console.error("Unable to parse saved font preferences.", error);
      return { ...DEFAULT_PREFERENCES };
    }
  }

  function applyPreferences(preferences) {
    const normalized = normalizePreferences(preferences);
    const root = document.documentElement;

    root.style.setProperty(
      "--font-english",
      ENGLISH_FONTS[normalized.english]
    );
    root.style.setProperty(
      "--font-bengali",
      BENGALI_FONTS[normalized.bengali]
    );

    return normalized;
  }

  function savePreferences(preferences) {
    const normalized = applyPreferences(preferences);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(normalized)
    );
    return normalized;
  }

  window.MCQFontPreferences = Object.freeze({
    apply: applyPreferences,
    read: readPreferences,
    save: savePreferences
  });

  applyPreferences(readPreferences());
})();
