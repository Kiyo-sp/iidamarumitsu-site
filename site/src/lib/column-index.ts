import { getCollection } from "astro:content";
import { isPublic } from "./site";

export async function columnIndex() {
  const entries = (await getCollection("column", (entry) => isPublic(entry.data.status)))
    .sort((a, b) => (b.data.updatedAt ?? b.data.publishedAt).getTime() - (a.data.updatedAt ?? a.data.publishedAt).getTime() || b.data.publishedAt.getTime() - a.data.publishedAt.getTime() || a.id.localeCompare(b.id));
  const searchText = ({ data }: typeof entries[number]) => {
    const excluded = new Set(data.excludedPartNumbers?.map(({ number }) => number));
    const partNumbers = data.facts?.partNumbers.filter(({ number }) => !excluded.has(number)) ?? [];
    return [
      data.title, data.searchAliases, data.description, data.vehicle?.maker, data.vehicle?.name,
      data.vehicle?.model, data.part?.name, ...partNumbers.map(({ number }) => number),
    ].filter(Boolean).join(" ");
  };
  return entries.map(entry => ({ id: entry.id, title: entry.data.title, text: searchText(entry) }));
}
