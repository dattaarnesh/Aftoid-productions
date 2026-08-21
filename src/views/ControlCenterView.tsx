import React, { useState, useEffect } from 'react';
import {
  ShieldAlert,
  Search,
  CheckCircle2,
  XCircle,
  Download,
  Ban,
  UserCheck,
  Zap,
  RefreshCw,
  Users,
  Clock,
  Check,
  Phone,
  Mail,
  X,
} from 'lucide-react';
import { audioEngine } from '../services/audioEngine';
import {
  loadUsers,
  approveUserPlan,
  rejectUserPayment,
  toggleBanUser,
  UserProfile,
} from '../services/userService';

interface ControlCenterViewProps {
  currentUser: UserProfile | null;
  onNavigateHome: () => void;
}

export const ControlCenterView: React.FC<ControlCenterViewProps> = ({
  currentUser,
}) => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDuration, setSelectedDuration] = useState<{ [userId: string]: '1week' | '1month' | '1year' | 'lifetime' }>({});
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    setUsers(loadUsers());
  }, []);

  const handleRefresh = () => {
    audioEngine.playHoverClick();
    setUsers(loadUsers());
  };

  const handleApprove = (userId: string) => {
    audioEngine.playCommandSweep();
    const duration = selectedDuration[userId] || '1month';
    const updated = approveUserPlan(userId, duration);
    setUsers(updated);

    const user = updated.find((u) => u.id === userId);
    const planLabel =
      duration === '1week'
        ? 'PRO (1 Week)'
        : duration === '1month'
        ? 'PREMIUM (1 Month)'
        : duration === '1year'
        ? 'HACKER (1 Year)'
        : 'SUPREME (Lifetime ₹15,000)';

    setNotification(`APPROVED: Granted ${user?.name || 'user'} the ${planLabel} tier!`);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleReject = (userId: string) => {
    audioEngine.playCommandSweep();
    const updated = rejectUserPayment(userId);
    setUsers(updated);

    const user = updated.find((u) => u.id === userId);
    setNotification(`REJECTED: Payment request for ${user?.name || 'user'} has been denied.`);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleToggleBan = (userId: string) => {
    audioEngine.playCommandSweep();
    const updated = toggleBanUser(userId);
    setUsers(updated);

    const user = updated.find((u) => u.id === userId);
    setNotification(`User ${user?.name} account status toggled.`);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleExportCSV = () => {
    audioEngine.playCommandSweep();
    const headers = [
      'User ID',
      'Name',
      'Email',
      'Phone Contact',
      'Registered Date',
      'Prompts Used',
      'Free Prompts Remaining',
      'Current Tier',
      'Plan Status',
      'Plan Expiry Date',
      'Requested Tier',
      'UPI UTR Payment Ref',
      'Account Status',
    ];
    const rows = users.map((u) => {
      const freeRemaining = Math.max(0, 4 - u.promptsUsed);
      return [
        u.id,
        `"${u.name}"`,
        u.email,
        `"${u.phone || '+91 9831272230'}"`,
        u.registeredAt,
        u.promptsUsed,
        u.plan === 'free' ? freeRemaining : 'Unlimited',
        u.plan,
        u.planStatus,
        u.planExpiresAt || 'N/A',
        u.requestedPlan || 'N/A',
        u.paymentRef || 'N/A',
        u.status,
      ];
    });

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `promptx_users_database_excel_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (u.phone && u.phone.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (u.paymentRef && u.paymentRef.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const pendingApprovals = users.filter((u) => u.planStatus === 'pending');

  return (
    <div className="min-h-screen bg-[#02050e] text-slate-100 pt-20 pb-28 px-3 sm:px-6 lg:px-10 font-sans relative">
      
      {/* Top Banner Alert for Admin */}
      <div className="max-w-7xl mx-auto space-y-6">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-5 rounded-2xl bg-[#080d1e] border border-amber-500/40 shadow-[0_0_30px_rgba(245,158,11,0.2)] gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-400/30">
              <ShieldAlert className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-wide">
                  PromptX Admin Control Center
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-950 border border-amber-500/50 text-amber-300 font-mono font-bold text-[10px] uppercase">
                  ADMIN PORTAL
                </span>
              </div>
              <p className="text-xs text-slate-300 font-medium mt-0.5">
                Review UPI UTR submissions, approve or deny member payment requests, and export user database to Excel.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
            <button
              onClick={handleRefresh}
              className="px-3 py-2 rounded-xl bg-[#0b142c] border border-blue-500/30 hover:bg-blue-600/20 text-cyan-300 font-bold text-xs flex items-center space-x-1.5 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh</span>
            </button>
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow-lg transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Excel (CSV)</span>
            </button>
          </div>
        </div>

        {/* Floating Notification Banner */}
        {notification && (
          <div className="p-3.5 rounded-xl bg-amber-950/90 border border-amber-400 text-amber-300 font-bold text-xs flex items-center space-x-2 shadow-2xl animate-fade-in">
            <Check className="w-4 h-4 text-amber-400" />
            <span>{notification}</span>
          </div>
        )}

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-4 rounded-xl bg-[#060b18] border border-white/10 text-slate-200">
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
              <span>Total Registered Users</span>
              <Users className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-black text-white mt-1">{users.length}</div>
          </div>

          <div className="p-4 rounded-xl bg-[#060b18] border border-amber-500/40 text-amber-300">
            <div className="flex items-center justify-between text-amber-400 text-xs font-bold">
              <span>Pending Payment Approvals</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-black text-amber-300 mt-1">{pendingApprovals.length}</div>
          </div>

          <div className="p-4 rounded-xl bg-[#060b18] border border-blue-500/40 text-cyan-300">
            <div className="flex items-center justify-between text-cyan-400 text-xs font-bold">
              <span>Active VIP Members</span>
              <Zap className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-2xl font-black text-cyan-300 mt-1">
              {users.filter((u) => u.plan !== 'free' && u.planStatus === 'active').length}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#060b18] border border-rose-500/40 text-rose-300">
            <div className="flex items-center justify-between text-rose-400 text-xs font-bold">
              <span>Banned Accounts</span>
              <Ban className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-2xl font-black text-rose-300 mt-1">
              {users.filter((u) => u.status === 'banned').length}
            </div>
          </div>
        </div>

        {/* Search Bar & User Table in Excel Format */}
        <div className="bg-[#050914] border border-white/10 rounded-2xl p-4 sm:p-6 space-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-2">
              <h2 className="text-base font-extrabold text-white">
                User Database & Excel Master Format
              </h2>
              <span className="text-xs text-amber-400 font-mono font-bold">({filteredUsers.length} records)</span>
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search user name, email, phone, UTR..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[#091024] border border-white/10 text-white placeholder-slate-500 text-xs font-bold focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* Excel Style Data Grid */}
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#03060f]">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="bg-[#091126] border-b border-white/10 text-amber-300 font-extrabold uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-3 border-r border-white/10">ID</th>
                  <th className="py-3 px-3 border-r border-white/10">User Name</th>
                  <th className="py-3 px-3 border-r border-white/10">Email</th>
                  <th className="py-3 px-3 border-r border-white/10">Phone Contact</th>
                  <th className="py-3 px-3 border-r border-white/10">Date</th>
                  <th className="py-3 px-3 border-r border-white/10">Prompts Used</th>
                  <th className="py-3 px-3 border-r border-white/10">Current Tier</th>
                  <th className="py-3 px-3 border-r border-white/10">Expiry Date</th>
                  <th className="py-3 px-3 border-r border-white/10">Plan Status</th>
                  <th className="py-3 px-3 border-r border-white/10">UPI UTR Ref</th>
                  <th className="py-3 px-4 text-center">Approve / Deny / Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5 font-mono text-[11px]">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={11} className="py-8 text-center text-slate-500 font-sans font-bold">
                      No matching user records found in database.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => {
                    const isBanned = u.status === 'banned';
                    const isPending = u.planStatus === 'pending';
                    const isRejected = u.planStatus === 'rejected';

                    return (
                      <tr
                        key={u.id}
                        className={`hover:bg-blue-950/30 transition-colors ${
                          isPending ? 'bg-amber-950/30' : isRejected ? 'bg-rose-950/20' : isBanned ? 'bg-rose-950/30' : ''
                        }`}
                      >
                        <td className="py-2.5 px-3 border-r border-white/10 text-slate-400 font-bold">
                          {u.id.replace('usr_', '')}
                        </td>
                        <td className="py-2.5 px-3 border-r border-white/10 font-sans font-bold text-white">
                          {u.name} {u.isAdmin && <span className="text-amber-400 text-[10px] font-mono">(Admin)</span>}
                        </td>
                        <td className="py-2.5 px-3 border-r border-white/10 text-slate-300">
                          {u.email}
                        </td>
                        <td className="py-2.5 px-3 border-r border-white/10 text-cyan-300 font-bold">
                          {u.phone || '+91 9831272230'}
                        </td>
                        <td className="py-2.5 px-3 border-r border-white/10 text-slate-400">
                          {u.registeredAt}
                        </td>
                        <td className="py-2.5 px-3 border-r border-white/10 font-bold">
                          {u.isAdmin || u.plan !== 'free' ? (
                            <span className="text-emerald-400 font-sans font-black">Unlimited ({u.promptsUsed})</span>
                          ) : (
                            <span className={u.promptsUsed >= 4 ? 'text-rose-400' : 'text-cyan-300'}>
                              {u.promptsUsed} / {u.promptLimit} Used
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 border-r border-white/10 capitalize font-bold text-amber-300">
                          <span className="px-2 py-0.5 rounded bg-blue-950 border border-blue-500/40 text-amber-300 font-mono font-bold text-[11px] inline-block uppercase">
                            {u.plan}
                          </span>
                          {u.requestedPlan && isPending && (
                            <span className="block text-[10px] text-amber-300 mt-0.5 font-sans">
                              (Req: {u.requestedPlan.toUpperCase()})
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 border-r border-white/10 font-sans text-slate-300">
                          {u.planExpiresAt || 'N/A'}
                        </td>
                        <td className="py-2.5 px-3 border-r border-white/10 font-sans">
                          {isPending ? (
                            <span className="px-2 py-0.5 rounded bg-amber-950 border border-amber-500/60 text-amber-300 font-bold text-[10px] animate-pulse">
                              Pending Approval
                            </span>
                          ) : isRejected ? (
                            <span className="px-2 py-0.5 rounded bg-rose-950 border border-rose-500/50 text-rose-300 font-bold text-[10px]">
                              Denied
                            </span>
                          ) : isBanned ? (
                            <span className="px-2 py-0.5 rounded bg-rose-950 border border-rose-500/50 text-rose-300 font-bold text-[10px]">
                              Banned
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-400 font-bold text-[10px]">
                              Active
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 border-r border-white/10 text-amber-300 font-bold">
                          {u.paymentRef || '—'}
                        </td>

                        {/* Actions: Approve / Deny / Ban */}
                        <td className="py-2 px-3 font-sans">
                          <div className="flex items-center justify-center space-x-1.5">
                            {/* Grant Tier Select */}
                            <select
                              value={selectedDuration[u.id] || '1month'}
                              onChange={(e) =>
                                setSelectedDuration({
                                  ...selectedDuration,
                                  [u.id]: e.target.value as '1week' | '1month' | '1year' | 'lifetime',
                                })
                              }
                              className="px-2 py-1 rounded bg-[#0b142a] border border-amber-500/40 text-slate-200 text-[11px] font-bold focus:outline-none"
                            >
                              <option value="1week">Pro (1 Wk)</option>
                              <option value="1month">Premium (1 Mo)</option>
                              <option value="1year">Hacker (1 Yr)</option>
                              <option value="lifetime">Supreme (Lifetime)</option>
                            </select>

                            {/* Approve Button */}
                            <button
                              onClick={() => handleApprove(u.id)}
                              className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-black text-[11px] flex items-center space-x-1 transition-all cursor-pointer shadow"
                              title="Approve & Grant Tier"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Approve</span>
                            </button>

                            {/* Reject / Deny Button */}
                            {isPending && (
                              <button
                                onClick={() => handleReject(u.id)}
                                className="px-2.5 py-1 rounded bg-rose-700 hover:bg-rose-600 text-white font-black text-[11px] flex items-center space-x-1 transition-all cursor-pointer shadow"
                                title="Deny Payment Submission"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Deny</span>
                              </button>
                            )}

                            {/* Ban / Unban Toggle */}
                            <button
                              onClick={() => handleToggleBan(u.id)}
                              className={`px-2 py-1 rounded font-extrabold text-[11px] flex items-center space-x-1 transition-all cursor-pointer shadow ${
                                isBanned
                                  ? 'bg-blue-600 hover:bg-blue-500 text-white'
                                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                              }`}
                            >
                              {isBanned ? <UserCheck className="w-3 h-3" /> : <Ban className="w-3 h-3" />}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
