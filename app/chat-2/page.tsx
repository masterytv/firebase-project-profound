"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Send, Bot } from "lucide-react"

export default function ResearchChatPage() {
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([])
  const [input, setInput] = useState("")

  const exampleQuestions = [
    "What are common themes in NDEs?",
    "How do cultural backgrounds affect NDE reports?",
    "What percentage of people report seeing deceased relatives?",
    "Are there any negative NDEs in the database?",
  ]

  const handleSend = () => {
    if (!input.trim()) return

    setMessages([...messages, { role: "user", content: input }])
    setInput("")

    // Simulate response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "According to research analysis of the NDE accounts in our database, the data suggests...",
        },
      ])
    }, 1000)
  }

  const handleExampleClick = (question: string) => {
    setInput(question)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-lg shadow-md p-8 min-h-[600px] flex flex-col">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Bot className="w-8 h-8" />
            <h1 className="text-3xl font-extrabold text-foreground">NDE Research Chatbot</h1>
          </div>
          <p className="text-muted-foreground">Research-Focused Analysis of Near-Death Experience Data</p>
          <span className="inline-block mt-2 text-xs bg-blue-100 text-primary px-3 py-1 rounded-full">
            experimental
          </span>
        </div>

        {/* Welcome Message or Chat */}
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center space-y-6">
            <p className="text-center text-muted-foreground">
              Welcome! Ask me research questions about Near-Death Experiences.
            </p>
            <div className="text-center">
              <p className="text-sm font-medium mb-3">Or try one of these examples:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {exampleQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleExampleClick(question)}
                    className="text-sm"
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto space-y-4 mb-6">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-3 ${
                    message.role === "user" ? "text-white" : "bg-gray-100 text-foreground"
                  }`}
                  style={message.role === "user" ? { backgroundColor: "#2563eb" } : {}}
                >
                  {message.content}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Input Area */}
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Ask a research question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            className="flex-1"
          />
          <Button onClick={handleSend} className="text-white" style={{ backgroundColor: "#2563eb" }}>
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
