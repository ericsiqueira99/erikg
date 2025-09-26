import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react"; 
import type { Theme } from "./types";
import { themes } from "./types";

// Props for Sidebar
interface SidebarProps {
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
  theme: Theme;
}

const favorites: string[] = ["Item 1", "Item 2", "Item 3"];

export default function Sidebar({ setTheme, theme }: SidebarProps) {
  const [selectedTheme, setSelectedTheme] = useState<Theme>(theme);
  const [themeOpen, setThemeOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);

  const handleThemeChange = (theme: Theme) => {
    setSelectedTheme(theme);
    setTheme(theme);
  };

  return (
    <aside
      className="w-52 p-4 flex flex-col gap-4 border-r"
      style={{ backgroundColor: "var(--bg-alt)", borderColor: "var(--border)" }}
    >
      <h1 className="text-lg font-bold mb-6 text-[var(--text)]">Menu</h1>

      {/* Favorites Section */}
      <div>
        <button
          onClick={() => setFavoritesOpen(!favoritesOpen)}
          className="w-full flex justify-between items-center px-4 py-2 rounded-xl transition cursor-pointer" 
          style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
        >
          Favorites
          {favoritesOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {favoritesOpen && (
          <ul className="mt-2 ml-2 flex flex-col gap-1">
            {favorites.map((item) => (
              <li
                key={item}
                className="text-sm px-2 py-1 rounded transition"
                style={{ color: "var(--text)" }}
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Theme Section */}
      <div>
        <button
          onClick={() => setThemeOpen(!themeOpen)}
          className="w-full flex justify-between items-center px-4 py-2 rounded-xl transition cursor-pointer"
          style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
        >
          Theme
          {themeOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {themeOpen && (
          <div className="mt-2 ml-2 flex gap-2 flex-wrap">
            {themes.map((themeOption) => (
                <button
                key={themeOption.value}
                onClick={() => handleThemeChange(themeOption.value)}
                className={`w-6 h-6 rounded-full border-2 border-white transition-transform hover:scale-110 ${
                    selectedTheme === themeOption.value ? "ring-2 ring-white" : ""
                } ${themeOption.colorClass}`} // <-- use Tailwind class directly
                />
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
