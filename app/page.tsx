"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function FeedbackDeliveryPage() {
  const [form, setForm] = useState({
    feedbackType: "",
    relationship: "",
    situation: "",
    behavior: "",
    impact: "",
    recipientPersonality: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: `**Feedback Type:** ${form.feedbackType || "Not specified"}
**Your Relationship to Recipient:** ${form.relationship || "Not specified"}
**Situation Context:** ${form.situation || "Not specified"}
**Behavior to Address:** ${form.behavior || "Not specified"}
**Impact of the Behavior:** ${form.impact || "Not specified"}
**Recipient Personality:** ${form.recipientPersonality || "Not specified"}`,
          options: {},
        }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setOutput(data.output || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white" style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)" }}>
      <header className="border-b px-6 py-5" style={{ borderColor: "hsl(270, 70%, 60%, 0.3)", backgroundColor: "rgba(0,0,0,0.3)" }}>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold" style={{ color: "hsl(270, 70%, 60%)" }}>📝 Feedback Delivery Framework</h1>
          <p className="text-gray-400 text-sm mt-1">Deliver clear, actionable feedback using the SBI model</p>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5 p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(270, 70%, 60%)" }}>Feedback Type *</label>
                <select name="feedbackType" value={form.feedbackType} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500/60">
                  <option value="">Select type</option>
                  <option value="performance">Performance Feedback</option>
                  <option value="behavioral">Behavioral Feedback</option>
                  <option value="constructive">Constructive / Corrective</option>
                  <option value="team-dynamics">Team Dynamics</option>
                  <option value="positive">Positive / Appreciation</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(270, 70%, 60%)" }}>Your Relationship *</label>
                <select name="relationship" value={form.relationship} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500/60">
                  <option value="">Select</option>
                  <option value="manager">Manager / Leader</option>
                  <option value="peer">Peer / Coworker</option>
                  <option value="direct-report">Direct Report</option>
                  <option value="friend">Friend</option>
                  <option value="partner">Romantic Partner</option>
                  <option value="family">Family Member</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(270, 70%, 60%)" }}>Situation (When &amp; Where) *</label>
                <textarea name="situation" value={form.situation} onChange={handleChange} required rows={2} placeholder="When and where did this happen?" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(270, 70%, 60%)" }}>Behavior (Observable Actions) *</label>
                <textarea name="behavior" value={form.behavior} onChange={handleChange} required rows={2} placeholder="What specifically did they do? Be objective and behavioral, not personality-based..." className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(270, 70%, 60%)" }}>Impact (Concrete Effect) *</label>
                <textarea name="impact" value={form.impact} onChange={handleChange} required rows={2} placeholder="What was the concrete impact? On the team, project, you, outcomes?" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500/60 resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(270, 70%, 60%)" }}>Recipient Personality</label>
                <input type="text" name="recipientPersonality" value={form.recipientPersonality} onChange={handleChange} placeholder="e.g., Sensitive, data-driven, defensive about criticism" className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500/60" />
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all disabled:opacity-50 text-sm" style={{ backgroundColor: loading ? "hsl(270, 70%, 50%)" : "hsl(270, 70%, 60%)" }}>
                {loading ? "Generating Feedback..." : "Generate SBI Feedback"}
              </button>
            </form>
          </div>
          <div>
            {error && <div className="mb-6 p-4 bg-red-900/20 border border-red-500/40 rounded-xl text-red-300 text-sm">{error}</div>}
            {output ? (
              <div className="p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
                <h2 className="text-lg font-semibold mb-4" style={{ color: "hsl(270, 70%, 60%)" }}>Your SBI Feedback Statement</h2>
                <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center rounded-2xl border border-dashed border-white/10 p-12" style={{ backgroundColor: "rgba(15,15,15,0.4)" }}>
                <div className="text-center text-gray-500"><div className="text-4xl mb-4">📝</div><p className="text-sm">Your feedback will appear here</p></div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
