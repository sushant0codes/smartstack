import React from "react";

const PipelineStep = ({ number, title, description, color }) => (
  <div className="flex items-start gap-3">
    <div className={`${color} w-8 h-8 text-white rounded-full flex items-center justify-center font-bold`}>{number}</div>
    <div className="flex-1">
      <p className="font-medium">{title}</p>
      <p className="text-gray-400 text-xs">{description}</p>
    </div>
  </div>
);

export default function ArchitectureTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">System Architecture</h2>
      </div>

      <div className="bg-white/5 rounded-lg p-4 border border-white/20">
        <h3 className="font-bold mb-3">Technology Stack</h3>
        <div className="grid md:grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-blue-400 font-medium mb-1">Core Framework</p>
            <ul className="text-gray-300 space-y-1 ml-4">
              <li>• vLLM - LLM Serving</li>
              <li>• LangChain - RAG Framework</li>
              <li>• FastAPI - Backend</li>
            </ul>
          </div>

          <div>
            <p className="text-purple-400 font-medium mb-1">Databases</p>
            <ul className="text-gray-300 space-y-1 ml-4">
              <li>• PostgreSQL</li>
              <li>• ChromaDB</li>
              <li>• Redis</li>
            </ul>
          </div>

          <div>
            <p className="text-green-400 font-medium mb-1">Infrastructure</p>
            <ul className="text-gray-300 space-y-1 ml-4">
              <li>• Docker / Kubernetes</li>
              <li>• Terraform</li>
              <li>• Prometheus / Grafana</li>
            </ul>
          </div>

          <div>
            <p className="text-orange-400 font-medium mb-1">Cloud Providers</p>
            <ul className="text-gray-300 space-y-1 ml-4">
              <li>• AWS - Primary</li>
              <li>• GCP - Secondary</li>
              <li>• Azure - Backup</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-white/5 rounded-lg p-4 border border-white/20">
        <h3 className="font-bold mb-3">Processing Pipeline</h3>
        <div className="space-y-3 text-sm">
          <PipelineStep number="1" title="Query Analysis" description="SmartCache analyzes complexity, batching and model selection" color="bg-blue-500" />
          <PipelineStep number="2" title="Context Retrieval" description="SmartRAG retrieves and ranks relevant documents" color="bg-purple-500" />
          <PipelineStep number="3" title="Optimized Execution" description="SmartCompute selects optimal infrastructure & executes" color="bg-green-500" />
        </div>
      </div>
    </div>
  );
}
