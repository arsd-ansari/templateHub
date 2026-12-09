import { TOOL_CATEGORIES, TOOLS, type CatalogTool, type ToolCategorySlug, type ToolStatus } from "@/constants/tools";

export function liveTools() {
  return TOOLS.filter((tool) => tool.status === "live");
}

export function nextTools() {
  return TOOLS.filter((tool) => tool.status === "next");
}

export function getTool(slug: string) {
  return TOOLS.find((tool) => tool.slug === slug);
}

export function categoryName(slug: ToolCategorySlug) {
  return TOOL_CATEGORIES.find((item) => item.slug === slug)?.name || slug;
}

export function filterTools({
  query = "",
  category = "",
  status
}: {
  query?: string;
  category?: string;
  status?: ToolStatus;
}): CatalogTool[] {
  const needle = query.trim().toLowerCase();
  return TOOLS.filter((tool) => {
    if (status && tool.status !== status) return false;
    if (category && tool.category !== category) return false;
    if (!needle) return true;
    const haystack = `${tool.title} ${tool.description} ${tool.slug} ${categoryName(tool.category)}`.toLowerCase();
    return haystack.includes(needle);
  });
}

export function searchLiveTools(query: string) {
  return filterTools({ query, status: "live" });
}

export function toolsForTemplate(templateSlug: string) {
  return liveTools().filter((tool) => tool.relatedTemplates.includes(templateSlug));
}
