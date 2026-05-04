"use client";

import React, { useState, useMemo } from "react";
import {
  Users,
  Plus,
  MoreVertical,
  Search,
  Filter,
  ExternalLink,
  UserPlus,
  Settings2,
  X,
  Loader2,
} from "lucide-react";

const TeamsPage = () => {
  // 1. State Management
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // Mock Data (Replace with your RTK Query: const { data } = useGetTeamsQuery())
  const [teams, setTeams] = useState([
    {
      id: 1,
      name: "Design System",
      lead: "Sarah Chen",
      members: 4,
      status: "Active",
    },
    {
      id: 2,
      name: "Backend Ops",
      lead: "Alex Rivera",
      members: 6,
      status: "Maintenance",
    },
    {
      id: 3,
      name: "Marketing",
      lead: "James Wilson",
      members: 3,
      status: "Active",
    },
  ]);

  // 2. Search & Filter Logic
  const filteredTeams = useMemo(() => {
    return teams.filter(
      (team) =>
        team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        team.lead.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm, teams]);

  // 3. Actions
  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API Call
    setTimeout(() => {
      setIsCreateModalOpen(false);
      setLoading(false);
    }, 1000);
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setIsInviteModalOpen(false);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto font-ubuntu animate-in fade-in duration-500 p-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <div className="p-2 bg-purple-50 rounded-xl">
              <Users className="text-purple-600" size={28} />
            </div>
            Teams
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Manage your collaborative workspaces and team permissions.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="group flex items-center justify-center gap-2 px-7 py-3.5 bg-purple-600 text-white rounded-2xl font-bold shadow-lg shadow-purple-200 hover:bg-purple-700 transition-all active:scale-95"
        >
          <Plus
            size={18}
            className="group-hover:rotate-90 transition-transform duration-300"
          />
          <span>Create New Team</span>
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <div className="relative w-full sm:w-96 group">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-all"
            size={18}
          />
          <input
            type="text"
            placeholder="Search teams..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm focus:ring-4 focus:ring-purple-50 outline-none transition-all"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 border border-gray-100 bg-white rounded-2xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all">
            <Filter size={16} /> Filters
          </button>
          <button className="p-3 border border-gray-100 bg-white rounded-2xl text-gray-400 hover:text-purple-600 transition-all shadow-sm">
            <Settings2 size={18} />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-100 rounded-[2.5rem] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Team Name
                </th>
                <th className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Team Lead
                </th>
                <th className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Status
                </th>
                <th className="px-8 py-5 text-right text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredTeams.map((team) => (
                <tr
                  key={team.id}
                  className="group hover:bg-purple-50/20 transition-all"
                >
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-linear-to-br from-purple-500 to-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-xs shadow-md">
                        {team.name.substring(0, 2).toUpperCase()}
                      </div>
                      <span className="font-bold text-gray-900 text-sm group-hover:text-purple-700 transition-colors">
                        {team.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5 font-medium text-gray-600 text-sm">
                    {team.lead}
                  </td>
                  <td className="px-8 py-5">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${team.status === "Active" ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-600"}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full mr-2 ${team.status === "Active" ? "bg-green-500" : "bg-orange-500"}`}
                      />
                      {team.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                      <button
                        onClick={() => {
                          setSelectedTeam(team);
                          setIsInviteModalOpen(true);
                        }}
                        className="p-2.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-xl"
                      >
                        <UserPlus size={18} />
                      </button>
                      <button className="p-2.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl">
                        <ExternalLink size={18} />
                      </button>
                      <button className="p-2.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-xl">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- MODALS --- */}

      {/* Create Team Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Create New Team</h2>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateTeam} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">
                  Team Name
                </label>
                <input
                  required
                  className="w-full mt-1 p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-purple-100"
                  placeholder="e.g. Frontend Engineering"
                />
              </div>
              <button
                disabled={loading}
                className="w-full py-3 bg-purple-600 text-white rounded-xl font-bold flex items-center justify-center gap-2"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  "Create Team"
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Member Modal */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold">Add Member</h2>
                <p className="text-xs text-gray-400">
                  Inviting to{" "}
                  <span className="text-purple-600 font-bold">
                    {selectedTeam?.name}
                  </span>
                </p>
              </div>
              <button
                onClick={() => setIsInviteModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleInvite} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-400 uppercase ml-1">
                  Member Email
                </label>
                <input
                  required
                  type="email"
                  className="w-full mt-1 p-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-purple-100"
                  placeholder="user@company.com"
                />
              </div>
              <button
                disabled={loading}
                className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  "Send Invitation"
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamsPage;
