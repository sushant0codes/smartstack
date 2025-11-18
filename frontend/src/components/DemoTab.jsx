import React, { useState } from "react";

export default function DemoTab({ apiBase }) {
  const [queryInput, setQueryInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);

  const processQuery = async () => {
    if (!queryInput.trim()) return;
    setIsProcessing(true);
    setResults(null);

    try {
      const payload = { query: queryInput, requires_context: true };
      const res = await fetch(`${apiBase}/process_query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Status ${res.status}: ${text}`);
      }
      const data = await res.json();
      setResults(data);
    } catch (err) {
      setResults({ error: err.message });
    } finally {
      setIsProcessing(false);
    }
  };

  const sampleQueries = [
    "What are the best practices for microservices architecture?",
    "Explain quantum computing",
    "How to optimize database queries?",
    "What is the difference between REST and GraphQL?"
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Live Demo</h2>
        <p className="text-gray-300 mb-4">Test SmartStack's integrated processing pipeline. Enter a query to see optimization in action.</p>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Enter Your Query</label>
        <div className="flex gap-2">
          <input
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && processQuery()}
            placeholder="Ask anything..."
            className="flex-1 bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400"
          />
          <button onClick={processQuery} disabled={isProcessing}
                  className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 px-6 py-3 rounded-lg font-medium transition-colors">
            {isProcessing ? "Processing..." : "Run"}
          </button>
        </div>
      </div>

      <div>
        <p className="text-sm text-gray-400 mb-2">Try these sample queries:</p>
        <div className="flex flex-wrap gap-2">
          {sampleQueries.map((q, idx) => (
            <button key={idx} onClick={() => setQueryInput(q)}
              className="text-xs bg-white/5 hover:bg-white/10 px-3 py-1 rounded-full border border-white/20">
              {q}
            </button>
          ))}
        </div>
      </div>

      {results && (
        <div className="space-y-4 mt-4">
          {results.error ? (
            <div className="bg-red-600/10 p-4 rounded border border-red-600/20 text-sm">
              Error: {results.error}
            </div>
          ) : (
            <>
              <div className="bg-white/5 rounded-lg p-4 border border-white/20">
                <h3 className="font-bold mb-2">Final Response</h3>
                <p className="text-gray-300 text-sm">{results.finalResponse}</p>
                <p className="text-xs text-gray-500 mt-2">Processed at {results.timestamp}</p>
              </div>
              <pre className="text-sm text-gray-200 whitespace-pre-wrap">{JSON.stringify(results, null, 2)}</pre>
            </>
          )}
        </div>
      )}
    </div>
  );
}
