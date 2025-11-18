import React, { useState, useEffect } from "react";
import {
  Play,
  Database,
  Cloud,
  Zap,
  TrendingDown,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Server,
  Sun,
  Moon
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

import { runQuery } from "./services/api";

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [queryInput, setQueryInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);
  const [theme, setTheme] = useState("dark");

  const [metrics, setMetrics] = useState({
    costSavings: 20,
    throughput: 50,
    qualityScore: 92,
    cacheHitRate: 40
  });

  // New states for charts
  const [qualityTrend, setQualityTrend] = useState([]); // [{ run: 1, score: 92 }, ...]
  const [modelStats, setModelStats] = useState({
    "GPT-4": 0,
    "GPT-3.5": 0,
    "Claude-Haiku": 0
  });

  // Chart helper data
  const throughputData = [
    { name: "Start", value: 20 },
    { name: "Now", value: metrics.throughput }
  ];

  const pieData = [
    { name: "Cost Saved", value: metrics.costSavings },
    { name: "Remaining", value: 100 - metrics.costSavings }
  ];

  const COLORS = ["#4ade80", "#1e293b"];

  const sampleQueries = [
    "What are the best practices for microservices architecture?",
    "Explain quantum computing",
    "How to optimize database queries?",
    "What is the difference between REST and GraphQL?"
  ];

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const processQuery = async () => {
    if (!queryInput.trim()) return;

    setIsProcessing(true);
    setResults(null);

    try {
      const resp = await runQuery(queryInput);

      setResults(resp);

      // update metrics (existing behavior)
      setMetrics((prev) => ({
        costSavings: Math.min(resp.compute?.costReduction ?? prev.costSavings, 70),
        throughput: Math.min(prev.throughput + 20, 300),
        qualityScore: Math.min(prev.qualityScore + 3, 98),
        cacheHitRate: resp.cache?.cacheHit ? Math.min(prev.cacheHitRate + 10, 100) : prev.cacheHitRate
      }));

      // --- Update quality trend ---
      // Try multiple possible keys from backend; fallback to metrics.qualityScore
      const qualityValue =
        resp.compute?.executionQuality ??
        resp.qualityScore ??
        resp.compute?.qualityScore ??
        resp.compute?.quality ??
        resp.quality ??
        null;

      const resolvedQuality = qualityValue != null ? Number(qualityValue) : null;

      setQualityTrend((prev) => [
        ...prev,
        { run: prev.length + 1, score: resolvedQuality ?? Math.min(metrics.qualityScore, 98) }
      ]);

      // --- Update model usage stats ---
      const model = resp.cache?.modelSelected;
      if (model) {
        setModelStats((prev) => ({
          ...prev,
          [model]: (prev[model] ?? 0) + 1
        }));
      }
    } catch (err) {
      console.error("Frontend ERROR:", err);
      setResults({
        error: true,
        message: "Failed to process query. Check backend logs."
      });
    }

    setIsProcessing(false);
  };

  // Derived data for new charts
  const qualityTrendData = qualityTrend.length
    ? qualityTrend.map((item) => ({ name: `Run ${item.run}`, score: item.score }))
    : [{ name: "No runs", score: 0 }];

  const modelChartData = [
    { name: "GPT-4", value: modelStats["GPT-4"] },
    { name: "GPT-3.5", value: modelStats["GPT-3.5"] },
    { name: "Claude-Haiku", value: modelStats["Claude-Haiku"] }
  ];

  const modelColors = ["#8b5cf6", "#1d4ed8", "#22c55e"];

  return (
    <div
      className={`min-h-screen p-6 transition-all ${
        theme === "dark"
          ? "bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white"
          : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              SmartStack
            </h1>
            <p className="text-gray-300 text-lg">Enterprise LLM Optimization System</p>
          </div>

          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition">
            {theme === "dark" ? <Sun size={28} /> : <Moon size={28} />}
          </button>
        </div>

        {/* Metrics Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <MetricCard icon={<TrendingDown className="text-green-400" />} value={`${metrics.costSavings}%`} label="Cost Reduction" />
          <MetricCard icon={<Zap className="text-yellow-400" />} value={metrics.throughput} label="Throughput (req/s)" />
          <MetricCard icon={<CheckCircle className="text-blue-400" />} value={`${metrics.qualityScore}%`} label="Quality Score" />
          <MetricCard icon={<Database className="text-purple-400" />} value={`${metrics.cacheHitRate}%`} label="Cache Hit Rate" />
        </div>

        {/* Recharts Grid (4 charts: throughput, cost, quality trend, model distribution) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Throughput Line Chart */}
          <div className="p-4 rounded-lg bg-white/10 border border-white/20">
            <h3 className="font-bold mb-3">Throughput Growth</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={throughputData}>
                  <Line type="monotone" dataKey="value" stroke="#60a5fa" strokeWidth={3} />
                  <Tooltip />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Cost Savings Pie Chart */}
          <div className="p-4 rounded-lg bg-white/10 border border-white/20">
            <h3 className="font-bold mb-3">Cost Savings</h3>
            <div className="h-48 flex justify-center items-center">
              <ResponsiveContainer width="70%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" innerRadius={40} outerRadius={70}>
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quality Score Trend (Line Chart) */}
          <div className="p-4 rounded-lg bg-white/10 border border-white/20">
            <h3 className="font-bold mb-3">Quality Score Trend</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={qualityTrendData}>
                  <XAxis dataKey="name" stroke="#bbb" />
                  <YAxis stroke="#bbb" />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#22c55e" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Model Usage Distribution (Pie Chart) */}
          <div className="p-4 rounded-lg bg-white/10 border border-white/20">
            <h3 className="font-bold mb-3">Model Usage Distribution</h3>
            <div className="h-48 flex justify-center items-center">
              <ResponsiveContainer width="80%" height="100%">
                <PieChart>
                  <Pie data={modelChartData} dataKey="value" nameKey="name" innerRadius={35} outerRadius={70} paddingAngle={4}>
                    {modelChartData.map((_, index) => (
                      <Cell key={index} fill={modelColors[index % modelColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {["overview", "demo", "architecture"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg transition-all ${activeTab === tab ? "bg-blue-500" : "bg-white/10"}`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Content Box */}
        <div className={`p-6 rounded-lg border ${theme === "dark" ? "bg-white/10 border-white/20" : "bg-white border-gray-300"}`}>
          {activeTab === "overview" && <OverviewTab />}
          {activeTab === "demo" && (
            <DemoTab
              queryInput={queryInput}
              setQueryInput={setQueryInput}
              isProcessing={isProcessing}
              processQuery={processQuery}
              sampleQueries={sampleQueries}
              results={results}
              theme={theme}
            />
          )}
          {activeTab === "architecture" && <ArchitectureTab />}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-400 text-sm">SmartStack v1.0 — College Project</div>
      </div>
    </div>
  );
}

/* ------------------------------ COMPONENTS ------------------------------ */

function MetricCard({ icon, value, label }) {
  return (
    <div className="bg-white/10 rounded-lg p-4 border border-white/20">
      <div className="flex items-center justify-between mb-2">
        {icon}
        <span className="text-2xl font-bold">{value}</span>
      </div>
      <p className="text-sm text-gray-300">{label}</p>
    </div>
  );
}

function OverviewTab() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold flex items-center gap-2">
        <BarChart3 className="text-blue-400" /> System Overview
      </h2>
      <p className="text-gray-300">
        SmartStack integrates SmartCache, SmartRAG, and SmartCompute to optimize LLM inference cost, retrieval quality,
        and cloud execution speed.
      </p>
    </div>
  );
}

function DemoTab({ queryInput, setQueryInput, isProcessing, processQuery, sampleQueries, results, theme }) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold flex items-center gap-2">
        <Play className="text-blue-400" /> Live Demo
      </h2>

      <div>
        <label className="text-sm mb-2 block">Enter your query</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            className={`flex-1 px-4 py-3 rounded-lg border ${theme === "dark" ? "bg-white/10 border-white/20 text-white" : "bg-gray-100 border-gray-300 text-black"}`}
            placeholder="Ask anything..."
          />
          <button onClick={processQuery} disabled={isProcessing} className="bg-blue-500 px-6 py-3 rounded-lg hover:bg-blue-600 disabled:bg-gray-500 flex items-center gap-2">
            {isProcessing ? "Processing..." : <><Play size={18} /> Run</>}
          </button>
        </div>
      </div>

      {/* Suggested queries */}
      <div className="flex flex-wrap gap-2">
        {sampleQueries.map((q, i) => (
          <button key={i} onClick={() => setQueryInput(q)} className="px-3 py-1 text-xs rounded-full bg-white/10 hover:bg-white/20">
            {q}
          </button>
        ))}
      </div>

      {/* JSON Results */}
      {results && (
        <div className="p-4 rounded-lg border bg-black/30 border-white/10">
          <pre className="whitespace-pre-wrap text-green-300 text-sm">{JSON.stringify(results, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

function ArchitectureTab() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold flex items-center gap-2">
        <Server className="text-blue-400" /> System Architecture
      </h2>
      <p className="text-gray-300">
        SmartStack uses FastAPI, vLLM, ChromaDB, Redis, PostgreSQL, and multi-cloud cost optimization with intelligent routing.
      </p>
    </div>
  );
}
