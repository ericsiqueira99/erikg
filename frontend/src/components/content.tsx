import ForceGraph2D, { ForceGraphMethods } from "react-force-graph-2d";
import { useState, useRef, useEffect } from "react";
import { mockData, ContentItem } from "./mock";
import { themeColors } from "./types";
import { Theme } from "./types";
import { XIcon } from "lucide-react";

type NodeType = {
  id: string;
  name: string;
  val: number;
};

type LinkType = {
  source: string;
  target: string;
};

type ContentProps = {
  currentTheme: Theme;
};

export default function Content({ currentTheme }: ContentProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const fgRef = useRef<ForceGraphMethods>();

  // Theme colors
  const colors = {
    nodeBg: themeColors[currentTheme]["--bg"],
    nodeBorder: themeColors[currentTheme]["--border"],
    nodeText: themeColors[currentTheme]["--text"],
  };

  // Filter nodes based on query (only applied when Enter is pressed)
  const filteredData: ContentItem[] =
    query.trim() === ""
      ? mockData // show all if query is empty
      : mockData.filter((item) =>
          item.title.toLowerCase().includes(query.toLowerCase())
        );

  // Build graph data
  const graphData: { nodes: NodeType[]; links: LinkType[] } = {
    nodes: filteredData.map((item) => ({
      id: item.id,
      name: item.title,
      val: Math.max(1, item.links.length),
    })),
    links: [], // Add links if needed
  };

  // Apply forces once at mount
  useEffect(() => {
    if (!fgRef.current) return;
    fgRef.current.d3Force("charge")?.strength(-20);
    fgRef.current.d3Force("link")?.distance(10);
  }, []);

  return (
    <div
      className="w-full h-full relative"
      style={{ backgroundColor: themeColors[currentTheme]["--bg-alt"] }}
    >
      {/* Search Input */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-96 z-10">
        <input
          type="text"
          placeholder="Search..."
          ref={inputRef}
          onKeyDown={(e) => {
            if (e.key === "Enter" && inputRef.current) {
            setQuery(inputRef.current.value); // update query only on Enter
            }
            }}
          className="w-full px-4 py-3 rounded-2xl bg-[var(--bg)]/70 border border-[var(--border)] text-[var(--text)] placeholder-[var(--text)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--border)] transition"
          style={{
            backgroundColor: themeColors[currentTheme]["--bg"] + "B3",
            borderColor: themeColors[currentTheme]["--border"],
            color: themeColors[currentTheme]["--text"],
            caretColor: themeColors[currentTheme]["--text"],
          }}
        />
        {inputRef.current?.value && (
            <span
                onClick={() => {
                if (inputRef.current) inputRef.current.value = "";
                setQuery(""); // reset graph
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--text)] font-bold select-none"
            >
                <XIcon color={colors.nodeText} />
            </span>
            )}
      </div>
    
    {filteredData.length === 0 ? (
        <div className="absolute inset-0 flex items-center justify-center text-[var(--text)]">
            <h3>No pages found</h3>
        </div>
        ) : (
        <ForceGraph2D
            ref={fgRef}
            graphData={graphData as any}
            enableNodeDrag={true}
            backgroundColor="transparent"
            nodeRelSize={6}
            nodeLabel={""} // Remove tooltip
            onNodeHover={(node) => {
            document.body.style.cursor = node ? "pointer" : "default";
            }}
            onNodeClick={(node) => {
            if (!node) return;
            console.log("Clicked node id:", node.id);
            }}
            nodeCanvasObject={(node: any, ctx, globalScale) => {
            const size = 8 + node.val * 6;
            ctx.beginPath();
            ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
            ctx.fillStyle = colors.nodeBg;
            ctx.fill();
            ctx.strokeStyle = colors.nodeBorder;
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.fillStyle = colors.nodeText;
            ctx.font = `${12 / globalScale}px Sans-Serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(node.name, node.x, node.y);
            }}
        />
        )}
      
    </div>
  );
}
