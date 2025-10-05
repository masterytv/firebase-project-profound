export default function BlogPage() {
  const posts = [
    {
      title: "Introducing Project Profound",
      date: "October 1, 2025",
      excerpt:
        "Learn about our mission to make near-death experience research accessible to everyone through AI-powered tools.",
    },
    {
      title: "Understanding Semantic Search for NDEs",
      date: "September 15, 2025",
      excerpt: "How our concept-based search engine works differently from traditional keyword search.",
    },
    {
      title: "Common Themes in Near-Death Experiences",
      date: "September 1, 2025",
      excerpt: "An analysis of the most frequently reported elements across thousands of NDE accounts.",
    },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold text-foreground mb-4">Blog</h1>
        <p className="text-xl text-muted-foreground">Insights, updates, and research from the Project Profound team</p>
      </div>

      <div className="space-y-6">
        {posts.map((post, index) => (
          <article
            key={index}
            className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow cursor-pointer"
          >
            <h2 className="text-2xl font-bold text-foreground mb-2 hover:text-primary">{post.title}</h2>
            <p className="text-sm text-muted-foreground mb-4">{post.date}</p>
            <p className="text-muted-foreground leading-relaxed">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
