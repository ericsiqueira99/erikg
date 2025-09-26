import { useState } from "react";
import Sidebar from "./components/sidebar";
import type { Theme } from "./components/types";
import { themeColors } from "./components/types";
import Content from "./components/content";

export default function App() {

    const [theme, setTheme] = useState<Theme>("purple");
    return (
        <div
        className="flex h-screen bg-gradient-to-br text-white transition-colors duration-500"
        style={{
            ...themeColors[theme],
            backgroundColor: themeColors[theme]["--bg"], // applies main bg
        }}
        >
            {/* Sidebar */}
            <Sidebar setTheme={setTheme} theme={theme}/>

            {/* Main Content */}
            <Content currentTheme={theme}/>
        </div>
    );
}
