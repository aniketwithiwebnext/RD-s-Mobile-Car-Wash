import React, { useState, useEffect } from "react";
import { Table, Check, RefreshCw, Trash2, Shield, TrendingUp, Calendar, Inbox, Star } from "lucide-react";
import { LeadSubmission } from "../types";

export const LeadDashboard: React.FC = () => {
  const [leads, setLeads] = useState<LeadSubmission[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<string>("All");

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/submissions");
      if (res.ok) {
        const data = await res.json();
        setLeads(data);
      }
    } catch (e) {
      console.error("Failed to load backend leads:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
    const interval = setInterval(() => fetchLeads(), 10000); // Poll every 10s for new leads
    return () => clearInterval(interval);
  }, []);

  const updateStatus = (id: number, newStatus: string) => {
    setLeads(prev => prev.map(lead => {
      if (lead.id === id) {
        return { ...lead, status: newStatus };
      }
      return lead;
    }));
  };

  // Pre-calculate statistics
  const totalRevenue = leads.reduce((acc, lead) => {
    const p = lead.serviceInfo.includes("Signature") ? 180 : 
              lead.serviceInfo.includes("Interior") ? 85 : 
              lead.serviceInfo.includes("Wax") ? 120 : 45;
    return acc + p;
  }, 0);

  const filteredLeads = leads.filter(l => {
    if (filter === "All") return true;
    return l.status === filter;
  });

  return (
    <div className="glass-panel rounded-2xl border border-white/10 p-6 text-white w-full max-w-5xl mx-auto my-8">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-brand-blue-400" />
            <h3 className="font-display font-bold text-xl tracking-wide">
              RD’s Back-Office Operator Portal
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono uppercase tracking-wide">
              Active Server
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Real-time tracking of vehicle detailing quote submissions & inbound leads across corporate Houston.
          </p>
        </div>

        <button
          onClick={fetchLeads}
          disabled={loading}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-gray-300 transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh Leads
        </button>
      </div>

      {/* Basic Metrics Panels */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-gray-400 uppercase font-mono">Total Leads Sourced</p>
            <h4 className="text-2xl font-bold font-display text-white mt-1">{leads.length}</h4>
          </div>
          <div className="p-3 rounded-lg bg-brand-blue-500/10 text-brand-blue-400">
            <Inbox className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-gray-400 uppercase font-mono">Estimated Pipeline Value</p>
            <h4 className="text-2xl font-bold font-display text-brand-blue-400 mt-1">
              ${totalRevenue || "0"}
            </h4>
          </div>
          <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-gray-400 uppercase font-mono">Operator Status</p>
            <h4 className="text-md font-semibold text-emerald-400 mt-2 font-mono">RD’s Team Ready</h4>
          </div>
          <div className="p-3 rounded-lg bg-amber-500/10 text-amber-400">
            <Star className="w-5 h-5 animate-spin-slow" />
          </div>
        </div>
      </div>

      {/* Tabs / Filter Controls */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {["All", "Pending Lead", "Confirmed Booking", "Service Completed"].map((st) => (
          <button
            key={st}
            onClick={() => setFilter(st === "All" ? "All" : st)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
              (filter === "All" && st === "All") || filter === st
                ? "bg-brand-blue-500 text-white"
                : "bg-white/5 hover:bg-white/10 text-gray-400"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Leads Table */}
      {filteredLeads.length === 0 ? (
        <div className="py-12 text-center rounded-xl border border-dashed border-white/10 bg-white/5">
          <Calendar className="w-8 h-8 text-gray-400 mx-auto mb-3 opacity-60" />
          <h4 className="text-sm font-medium text-gray-300">No leads match this filter</h4>
          <p className="text-xs text-gray-500 mt-1">
            Fill out the Quick Quote tool on the Home or Contact tabs to instantly see a live submission!
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/20">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/10 bg-white/5 text-gray-300 font-mono text-[10px] uppercase">
                <th className="p-3">Sourced</th>
                <th className="p-3">Client</th>
                <th className="p-3">Car Details</th>
                <th className="p-3">Package Selected</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-3 text-gray-400 font-mono text-[11px]">
                    {new Date(lead.date).toLocaleDateString([], { month: "short", day: "numeric" })}{" "}
                    {new Date(lead.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </td>
                  <td className="p-3">
                    <p className="font-semibold text-white">{lead.name}</p>
                    <p className="text-[10px] text-gray-400 font-mono">{lead.phone}</p>
                    {lead.email && <p className="text-[10px] text-gray-400 truncate max-w-[150px]">{lead.email}</p>}
                  </td>
                  <td className="p-3 text-gray-300 max-w-[200px] truncate" title={lead.carInfo}>
                    {lead.carInfo}
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-md bg-brand-blue-500/15 text-brand-blue-400 font-medium">
                      {lead.serviceInfo}
                    </span>
                    {lead.message && (
                      <p className="text-[10px] text-gray-500 mt-1 italic max-w-[200px] truncate" title={lead.message}>
                        "{lead.message}"
                      </p>
                    )}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-medium ${
                        lead.status === "Service Completed"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : lead.status === "Confirmed Booking"
                          ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          : "bg-brand-blue-500/10 text-brand-blue-400 border border-brand-blue-300/20"
                      }`}
                    >
                      {lead.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex justify-end gap-1.5">
                      {lead.status === "Pending Lead" && (
                        <button
                          onClick={() => updateStatus(lead.id, "Confirmed Booking")}
                          className="p-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 transition-colors cursor-pointer"
                          title="Confirm Booking & Dispatch Team"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {lead.status === "Confirmed Booking" && (
                        <button
                          onClick={() => updateStatus(lead.id, "Service Completed")}
                          className="p-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 transition-colors cursor-pointer"
                          title="Mark Service Finished"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        onClick={() => {
                          setLeads(prev => prev.filter(l => l.id !== lead.id));
                        }}
                        className="p-1 rounded bg-rose-500/20 hover:bg-rose-500/30 text-rose-400 transition-colors cursor-pointer"
                        title="Delete Lead Record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
