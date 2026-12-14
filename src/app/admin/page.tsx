"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  Search,
  Trash2,
  RefreshCw,
  Download,
  LogOut,
  Lock,
  MessageSquare,
  CheckCircle2,
  Clock,
  Inbox,
} from "lucide-react";

type ContactStatus = "new" | "contacted" | "resolved";

interface ContactItem {
  id: string;
  reason: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
  status: ContactStatus;
  createdAt: string;
}

interface Stats {
  total: number;
  newCount: number;
  contactedCount: number;
  resolvedCount: number;
}

export default function AdminContactsPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");

  // Login form
  const [emailInput, setEmailInput] = useState("admin@gottqatar.com");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Contacts state
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [stats, setStats] = useState<Stats>({
    total: 0,
    newCount: 0,
    contactedCount: 0,
    resolvedCount: 0,
  });
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ContactStatus>("all");

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/contacts", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (data?.success) {
        setContacts(data.data || []);
        setStats(
          data.stats || {
            total: 0,
            newCount: 0,
            contactedCount: 0,
            resolvedCount: 0,
          }
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/admin/login", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setAuthenticated(true);
          setAdminEmail(data.email || "");
          await fetchContacts();
        }
      } finally {
        setAuthChecked(true);
      }
    };
    checkAuth();
  }, [fetchContacts]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailInput, password: passwordInput }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        setLoginError(data?.error || "Invalid credentials.");
        return;
      }
      setAuthenticated(true);
      setAdminEmail(data.email || emailInput);
      setPasswordInput("");
      await fetchContacts();
    } catch {
      setLoginError("Network error while logging in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthenticated(false);
    setContacts([]);
  };

  const handleStatusChange = async (id: string, status: ContactStatus) => {
    const res = await fetch(`/api/contacts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      await fetchContacts();
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this contact inquiry?")) return;
    const res = await fetch(`/api/contacts/${id}`, { method: "DELETE" });
    if (res.ok) {
      await fetchContacts();
    }
  };

  const filteredContacts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return contacts.filter((c) => {
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (!q) return true;
      return (
        c.firstName.toLowerCase().includes(q) ||
        c.lastName.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.reason.toLowerCase().includes(q) ||
        c.message.toLowerCase().includes(q)
      );
    });
  }, [contacts, search, statusFilter]);

  const handleExportCsv = () => {
    const headers = [
      "ID",
      "Date",
      "Name",
      "Email",
      "Phone",
      "Reason",
      "Status",
      "Message",
    ];
    const rows = filteredContacts.map((c) => [
      c.id,
      new Date(c.createdAt).toLocaleString(),
      `${c.firstName} ${c.lastName}`.trim(),
      c.email,
      c.phone || "-",
      c.reason,
      c.status,
      c.message.replace(/"/g, '""'),
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${v}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gottqatar-contacts-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#FBFBFA] flex items-center justify-center text-sm text-gray-500">
        Loading Admin Panel...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#FBFBFA] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl border border-gray-200 shadow-xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#0A1E3F] text-white flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#0A1E3F]">
              GottQatar Admin
            </h1>
            <p className="text-xs text-gray-500">
              Sign in to view and manage Contact inquiries
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 block">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-hidden focus:border-[#0097CA]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 block">
                Password
              </label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-hidden focus:border-[#0097CA]"
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-xl bg-[#0A1E3F] hover:bg-[#0097CA] disabled:opacity-60 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              {loggingIn ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="text-center">
            <Link
              href="/"
              className="text-xs text-gray-500 hover:text-[#0097CA] font-medium"
            >
              ← Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-[#0A1E3F]">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0A1E3F] text-white flex items-center justify-center">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-[#0A1E3F] leading-tight">
                GottQatar Contact Admin
              </h1>
              <p className="text-[11px] text-gray-500">{adminEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="px-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold hover:bg-gray-50"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 font-medium">Total Contacts</span>
              <div className="text-2xl font-extrabold mt-1">{stats.total}</div>
            </div>
            <Inbox className="w-8 h-8 text-[#0A1E3F]/20" />
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 font-medium">New</span>
              <div className="text-2xl font-extrabold text-[#0097CA] mt-1">
                {stats.newCount}
              </div>
            </div>
            <Clock className="w-8 h-8 text-[#0097CA]/30" />
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 font-medium">Contacted</span>
              <div className="text-2xl font-extrabold text-amber-600 mt-1">
                {stats.contactedCount}
              </div>
            </div>
            <Phone className="w-8 h-8 text-amber-500/30" />
          </div>
          <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 font-medium">Resolved</span>
              <div className="text-2xl font-extrabold text-emerald-600 mt-1">
                {stats.resolvedCount}
              </div>
            </div>
            <CheckCircle2 className="w-8 h-8 text-emerald-500/30" />
          </div>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, phone, reason, or message..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs focus:outline-hidden focus:border-[#0097CA]"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "all" | ContactStatus)}
              className="px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold bg-white focus:outline-hidden focus:border-[#0097CA]"
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="resolved">Resolved</option>
            </select>
            <button
              type="button"
              onClick={fetchContacts}
              className="px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold hover:bg-gray-50 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
          {filteredContacts.length === 0 ? (
            <div className="p-12 text-center text-sm text-gray-500">
              {loading ? "Loading contacts..." : "No contact submissions found yet."}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0A1E3F] text-white text-[11px] uppercase tracking-wider">
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Name</th>
                    <th className="py-3 px-4">Contact</th>
                    <th className="py-3 px-4">Reason</th>
                    <th className="py-3 px-4">Message</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs">
                  {filteredContacts.map((c) => (
                    <tr key={c.id} className="hover:bg-gray-50/70 align-top">
                      <td className="py-3.5 px-4 whitespace-nowrap text-gray-500">
                        {new Date(c.createdAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                        <div className="text-[10px] text-gray-400">
                          {new Date(c.createdAt).toLocaleTimeString("en-GB", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#0A1E3F] whitespace-nowrap">
                        {c.firstName} {c.lastName}
                      </td>
                      <td className="py-3.5 px-4 space-y-1">
                        <a
                          href={`mailto:${c.email}`}
                          className="flex items-center gap-1.5 text-[#0097CA] hover:underline font-medium"
                        >
                          <Mail className="w-3.5 h-3.5 shrink-0" />
                          {c.email}
                        </a>
                        {c.phone && (
                          <a
                            href={`tel:${c.phone.replace(/[^0-9+]/g, "")}`}
                            className="flex items-center gap-1.5 text-gray-600 hover:text-[#0A1E3F]"
                          >
                            <Phone className="w-3.5 h-3.5 shrink-0" />
                            {c.phone}
                          </a>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-gray-700 max-w-[180px]">
                        {c.reason}
                      </td>
                      <td className="py-3.5 px-4 text-gray-700 max-w-xs whitespace-pre-wrap">
                        {c.message}
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          value={c.status}
                          onChange={(e) =>
                            handleStatusChange(c.id, e.target.value as ContactStatus)
                          }
                          className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border cursor-pointer ${
                            c.status === "new"
                              ? "bg-cyan-50 text-[#0097CA] border-cyan-200"
                              : c.status === "contacted"
                              ? "bg-amber-50 text-amber-700 border-amber-200"
                              : "bg-emerald-50 text-emerald-700 border-emerald-200"
                          }`}
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="resolved">Resolved</option>
                        </select>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleDelete(c.id)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
