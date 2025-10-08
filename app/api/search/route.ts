
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  // This is a mock search endpoint.
  // In a real application, you would replace this with a call to a search service.
  // To prevent this mock endpoint from being exposed in production,
  // we check the environment variable NODE_ENV.
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "Not found" },
      { status: 404 }
    );
  }
  try {
    const body = await req.json();
    const {
      searchTerm,
      similarityThreshold,
      sortColumn,
      sortDirection,
      searchType,
      limit,
      offset,
    } = body;

    // TODO: Implement actual search logic here (e.g., with a database or a search engine like Algolia).
    // For now, we'll just return some mock data.

    const mockResults = [
        { id: 1, title: "Search Result 1", description: "This is the first search result." },
        { id: 2, title: "Search Result 2", description: "This is the second search result." },
        { id: 3, title: "Search Result 3", description: "This is the third search result." },
        { id: 4, title: "Search Result 4", description: "This is the fourth search result." },
        { id: 5, title: "Search Result 5", description: "This is the fifth search result." },
        { id: 6, title: "Search Result 6", description: "This is the sixth search result." },
        { id: 7, title: "Search Result 7", description: "This is the seventh search result." },
        { id: 8, title: "Search Result 8", description: "This is the eighth search result." },
        { id: 9, title: "Search Result 9", description: "This is the ninth search result." },
        { id: 10, title: "Search Result 10", description: "This is the tenth search result." },
        { id: 11, title: "Search Result 11", description: "This is the eleventh search result." },
        { id: 12, title: "Search Result 12", description: "This is the twelfth search result." },
    ];

    const paginatedResults = mockResults.slice(offset, offset + limit);

    return NextResponse.json(paginatedResults);
  } catch (error) {
    console.error("Error in search webhook:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
