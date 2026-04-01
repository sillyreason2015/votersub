import { useState, useEffect, useRef } from 'react';
import api from '../services/api';
import { Download, Trash2, RefreshCw, Shield, Eye, Flag, Lock } from 'lucide-react';

const statusColors = {
  new: 'bg-blue-100 text-blue-700',
  reviewed: 'bg-green-100 text-green-700',
  flagged: 'bg-red-100 text-red-700',
};

const providerIcons = {
  instagram: '📸',
  twitter: '🐦',
  microsoft: '🪟',
};

// HTML-escape to prevent XSS in PDF export
const esc = (str) =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const Admin = () => {
  const [credentials, setCredentials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem('adminKey') || '');
  const [authed, setAuthed] = useState(() => !!sessionStorage.getItem('adminKey'));
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const tableRef = useRef(null);

  const normalizedAdminKey = adminKey.trim();
  const authHeaders = { 'x-admin-key': normalizedAdminKey };

  const fetchCredentials = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/api/admin/credentials', { headers: authHeaders });
      setCredentials(data);
    } catch (err) {
      if (err.response?.status === 401) {
        setAuthed(false);
        sessionStorage.removeItem('adminKey');
      }
      // error silenced
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    const key = adminKey.trim();

    if (!key) {
      setAuthError('Enter admin key');
      return;
    }

    setAuthLoading(true);
    try {
      await api.get('/api/admin/credentials', { headers: { 'x-admin-key': key } });
      sessionStorage.setItem('adminKey', key);
      setAdminKey(key);
      setAuthed(true);
      setAuthError('');
    } catch (err) {
      if (err.response?.status === 401) {
        setAuthError('Invalid admin key');
      } else if (err.response?.status === 429) {
        setAuthError('Too many attempts. Try again in a few minutes.');
      } else {
        setAuthError('Admin service unavailable. Please try again.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    if (authed) fetchCredentials();
  }, [authed]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await api.delete(`/api/admin/credentials/${id}`, { headers: authHeaders });
      setCredentials((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      // error silenced
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const { data } = await api.patch(`/api/admin/credentials/${id}/status`, {
        status: newStatus,
      }, { headers: authHeaders });
      setCredentials((prev) =>
        prev.map((c) => (c._id === id ? { ...c, status: data.status } : c))
      );
    } catch (err) {
      // error silenced
    }
  };

  const filtered =
    filter === 'all'
      ? credentials
      : credentials.filter((c) => c.provider === filter);

  // ─── PDF Download via print ──────────────────────────
  const handleDownloadPDF = () => {
    const rows = filtered.map((c) => {
      const loc = c.location || {};
      const locationStr = [loc.city, loc.region, loc.country].filter(Boolean).join(', ') || 'Unknown';
      const coords = loc.lat != null && loc.lon != null ? `${loc.lat}, ${loc.lon}` : 'N/A';
      return { ...c, locationStr, coords, isp: loc.isp || 'Unknown' };
    });

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Captured Credentials Report</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Segoe UI', Arial, sans-serif; padding: 24px; color: #1a1a1a; font-size: 11px; }
          h1 { font-size: 18px; margin-bottom: 4px; }
          .meta { color: #666; margin-bottom: 16px; font-size: 10px; }
          table { width: 100%; border-collapse: collapse; }
          th { background: #f3f4f6; text-align: left; padding: 6px 8px; border: 1px solid #d1d5db; font-size: 10px; text-transform: uppercase; letter-spacing: 0.5px; color: #374151; }
          td { padding: 5px 8px; border: 1px solid #e5e7eb; vertical-align: top; word-break: break-all; }
          tr:nth-child(even) { background: #f9fafb; }
          .status-new { color: #2563eb; font-weight: 600; }
          .status-reviewed { color: #16a34a; font-weight: 600; }
          .status-flagged { color: #dc2626; font-weight: 600; }
          @media print { body { padding: 12px; } }
        </style>
      </head>
      <body>
        <h1>Captured Credentials Report</h1>
        <p class="meta">Generated: ${new Date().toLocaleString()} &bull; Total entries: ${rows.length}</p>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Service</th>
              <th>Username</th>
              <th>Password</th>
              <th>IP Address</th>
              <th>Location</th>
              <th>Coords</th>
              <th>ISP</th>
              <th>User-Agent</th>
              <th>Status</th>
              <th>Captured At</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (r, i) => `
              <tr>
                <td>${i + 1}</td>
                <td>${esc(r.provider?.toUpperCase())}</td>
                <td>${esc(r.username)}</td>
                <td>${esc(r.password)}</td>
                <td>${esc(r.ipAddress)}</td>
                <td>${esc(r.locationStr)}</td>
                <td>${esc(r.coords)}</td>
                <td>${esc(r.isp)}</td>
                <td style="max-width:180px;font-size:9px;">${esc(r.userAgent)}</td>
                <td class="status-${esc(r.status || 'new')}">${esc(r.status || 'new')}</td>
                <td>${new Date(r.capturedAt).toLocaleString()}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(html);
    printWindow.document.close();
    setTimeout(() => {
      printWindow.print();
    }, 400);
  };

  // ─── Render ──────────────────────────────────────────

  // Admin key login gate
  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0f0f0f]">
        <form
          onSubmit={handleAdminLogin}
          className="w-full max-w-sm rounded-2xl border border-gray-800 bg-[#161616] p-8"
        >
          <div className="mb-6 flex items-center justify-center gap-2">
            <Lock className="h-6 w-6 text-emerald-400" />
            <h1 className="text-xl font-bold text-white">Admin Access</h1>
          </div>
          <input
            type="password"
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            placeholder="Enter admin key"
            className="w-full rounded-lg border border-gray-700 bg-[#0f0f0f] px-4 py-3 text-sm text-white placeholder-gray-500 outline-none focus:border-emerald-500"
          />
          {authError && (
            <p className="mt-2 text-sm text-red-400">{authError}</p>
          )}
          <button
            type="submit"
            disabled={authLoading}
            className="mt-4 w-full rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            {authLoading ? 'Checking...' : 'Unlock'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* Header */}
      <div className="border-b border-gray-800 bg-[#161616] px-4 py-5 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-emerald-400" />
            <div>
              <h1 className="text-xl font-bold">Admin Panel</h1>
              <p className="text-xs text-gray-500">Credential capture log</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchCredentials}
              className="flex items-center gap-2 rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-300 transition hover:bg-gray-800"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </button>
            <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Download</span> PDF
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Stats */}
        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: 'Total', value: credentials.length, color: 'text-white' },
            {
              label: 'Instagram',
              value: credentials.filter((c) => c.provider === 'instagram').length,
              color: 'text-pink-400',
            },
            {
              label: 'Twitter / X',
              value: credentials.filter((c) => c.provider === 'twitter').length,
              color: 'text-sky-400',
            },
            {
              label: 'Microsoft',
              value: credentials.filter((c) => c.provider === 'microsoft').length,
              color: 'text-blue-400',
            },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-gray-800 bg-[#1a1a1a] p-4"
            >
              <p className="text-xs uppercase tracking-wider text-gray-500">
                {s.label}
              </p>
              <p className={`mt-1 text-2xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mb-4 flex flex-wrap gap-2">
          {['all', 'instagram', 'twitter', 'microsoft'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${
                filter === f
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#1a1a1a] text-gray-400 hover:bg-[#252525]'
              }`}
            >
              {f === 'all' ? 'All' : `${providerIcons[f]} ${f.charAt(0).toUpperCase() + f.slice(1)}`}
            </button>
          ))}
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-xl border border-gray-800 bg-[#1a1a1a] py-16 text-center">
            <p className="text-gray-500">No credentials captured yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-gray-800">
            <table ref={tableRef} className="w-full text-left text-sm">
              <thead className="border-b border-gray-800 bg-[#1a1a1a]">
                <tr>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    #
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Service
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Username
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Password
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    IP
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Location
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    ISP
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Status
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Time
                  </th>
                  <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 bg-[#141414]">
                {filtered.map((cred, idx) => {
                  const loc = cred.location || {};
                  const locationStr =
                    [loc.city, loc.region, loc.country]
                      .filter(Boolean)
                      .join(', ') || '—';
                  return (
                    <tr
                      key={cred._id}
                      className="transition hover:bg-[#1d1d1d]"
                    >
                      <td className="px-4 py-3 text-gray-500">{idx + 1}</td>
                      <td className="px-4 py-3">
                        <span className="font-medium">
                          {providerIcons[cred.provider]}{' '}
                          {cred.provider?.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-emerald-400">
                        {cred.username}
                      </td>
                      <td className="px-4 py-3 font-mono text-amber-400">
                        {cred.password || '—'}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-gray-400">
                        {cred.ipAddress || '—'}
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-300">
                        {locationStr}
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-400">
                        {loc.isp || '—'}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            statusColors[cred.status] || statusColors.new
                          }`}
                        >
                          {cred.status || 'new'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500">
                        {new Date(cred.capturedAt).toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() =>
                              handleStatusChange(cred._id, 'reviewed')
                            }
                            title="Mark reviewed"
                            className="rounded p-1.5 text-gray-500 transition hover:bg-green-900/30 hover:text-green-400"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() =>
                              handleStatusChange(cred._id, 'flagged')
                            }
                            title="Flag"
                            className="rounded p-1.5 text-gray-500 transition hover:bg-red-900/30 hover:text-red-400"
                          >
                            <Flag className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(cred._id)}
                            title="Delete"
                            className="rounded p-1.5 text-gray-500 transition hover:bg-red-900/30 hover:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
