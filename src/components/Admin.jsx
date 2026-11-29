import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Cog, LogOut, RefreshCw, Trash2, CheckCircle2, Circle, Phone, Loader2, Download } from "lucide-react";
import { BUSINESS } from "@/data/business";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const TOKEN_KEY = "om_admin_token";

const formatError = (detail) => {
  if (!detail) return "Login failed. Please try again.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) return detail.map((e) => e?.msg || "").filter(Boolean).join(" ");
  return String(detail);
};

const formatDate = (iso) =>
  new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

const Admin = () => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [enquiries, setEnquiries] = useState(null);

  const headers = { Authorization: `Bearer ${token}` };

  const load = useCallback(async () => {
    try {
      const { data } = await axios.get(`${API}/enquiries`, { headers });
      setEnquiries(data);
    } catch (e) {
      if (e.response?.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
      } else {
        toast.error("Could not load enquiries");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (token) load();
  }, [token, load]);

  const login = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const { data } = await axios.post(`${API}/auth/login`, { email, password });
      localStorage.setItem(TOKEN_KEY, data.access_token);
      setToken(data.access_token);
      toast.success("Welcome back, Admin");
    } catch (err) {
      setError(formatError(err.response?.data?.detail));
    } finally {
      setSubmitting(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setEnquiries(null);
  };

  const exportCsv = () => {
    if (!enquiries?.length) {
      toast.error("No enquiries to export");
      return;
    }
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows = [
      ["Name", "Phone", "Email", "Service", "Requirement", "Status", "Date"],
      ...enquiries.map((q) => [q.name, q.phone, q.email || "", q.service || "", q.message, q.status, formatDate(q.created_at)]),
    ];
    const csv = "﻿" + rows.map((r) => r.map(esc).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `om-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Enquiries exported to CSV");
  };

  const setStatus = async (id, status) => {
    try {
      await axios.patch(`${API}/enquiries/${id}`, { status }, { headers });
      toast.success(status === "contacted" ? "Marked as contacted" : "Moved back to new");
      load();
    } catch {
      toast.error("Update failed");
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this enquiry permanently?")) return;
    try {
      await axios.delete(`${API}/enquiries/${id}`, { headers });
      toast.success("Enquiry deleted");
      load();
    } catch {
      toast.error("Delete failed");
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-gray-50 blueprint-grid flex items-center justify-center px-5">
        <div className="w-full max-w-md rounded-2xl bg-white border border-gray-100 shadow-xl shadow-brand-blue/5 p-8 sm:p-10">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-11 h-11 rounded-xl bg-brand-blue flex items-center justify-center">
              <Cog className="w-6 h-6 text-white" />
            </span>
            <div>
              <h1 className="font-heading font-bold text-xl text-brand-blue leading-tight">Admin Login</h1>
              <p className="text-xs text-brand-steel">{BUSINESS.name}</p>
            </div>
          </div>
          <form data-testid="admin-login-form" onSubmit={login} className="space-y-5">
            <div>
              <label htmlFor="al-email" className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-1.5">Email</label>
              <input
                id="al-email"
                data-testid="admin-login-email-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin email"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-brand-blue outline-none transition-[border-color,box-shadow] duration-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
              />
            </div>
            <div>
              <label htmlFor="al-pass" className="block text-xs font-semibold uppercase tracking-wider text-brand-steel mb-1.5">Password</label>
              <input
                id="al-pass"
                data-testid="admin-login-password-input"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="password"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-brand-blue outline-none transition-[border-color,box-shadow] duration-200 focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20"
              />
            </div>
            {error && <p data-testid="admin-login-error" className="text-sm text-red-500">{error}</p>}
            <button
              data-testid="admin-login-submit-button"
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-brand-orange px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 disabled:opacity-60"
            >
              {submitting && <Loader2 className="w-5 h-5 animate-spin" />}
              {submitting ? "Signing in…" : "Sign In"}
            </button>
          </form>
          <a data-testid="admin-back-to-site-link" href="/" className="mt-6 block text-center text-xs text-brand-steel hover:text-brand-orange transition-colors duration-200">
            ← Back to website
          </a>
        </div>
      </div>
    );
  }

  const newCount = enquiries?.filter((q) => q.status !== "contacted").length ?? 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-brand-blue text-white">
        <div className="max-w-6xl mx-auto px-5 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center">
              <Cog className="w-5 h-5 text-brand-orange" />
            </span>
            <div>
              <h1 className="font-heading font-bold text-lg leading-tight">Enquiries Dashboard</h1>
              <p className="text-xs text-white/60">{BUSINESS.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              data-testid="admin-export-csv-button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs font-semibold hover:bg-white/20 transition-colors duration-200"
            >
              <Download className="w-3.5 h-3.5" /> Export CSV
            </button>
            <button
              data-testid="admin-refresh-button"
              onClick={load}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs font-semibold hover:bg-white/20 transition-colors duration-200"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
            <button
              data-testid="admin-logout-button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-orange px-3.5 py-2 text-xs font-semibold hover:bg-brand-orangedark transition-colors duration-200"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main data-testid="admin-dashboard" className="max-w-6xl mx-auto px-5 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-brand-steel">
            {enquiries ? (
              <>
                <span className="font-semibold text-brand-blue">{enquiries.length}</span> total ·{" "}
                <span className="font-semibold text-brand-orange">{newCount}</span> new
              </>
            ) : (
              "Loading…"
            )}
          </p>
          <a data-testid="admin-view-site-link" href="/" className="text-xs text-brand-steel hover:text-brand-orange transition-colors duration-200">
            View website →
          </a>
        </div>

        {enquiries === null ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
          </div>
        ) : enquiries.length === 0 ? (
          <div data-testid="admin-empty-state" className="rounded-2xl bg-white border border-gray-100 p-16 text-center">
            <p className="font-heading font-semibold text-brand-blue text-lg">No enquiries yet</p>
            <p className="mt-2 text-sm text-brand-steel">New Get a Quote submissions will appear here.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {enquiries.map((q) => (
              <article
                key={q.id}
                data-testid={`enquiry-row-${q.id}`}
                className={`rounded-2xl bg-white border p-6 shadow-sm transition-colors duration-200 ${
                  q.status === "contacted" ? "border-gray-100 opacity-75" : "border-brand-orange/30"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-heading font-bold text-brand-blue text-lg">{q.name}</h3>
                      <span
                        data-testid={`enquiry-status-${q.id}`}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                          q.status === "contacted" ? "bg-green-100 text-green-700" : "bg-orange-100 text-brand-orange"
                        }`}
                      >
                        {q.status === "contacted" ? "Contacted" : "New"}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-sm text-brand-steel">
                      <a href={`tel:+91${q.phone}`} className="inline-flex items-center gap-1.5 hover:text-brand-orange transition-colors duration-200">
                        <Phone className="w-3.5 h-3.5" /> {q.phone}
                      </a>
                      {q.email && <span>{q.email}</span>}
                      {q.service && <span className="font-medium text-brand-blue">{q.service}</span>}
                      <span className="text-xs text-gray-400">{formatDate(q.created_at)}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-brand-steel">{q.message}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      data-testid={`enquiry-toggle-status-${q.id}`}
                      onClick={() => setStatus(q.id, q.status === "contacted" ? "new" : "contacted")}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-200 ${
                        q.status === "contacted"
                          ? "bg-gray-100 text-brand-steel hover:bg-gray-200"
                          : "bg-brand-blue text-white hover:bg-brand-navy"
                      }`}
                    >
                      {q.status === "contacted" ? <Circle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                      {q.status === "contacted" ? "Mark New" : "Mark Contacted"}
                    </button>
                    <button
                      data-testid={`enquiry-delete-${q.id}`}
                      onClick={() => remove(q.id)}
                      aria-label="Delete enquiry"
                      className="rounded-lg bg-red-50 p-2.5 text-red-500 hover:bg-red-100 transition-colors duration-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;
