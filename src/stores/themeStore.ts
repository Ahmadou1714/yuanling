import { defineStore } from "pinia";
import { computed, ref, watch } from "vue";

export type ThemeMode = "light" | "dark" | "system";
export type SeasonalTheme = "default" | "spring" | "summer" | "autumn" | "winter" | "newYear";

interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export const useThemeStore = defineStore("theme", () => {
  // État
  const currentMode = ref<ThemeMode>("system");
  const currentSeason = ref<SeasonalTheme>("default");
  const systemDarkMode = ref(false);
  const isAutoSeasonal = ref(true);

  // Couleurs par saison
  const seasonalColors: Record<SeasonalTheme, ThemeColors> = {
    default: {
      primary: "#E11D48",
      secondary: "#BE123C",
      accent: "#FB7185",
      background: "#FFFFFF",
      text: "#111827",
    },
    spring: {
      primary: "#EC4899",
      secondary: "#DB2777",
      accent: "#F9A8D4",
      background: "#FDF2F8",
      text: "#831843",
    },
    summer: {
      primary: "#059669",
      secondary: "#047857",
      accent: "#34D399",
      background: "#ECFDF5",
      text: "#064E3B",
    },
    autumn: {
      primary: "#D97706",
      secondary: "#B45309",
      accent: "#FBBF24",
      background: "#FFFBEB",
      text: "#78350F",
    },
    winter: {
      primary: "#2563EB",
      secondary: "#1D4ED8",
      accent: "#60A5FA",
      background: "#EFF6FF",
      text: "#1E3A8A",
    },
    newYear: {
      primary: "#DC2626",
      secondary: "#B91C1C",
      accent: "#FCA5A5",
      background: "#FEF2F2",
      text: "#7F1D1D",
    },
  };

  // Getters
  const isDarkMode = computed(() => {
    if (currentMode.value === "system") {
      return systemDarkMode.value;
    }
    return currentMode.value === "dark";
  });

  const currentThemeColors = computed(() => {
    return seasonalColors[currentSeason.value];
  });

  // Actions
  function setThemeMode(mode: ThemeMode) {
    currentMode.value = mode;
    localStorage.setItem("theme-mode", mode);
  }

  function setSeasonalTheme(theme: SeasonalTheme) {
    currentSeason.value = theme;
    localStorage.setItem("seasonal-theme", theme);
  }

  function toggleAutoSeasonal() {
    isAutoSeasonal.value = !isAutoSeasonal.value;
    localStorage.setItem("auto-seasonal", String(isAutoSeasonal.value));
  }

  // Initialisation
  function init() {
    // Charger les préférences sauvegardées
    const savedMode = localStorage.getItem("theme-mode") as ThemeMode | null;
    const savedSeason = localStorage.getItem("seasonal-theme") as SeasonalTheme | null;
    const savedAutoSeasonal = localStorage.getItem("auto-seasonal");

    if (savedMode) currentMode.value = savedMode;
    if (savedSeason) currentSeason.value = savedSeason;
    if (savedAutoSeasonal !== null) isAutoSeasonal.value = savedAutoSeasonal === "true";

    // Observer les changements du mode système
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    systemDarkMode.value = mediaQuery.matches;

    mediaQuery.addEventListener("change", (e) => {
      systemDarkMode.value = e.matches;
    });

    // Mettre à jour le thème saisonnier si activé
    if (isAutoSeasonal.value) {
      updateSeasonalTheme();
    }
  }

  // Mise à jour automatique du thème saisonnier
  function updateSeasonalTheme() {
    const now = new Date();
    const month = now.getMonth();

    // Vérifier d'abord si c'est le Nouvel An chinois (approximatif)
    const lunarNewYear = isLunarNewYear(now);
    if (lunarNewYear) {
      setSeasonalTheme("newYear");
      return;
    }

    // Sinon, définir selon la saison
    if (month >= 2 && month <= 4) setSeasonalTheme("spring");
    else if (month >= 5 && month <= 7) setSeasonalTheme("summer");
    else if (month >= 8 && month <= 10) setSeasonalTheme("autumn");
    else setSeasonalTheme("winter");
  }

  // Fonction helper pour vérifier si c'est la période du Nouvel An chinois
  function isLunarNewYear(date: Date): boolean {
    // Implémentation simplifiée - à améliorer avec un vrai calendrier lunaire
    const month = date.getMonth();
    const day = date.getDate();
    return month === 1 && day >= 1 && day <= 15; // Approximation
  }

  // Appliquer les changements de thème
  watch([isDarkMode, currentThemeColors], () => {
    const root = document.documentElement;
    const colors = currentThemeColors.value;

    // Appliquer les couleurs du thème
    root.style.setProperty("--color-primary", colors.primary);
    root.style.setProperty("--color-secondary", colors.secondary);
    root.style.setProperty("--color-accent", colors.accent);

    // Appliquer le mode sombre/clair
    if (isDarkMode.value) {
      root.classList.add("dark");
      root.style.setProperty("--color-background", "#111827");
      root.style.setProperty("--color-text", "#F9FAFB");
    } else {
      root.classList.remove("dark");
      root.style.setProperty("--color-background", colors.background);
      root.style.setProperty("--color-text", colors.text);
    }
  });

  return {
    currentMode,
    currentSeason,
    isDarkMode,
    isAutoSeasonal,
    currentThemeColors,
    setThemeMode,
    setSeasonalTheme,
    toggleAutoSeasonal,
    init,
  };
});
