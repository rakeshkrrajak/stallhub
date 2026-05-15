export async function searchPlaces(query: string): Promise<string[]> {
  if (!query || query.length < 3) return [];

  try {
    const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(
      query + " Bangalore"
    )}&lat=12.9716&lon=77.5946&limit=6&lang=en`;

    const res = await fetch(url);
    if (!res.ok) return [];

    const data = await res.json();

    const results: string[] = [];
    for (const feature of data.features || []) {
      const props = feature.properties;
      const name = props?.name;
      if (name && !results.includes(name)) {
        const locality = props?.locality || props?.city || "";
        const display = locality && locality !== name ? `${name}, ${locality}` : name;
        if (!results.includes(display)) {
          results.push(display);
        }
      }
    }

    return results.slice(0, 6);
  } catch {
    return [];
  }
}
