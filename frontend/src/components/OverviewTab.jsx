import React from "react";

export default function OverviewTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">System Overview</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          SmartStack is an integrated intelligent platform addressing three critical challenges in enterprise AI deployments: excessive LLM inference costs, inefficient knowledge retrieval, and suboptimal infrastructure utilization.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-blue-500/20 rounded-lg p-4 border border-blue-500/30">
          <h3 className="font-bold mb-2">SmartCache</h3>
          <p className="text-sm text-gray-300">LLM optimization engine with semantic batching, intelligent routing, and KV cache management.</p>
        </div>

        <div className="bg-purple-500/20 rounded-lg p-4 border border-purple-500/30">
          <h3 className="font-bold mb-2">SmartRAG</h3>
          <p className="text-sm text-gray-300">Knowledge intelligence with hybrid retrieval, document processing, and context optimization.</p>
        </div>

        <div className="bg-green-500/20 rounded-lg p-4 border border-green-500/30">
          <h3 className="font-bold mb-2">SmartCompute</h3>
          <p className="text-sm text-gray-300">Infrastructure intelligence with predictive analytics and multi-cloud cost arbitrage.</p>
        </div>
      </div>

      <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
        <h3 className="font-bold mb-2">Key Achievements</h3>
        <ul className="space-y-2 text-sm text-gray-300">
          <li>• 60-70% cost reduction in LLM inference</li>
          <li>• 3x throughput improvement</li>
          <li>• 98% quality retention</li>
          <li>• 40% reduction in cloud infrastructure costs</li>
          <li>• 95%+ RAG retrieval precision</li>
        </ul>
      </div>
    </div>
  );
}
