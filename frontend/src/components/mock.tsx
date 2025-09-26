export type ContentItem = {
  id: string;
  title: string;
  content: string;
  links: string[];
};

// Helper to generate random links
const randomLinks = (): string[] => {
  const count = Math.floor(Math.random() * 5) + 1; // 1 to 5 links
  return Array.from({ length: count }, (_, i) => `https://example.com/${Math.floor(Math.random() * 100)}`);
};

export const mockData: ContentItem[] = Array.from({ length: 20 }, (_, i) => ({
  id: `${i + 1}`,
  title: `Node ${i + 1}`,
  content: `This is the content of Node ${i + 1}.`,
  links: randomLinks(),
}));
