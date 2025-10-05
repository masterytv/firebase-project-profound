"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MessageSquare } from "lucide-react"
import Link from "next/link"

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [searchType, setSearchType] = useState<"keyword" | "concept">("keyword")
  const [sortBy, setSortBy] = useState("date")
  const [direction, setDirection] = useState("descending")
  const [similarity, setSimilarity] = useState(0.5)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = () => {
    setHasSearched(true)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h1 className="text-4xl font-extrabold text-foreground mb-2">Search Engine for the Soul</h1>
        <p className="text-muted-foreground mb-6">Find specific moments in more than 5000 NDE YouTube videos.</p>
        <Link
          href="/chat"
          className="hover:underline text-sm flex items-center gap-1 mb-8"
          style={{ color: "#2563eb" }}
        >
          <MessageSquare className="w-4 h-4" />
          Chat Instead
        </Link>

        {/* Search Term */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Search Term</label>
          <Input
            type="text"
            placeholder="e.g., 'life review' (keyword), 'visited dead relatives and loved ones' (concept)'"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>

        {/* Search Type and Options */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Search Type */}
            <div className="flex-1">
              <label className="block text-sm font-medium mb-2">
                Search Type
                <span
                  className="ml-1 text-muted-foreground cursor-help"
                  title="Keyword Match: Exact word matching. Concept Match: Semantic similarity."
                >
                  ⓘ
                </span>
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="searchType"
                    value="keyword"
                    checked={searchType === "keyword"}
                    onChange={() => setSearchType("keyword")}
                    className="w-4 h-4"
                  />
                  <span>Keyword Match</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="searchType"
                    value="concept"
                    checked={searchType === "concept"}
                    onChange={() => setSearchType("concept")}
                    className="w-4 h-4"
                  />
                  <span>Concept Match</span>
                </label>
              </div>
            </div>

            {/* Similarity Slider (only for Concept Match) */}
            {searchType === "concept" && (
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium flex items-center gap-1">
                    Similarity
                    <span className="text-muted-foreground cursor-help" title="Adjust semantic similarity threshold">
                      ⓘ
                    </span>
                  </label>
                  <span className="text-sm font-medium" style={{ color: "#2563eb" }}>
                    {similarity.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={similarity}
                  onChange={(e) => setSimilarity(Number.parseFloat(e.target.value))}
                  className="w-full h-1 rounded-lg appearance-none cursor-pointer
                    [&::-webkit-slider-thumb]:appearance-none 
                    [&::-webkit-slider-thumb]:w-5 
                    [&::-webkit-slider-thumb]:h-5 
                    [&::-webkit-slider-thumb]:rounded-full 
                    [&::-webkit-slider-thumb]:bg-white 
                    [&::-webkit-slider-thumb]:cursor-pointer
                    [&::-webkit-slider-thumb]:shadow-md
                    [&::-moz-range-thumb]:w-5 
                    [&::-moz-range-thumb]:h-5 
                    [&::-moz-range-thumb]:rounded-full 
                    [&::-moz-range-thumb]:bg-white 
                    [&::-moz-range-thumb]:border-2
                    [&::-moz-range-thumb]:cursor-pointer
                    [&::-moz-range-thumb]:shadow-md"
                  style={{
                    background: `linear-gradient(to right, #2563eb 0%, #2563eb ${similarity * 100}%, #e5e7eb ${similarity * 100}%, #e5e7eb 100%)`,
                    borderColor: "#2563eb",
                  }}
                />
              </div>
            )}
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Sort By */}
            <div className="flex-1">
              <label className="block text-sm font-medium mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-white"
              >
                <option value="date">Date</option>
                <option value="similarity">Similarity</option>
                <option value="relevance">Relevance</option>
              </select>
            </div>

            {/* Direction */}
            <div className="flex-1">
              <label className="block text-sm font-medium mb-2">Direction</label>
              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-white"
              >
                <option value="descending">Descending</option>
                <option value="ascending">Ascending</option>
              </select>
            </div>
          </div>
        </div>

        {/* Search Button */}
        <div className="flex justify-end mt-6">
          <Button onClick={handleSearch} className="text-white px-8" style={{ backgroundColor: "#2563eb" }}>
            <Search className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>
      </div>

      {/* Search Results */}
      {hasSearched && (
        <div className="space-y-6">
          {/* Sample Result */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="flex flex-col md:flex-row">
              {/* Thumbnail Section */}
              <div className="md:w-80 flex-shrink-0 bg-gray-200 p-4">
                <div className="aspect-video bg-gray-300 rounded mb-3 flex items-center justify-center">
                  <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center">
                    <div className="w-0 h-0 border-l-8 border-l-white border-t-6 border-t-transparent border-b-6 border-b-transparent ml-1"></div>
                  </div>
                </div>
                <div className="text-sm">
                  <div className="font-medium">Pegi Robinson - NDE TV</div>
                  <div className="text-muted-foreground">2,370 views</div>
                  <div className="text-muted-foreground">11/10/2021</div>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-1 p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 hover:text-primary cursor-pointer">
                  NDE TV Presents Peter Anthony, an Agnostic with a successful career in film and TV has a NDE.
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-block bg-blue-100 text-primary text-xs font-medium px-2 py-1 rounded">
                    17:21
                  </span>
                  <span className="text-sm text-muted-foreground">About the life review? (0.77)</span>
                </div>
                <p className="text-foreground leading-relaxed">
                  Peter Anthony shares his profound near-death experience and how it transformed his perspective on
                  life, consciousness, and the afterlife. In this segment, he discusses the life review process and the
                  overwhelming sense of love and understanding he experienced.
                </p>
              </div>
            </div>
          </div>

          {/* Additional placeholder results */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-80 flex-shrink-0 bg-gray-200 p-4">
                <div className="aspect-video bg-gray-300 rounded mb-3 flex items-center justify-center">
                  <div className="w-16 h-16 bg-gray-400 rounded-full flex items-center justify-center">
                    <div className="w-0 h-0 border-l-8 border-l-white border-t-6 border-t-transparent border-b-6 border-b-transparent ml-1"></div>
                  </div>
                </div>
                <div className="text-sm">
                  <div className="font-medium">NDE Stories</div>
                  <div className="text-muted-foreground">5,120 views</div>
                  <div className="text-muted-foreground">08/15/2021</div>
                </div>
              </div>
              <div className="flex-1 p-6">
                <h3 className="text-xl font-bold text-foreground mb-2 hover:text-primary cursor-pointer">
                  Life Review: Understanding the Profound Experience
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-block bg-blue-100 text-primary text-xs font-medium px-2 py-1 rounded">
                    12:45
                  </span>
                  <span className="text-sm text-muted-foreground">Life review experience (0.82)</span>
                </div>
                <p className="text-foreground leading-relaxed">
                  A detailed exploration of the life review phenomenon commonly reported in near-death experiences,
                  where individuals relive their entire life from multiple perspectives.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
