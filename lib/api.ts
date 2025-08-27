import type { Superhero } from "@/types/superhero"

const API_BASE_URL = "https://akabab.github.io/superhero-api/api"

export async function fetchAllSuperheroes(): Promise<Superhero[]> {
  try {
    console.log("Fetching superheroes from:", API_BASE_URL)
    const response = await fetch(`${API_BASE_URL}/all.json`)
    
    if (!response.ok) {
      throw new Error(`Failed to fetch superheroes: ${response.status} ${response.statusText}`)
    }
    
    const data = await response.json()
    console.log(`Successfully fetched ${data.length} superheroes`)
    
    // Validate data structure
    if (!Array.isArray(data)) {
      throw new Error("Invalid data format: expected array")
    }
    
    if (data.length === 0) {
      throw new Error("No superhero data received")
    }
    
    // Check if data has expected structure
    const firstHero = data[0]
    if (!firstHero.id || !firstHero.name) {
      throw new Error("Invalid superhero data structure")
    }
    
    return data
  } catch (error) {
    console.error("Error fetching superheroes:", error)
    throw error
  }
}

export function filterSuperheroes(
  heroes: Superhero[],
  filters: { search: string; publisher: string; alignment: string },
): Superhero[] {
  if (!heroes || heroes.length === 0) {
    console.warn("No heroes to filter")
    return []
  }
  
  const filtered = heroes.filter((hero) => {
    const matchesSearch = hero.name.toLowerCase().includes(filters.search.toLowerCase())
    const matchesPublisher = !filters.publisher || hero.biography.publisher === filters.publisher
    const matchesAlignment = !filters.alignment || hero.biography.alignment === filters.alignment

    return matchesSearch && matchesPublisher && matchesAlignment
  })
  
  console.log(`Filtered ${heroes.length} heroes to ${filtered.length} results`)
  return filtered
}

export function getRandomSuperhero(heroes: Superhero[]): Superhero | null {
  if (!heroes || heroes.length === 0) {
    console.warn("No heroes available for random selection")
    return null
  }
  
  // Get a random index
  const randomIndex = Math.floor(Math.random() * heroes.length)
  const randomHero = heroes[randomIndex]
  
  // Log for debugging
  console.log(`Random hero selected: ${randomHero.name} (ID: ${randomHero.id}) from ${heroes.length} total heroes`)
  
  return randomHero
}

export function getUniquePublishers(heroes: Superhero[]): string[] {
  if (!heroes || heroes.length === 0) {
    console.warn("No heroes available for publisher extraction")
    return []
  }
  
  const publishers = heroes
    .map((hero) => hero.biography.publisher)
    .filter((publisher): publisher is string => publisher !== null && publisher !== undefined)
  
  const uniquePublishers = Array.from(new Set(publishers)).sort()
  console.log(`Found ${uniquePublishers.length} unique publishers:`, uniquePublishers.slice(0, 5))
  
  return uniquePublishers
}
