import { useState, useEffect } from "react";
import { Moon, Sun, Palette, Monitor } from "lucide-react";
import { Logo } from "./components/ui/logo";
import { LogoShowcase } from "./components/showcase/LogoShowcase";
import { ButtonShowcase } from "./components/showcase/ButtonShowcase";
import { InputShowcase } from "./components/showcase/InputShowcase";
import { CheckboxRadioShowcase } from "./components/showcase/CheckboxRadioShowcase";
import { SelectDropdownShowcase } from "./components/showcase/SelectDropdownShowcase";
import { NotificationShowcase } from "./components/showcase/NotificationShowcase";
import { TableShowcase } from "./components/showcase/TableShowcase";
import { CardShowcase } from "./components/showcase/CardShowcase";
import { BadgeShowcase } from "./components/showcase/BadgeShowcase";
import { ProgressShowcase } from "./components/showcase/ProgressShowcase";
import { TabsShowcase } from "./components/showcase/TabsShowcase";
import { TooltipShowcase } from "./components/showcase/TooltipShowcase";
import { SwitchShowcase } from "./components/showcase/SwitchShowcase";
import { ColorPalette } from "./components/showcase/ColorPalette";
import { EnhancedFeaturesShowcase } from "./components/showcase/EnhancedFeaturesShowcase";
import { ThemeDocumentation } from "./components/showcase/ThemeDocumentation";
import { ColorCombinations } from "./components/showcase/ColorCombinations";

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light" | "auto">(
    () => {
      // Check for saved theme preference or default to 'auto'
      if (
        typeof window !== "undefined" &&
        window.localStorage
      ) {
        const saved = localStorage.getItem("rush-theme");
        return (saved as "dark" | "light" | "auto") || "auto";
      }
      return "auto";
    },
  );
  const [showColors, setShowColors] = useState(false);

  // Apply theme on mount and changes
  useEffect(() => {
    const applyTheme = (
      themeMode: "dark" | "light" | "auto",
    ) => {
      let effectiveTheme: "dark" | "light";

      if (themeMode === "auto") {
        // Detect system preference
        effectiveTheme = window.matchMedia(
          "(prefers-color-scheme: dark)",
        ).matches
          ? "dark"
          : "light";
      } else {
        effectiveTheme = themeMode;
      }

      if (effectiveTheme === "light") {
        document.documentElement.setAttribute(
          "data-theme",
          "light",
        );
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
    };

    applyTheme(theme);

    // Listen for system theme changes when in auto mode
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)",
    );
    const handleSystemThemeChange = () => {
      if (theme === "auto") {
        applyTheme("auto");
      }
    };

    mediaQuery.addEventListener(
      "change",
      handleSystemThemeChange,
    );
    return () =>
      mediaQuery.removeEventListener(
        "change",
        handleSystemThemeChange,
      );
  }, [theme]);

  const toggleTheme = () => {
    const themes: Array<"dark" | "light" | "auto"> = [
      "dark",
      "light",
      "auto",
    ];
    const currentIndex = themes.indexOf(theme);
    const newTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(newTheme);
    localStorage.setItem("rush-theme", newTheme);

    // Apply immediately
    let effectiveTheme: "dark" | "light";
    if (newTheme === "auto") {
      effectiveTheme = window.matchMedia(
        "(prefers-color-scheme: dark)",
      ).matches
        ? "dark"
        : "light";
    } else {
      effectiveTheme = newTheme;
    }

    if (effectiveTheme === "light") {
      document.documentElement.setAttribute(
        "data-theme",
        "light",
      );
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  };

  const getThemeIcon = () => {
    switch (theme) {
      case "light":
        return <Sun className="w-4 h-4" />;
      case "dark":
        return <Moon className="w-4 h-4" />;
      case "auto":
        return <Monitor className="w-4 h-4" />;
    }
  };

  const getThemeLabel = () => {
    switch (theme) {
      case "light":
        return "Light";
      case "dark":
        return "Dark";
      case "auto":
        return "Auto";
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: "var(--rush-bg)" }}
    >
      {/* Header with glass effect */}
      <header className="sticky top-0 z-50 glass">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Rush Logo */}
            <div className="flex items-center gap-4">
              <Logo variant="icon" size="md" />
              <div>
                <h1
                  className="text-xl font-semibold"
                  style={{ color: "var(--rush-text-1)" }}
                >
                  Rush UI Kit
                </h1>
                <p
                  className="text-sm"
                  style={{ color: "var(--rush-text-3)" }}
                >
                  Emergency navigation · paramedic support
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowColors(!showColors)}
                className="px-4 py-2 rounded-lg transition-all"
                style={{
                  background: showColors
                    ? "var(--rush-teal)"
                    : "var(--rush-bg3)",
                  color: showColors
                    ? "var(--rush-bg)"
                    : "var(--rush-text-2)",
                  border: "1px solid var(--rush-border)",
                }}
              >
                {showColors ? "Hide Colors" : "Show Colors"}
              </button>

              <button
                onClick={toggleTheme}
                className="px-4 py-2 rounded-lg flex items-center gap-2 transition-all"
                style={{
                  background: "var(--rush-bg3)",
                  color: "var(--rush-text-2)",
                  border: "1px solid var(--rush-border)",
                }}
              >
                {getThemeIcon()}
                {getThemeLabel()}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {showColors && <ColorPalette />}

        <div className="space-y-12">
          {/* Section: Logo */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Logo
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Brand logo in different variants
              </p>
            </div>
            <LogoShowcase />
          </section>

          {/* Section: Buttons */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Buttons
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Primary, secondary, outline, ghost, and
                destructive button variants
              </p>
            </div>
            <ButtonShowcase />
          </section>

          {/* Section: Form Inputs */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Form Inputs
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Text inputs, search, email, password, and
                textarea components
              </p>
            </div>
            <InputShowcase />
          </section>

          {/* Section: Checkboxes & Radio */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Checkboxes & Radio Buttons
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Selection controls with labels and states
              </p>
            </div>
            <CheckboxRadioShowcase />
          </section>

          {/* Section: Switches */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Switches
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Toggle switches for on/off states
              </p>
            </div>
            <SwitchShowcase />
          </section>

          {/* Section: Dropdowns & Selects */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Dropdowns & Selects
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Select menus and dropdown components
              </p>
            </div>
            <SelectDropdownShowcase />
          </section>

          {/* Section: Notifications */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Notifications & Alerts
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Info, success, warning, and error alert
                components
              </p>
            </div>
            <NotificationShowcase />
          </section>

          {/* Section: Badges */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Badges
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Status indicators and tags
              </p>
            </div>
            <BadgeShowcase />
          </section>

          {/* Section: Cards */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Cards
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Container components with headers and footers
              </p>
            </div>
            <CardShowcase />
          </section>

          {/* Section: Tables */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Tables
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Data tables with hover states and striping
              </p>
            </div>
            <TableShowcase />
          </section>

          {/* Section: Progress */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Progress Indicators
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Progress bars and loading states
              </p>
            </div>
            <ProgressShowcase />
          </section>

          {/* Section: Tabs */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Tabs
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Tabbed navigation components
              </p>
            </div>
            <TabsShowcase />
          </section>

          {/* Section: Tooltips */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Tooltips
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Hoverable tooltip components
              </p>
            </div>
            <TooltipShowcase />
          </section>

          {/* Section: Enhanced Features */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Enhanced Features
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Advanced design patterns and features
              </p>
            </div>
            <EnhancedFeaturesShowcase />
          </section>

          {/* Section: 2-Color Combinations */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                2-Color Combinations
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Professional color pairings that work
                beautifully in both themes
              </p>
            </div>
            <ColorCombinations />
          </section>

          {/* Section: Theme Documentation */}
          <section>
            <div className="mb-6">
              <h2 style={{ color: "var(--rush-text-1)" }}>
                Theme Documentation
              </h2>
              <p
                className="text-sm mt-1"
                style={{ color: "var(--rush-text-3)" }}
              >
                Detailed documentation on theme customization
              </p>
            </div>
            <ThemeDocumentation />
          </section>
        </div>

        {/* Footer */}
        <footer
          className="mt-16 pt-8 pb-4 border-t"
          style={{ borderColor: "var(--rush-border)" }}
        >
          <p
            className="text-center text-sm"
            style={{ color: "var(--rush-text-4)" }}
          >
            Rush UI Kit • Theme: {getThemeLabel()} • Enhanced
            with real-world design patterns
          </p>
        </footer>
      </main>
    </div>
  );
}