// export type Theme = "purple" | "blue" | "pink" | "green";

// export const themeColors: Record<Theme, string> = {
//     purple: "from-purple-800 via-purple-900 to-purple-950",
//     blue: "from-blue-800 via-blue-900 to-blue-950",
//     pink: "from-pink-500 via-pink-600 to-pink-700",
//     green: "from-green-500 via-green-600 to-green-700",
//   };


export const themes: { name: string; value: Theme; colorClass: string }[] = [
  { name: "Purple", value: "purple", colorClass: "bg-purple-600" },
  { name: "Blue", value: "blue", colorClass: "bg-blue-600" },
  { name: "Pink", value: "pink", colorClass: "bg-pink-500" },
];

export type Theme = "purple" | "blue" | "pink";

export const themeColors: Record<Theme, Record<string, string>> = {
  purple: {
    "--bg": "#4C1D95", // main bg
    "--bg-alt": "#5B21B6", // hover bg
    "--border": "#7E22CE",
    "--text": "#FFFFFF",
  },
  blue: {
    "--bg": "#2451ceff",
    "--bg-alt": "#2563EB",
    "--border": "#3B82F6",
    "--text": "#FFFFFF",
  },
  pink: {
    "--bg": "#BE185D",
    "--bg-alt": "#DB2777",
    "--border": "#EC4899",
    "--text": "#FFFFFF",
  },
};

export type ContentItem = {
  id: string;
  title: string;
  content: string;
  links: string[];
};