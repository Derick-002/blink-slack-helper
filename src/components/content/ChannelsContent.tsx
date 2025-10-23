import { useState, useEffect } from 'react';
import { Dialog } from '@headlessui/react';
import { Header } from "../Header";
import { FiSearch, FiChevronDown, FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { Fragment } from 'react';
import { getChannels, addYearGroup, removeYearGroup } from '../../__mock__/channels';
import type { Channel, YearGroup } from '../../__mock__/channels';
import { ChannelsModal } from '../modal/ChannelsModal';

type ModalMode = 'add' | 'edit' | 'delete';

export function ChannelsContent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('Status');
  const [permissionsFilter, setPermissionsFilter] = useState('All');
  const [uploadDateFilter, setUploadDateFilter] = useState('All');
  const [selectedYear, setSelectedYear] = useState('Year 1');
  const [activeSwitches, setActiveSwitches] = useState<Record<string, boolean>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedChannels, setSelectedChannels] = useState<Channel[]>([]);
  const [destinationYear, setDestinationYear] = useState('');
  const [channelsData, setChannelsData] = useState<YearGroup[]>(getChannels());
  const [isCreateWsOpen, setIsCreateWsOpen] = useState(false);
  const [workspaceName, setWorkspaceName] = useState('');
  const [workspaceError, setWorkspaceError] = useState('');
  const [isDeleteWsOpen, setIsDeleteWsOpen] = useState(false);
  const [deleteWsError, setDeleteWsError] = useState('');
  const [deleteWsConfirm, setDeleteWsConfirm] = useState('');

  // Update channels when selected year changes
  useEffect(() => {
    setChannelsData(getChannels());
  }, [selectedYear]);

  // Handle adding/editing/deleting channels
  const [modalMode, setModalMode] = useState<ModalMode>('add');
  const [editingChannel, setEditingChannel] = useState<Channel | undefined>();

  // Filter options
  const filterOptions = ['Status', 'Channel Name', 'Date Joined', 'Members'];
  const permissionsOptions = ['All', 'Public', 'Private', 'Restricted'];
  const uploadDateOptions = ['All', 'This Month', 'This Year', 'Last Year'];

  // Get channels for selected year
  const selectedYearChannels = channelsData.find((year: YearGroup) => year.name === selectedYear)?.channels || [];

  // Generate channel data dynamically
  const generateChannelData = () => {
    return selectedYearChannels.map((channel: Channel, index: number) => ({
      id: String(index + 1).padStart(4, '0'),
      channelName: `#${channel.name}`,
      members: Math.floor(Math.random() * 50) + 100, // 100-150 members
      messages: Math.floor(Math.random() * 50) + 100, // 100-150 messages
      dateJoined: '04 Sep 2019', // You can make this dynamic too
      status: channel.status,
      channelStatus: channel.status,
    }));
  };

  // Open/Close delete workspace modal
  const openDeleteWorkspace = () => {
    setDeleteWsError('');
    setDeleteWsConfirm('');
    setIsDeleteWsOpen(true);
  };

  const closeDeleteWorkspace = () => {
    setIsDeleteWsOpen(false);
    setDeleteWsError('');
    setDeleteWsConfirm('');
  };

  // Submit delete workspace (allowed only if empty)
  const submitDeleteWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    if (deleteWsConfirm.toLowerCase() !== 'delete') {
      setDeleteWsError('Type "delete" to confirm');
      return;
    }
    const ws = channelsData.find(y => y.name === selectedYear);
    if (!ws) {
      setDeleteWsError('Workspace not found');
      return;
    }
    if (ws.channels.length > 0) {
      setDeleteWsError('Workspace must be empty before deletion');
      return;
    }
    const ok = removeYearGroup(selectedYear);
    if (!ok) {
      setDeleteWsError('Failed to delete workspace');
      return;
    }
    const updated = getChannels();
    setChannelsData(updated);
    setSelectedYear(updated.length ? updated[0].name : '');
    closeDeleteWorkspace();
  };

  const channelData = generateChannelData();

  // Filter channels
  const filteredChannels = channelData.filter((channel: any) => {
    const matchesSearch = channel.channelName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatusFilter = permissionsFilter === 'All' || channel.channelStatus === permissionsFilter;

    const matchesFilters = filterBy === 'Status' && matchesStatusFilter && uploadDateFilter === 'All';

    return matchesSearch && matchesFilters;
  });

  // Sync activeSwitches with selectedChannels
  useEffect(() => {
    const newActiveSwitches: Record<string, boolean> = {};
    selectedChannels.forEach(channel => {
      const channelIndex = selectedYearChannels.findIndex(c => c.name === channel.name);
      if (channelIndex !== -1) {
        newActiveSwitches[String(channelIndex + 1).padStart(4, '0')] = true;
      }
    });
    setActiveSwitches(newActiveSwitches);
  }, [selectedChannels, selectedYearChannels]);

  // Toggle switch handler
  const toggleSwitch = (channelId: string) => {
    setActiveSwitches(prev => ({
      ...prev,
      [channelId]: !prev[channelId]
    }));

    // Update selected channels
    const channel = channelData.find(c => c.id === channelId);
    if (channel) {
      const channelData = selectedYearChannels.find(c => c.name === channel.channelName.replace('#', ''));
      if (channelData) {
        setSelectedChannels(prev => {
          const isSelected = prev.find(c => c.name === channelData.name);
          if (isSelected) {
            return prev.filter(c => c.name !== channelData.name);
          } else {
            return [...prev, channelData];
          }
        });
      }
    }
  };

  // Handle opening modal for different modes
  const openModalForEdit = (channel: Channel) => {
    setModalMode('edit');
    setEditingChannel(channel);
    setIsModalOpen(true);
  };

  const openModalForDelete = (channel: Channel) => {
    setModalMode('delete');
    setEditingChannel(channel);
    setIsModalOpen(true);
  };

  const openModalForAdd = () => {
    setModalMode('add');
    setEditingChannel(undefined);
    setIsModalOpen(true);
  };

  // Handle adding/editing/deleting channels
  const handleChannelsUpdate = () => {
    setChannelsData(getChannels());
    // Reset state and close modal
    setSelectedChannels([]);
    setDestinationYear('');
    setActiveSwitches({});
    setIsModalOpen(false);
  };

  // Close modal handler
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Open/Close create workspace modal
  const openCreateWorkspace = () => {
    setWorkspaceError('');
    setWorkspaceName('');
    setIsCreateWsOpen(true);
  };

  const closeCreateWorkspace = () => {
    setIsCreateWsOpen(false);
    setWorkspaceName('');
    setWorkspaceError('');
  };

  // Submit create workspace
  const submitCreateWorkspace = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = workspaceName.trim();
    if (!trimmed) {
      setWorkspaceError('Workspace name is required');
      return;
    }
    const exists = getChannels().some(y => y.name.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      setWorkspaceError('A workspace with this name already exists');
      return;
    }
    addYearGroup(trimmed);
    const updated = getChannels();
    setChannelsData(updated);
    setSelectedYear(trimmed);
    closeCreateWorkspace();
  };

  return (
    <Fragment>
    <div className="m-10">
      <Header title={'Manage channels'} />

      {/* Workspace (Year Group) Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Workspace</label>
        <div className="flex items-center gap-3 flex-wrap">
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full sm:w-48 bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {channelsData.map((year: YearGroup) => (
              <option key={year.name} value={year.name}>{year.name}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={openCreateWorkspace}
            title="Create a new empty workspace"
            className="flex items-center gap-2 bg-gray-100 text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors focus:ring-2 focus:ring-gray-300"
          >
            New Workspace
          </button>
          <button
            type="button"
            onClick={openDeleteWorkspace}
            title="Delete the current workspace (only if empty)"
            className="flex items-center gap-2 bg-red-50 text-red-700 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors focus:ring-2 focus:ring-red-200"
          >
            Delete Workspace
          </button>
        </div>
      </div>

      {/* Search & Filters Row */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* Search Input */}
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search channels..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#220282] focus:border-transparent"
          />
        </div>

        {/* Filter Dropdowns */}
        <div className="flex gap-2 flex-wrap">
          <div className="relative">
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 focus:ring-2 focus:ring-blue-500"
            >
              {filterOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={permissionsFilter}
              onChange={(e) => setPermissionsFilter(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 focus:ring-2 focus:ring-[#220282]"
            >
              {permissionsOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={uploadDateFilter}
              onChange={(e) => setUploadDateFilter(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 focus:ring-2 focus:ring-[#220282]"
            >
              {uploadDateOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="flex gap-4 mb-4">
        {/* Create Channel Button - Always visible */}
        <button
          onClick={openModalForAdd}
          title="Create a new channel to selected year group"
          className="flex items-center gap-2 bg-[#220282] text-white px-4 py-2 rounded-lg hover:bg-[#1a1a6e] transition-colors focus:ring-2 focus:ring-[#220282] focus:ring-offset-2"
        >
          <FiPlus className="h-4 w-4" />
          Create Channel
        </button>

        {/* Add Selected Button - Only when channels are selected */}
        {selectedChannels.length > 0 && (
          <button
            onClick={() => {
              setModalMode('add');
              setIsModalOpen(true);
            }}
            title="Move selected channels to another year group"
            className="flex items-center gap-2 bg-[#220282] text-white px-4 py-2 rounded-lg hover:bg-[#1a1a6e] transition-colors focus:ring-2 focus:ring-[#220282] focus:ring-offset-2"
          >
            <FiPlus className="h-4 w-4" />
            Add Selected ({selectedChannels.length})
          </button>
        )}

        {/* Delete Selected Button - Only when channels are selected */}
        {selectedChannels.length > 0 && (
          <button
            onClick={() => {
              setModalMode('delete');
              setEditingChannel(undefined); // No specific channel for bulk delete
              setIsModalOpen(true);
            }}
            title="Delete all selected channels permanently"
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            <FiTrash2 className="h-4 w-4" />
            Delete Selected ({selectedChannels.length})
          </button>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-900">ID</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">CHANNEL NAME</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">MEMBERS</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">MESSAGES</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">DATE JOINED</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">PERMISSIONS</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {filteredChannels.map((channel) => (
              <tr key={channel.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4 text-gray-900">{channel.id}</td>
                <td className="py-4 px-4">
                  <div className="font-medium text-gray-900">{channel.channelName}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm text-gray-500">{channel.members}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm text-gray-500">{channel.messages}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm text-gray-500">{channel.dateJoined}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="text-sm font-medium text-gray-900">{channel.status}</div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex gap-2">
                    {/* Edit Button */}
                    <button
                      onClick={() => {
                        const channelData = selectedYearChannels.find(c => c.name === channel.channelName.replace('#', ''));
                        if (channelData) {
                          openModalForEdit(channelData);
                        }
                      }}
                      className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    >
                      <FiEdit2 className="h-4 w-4" />
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={() => {
                        const channelData = selectedYearChannels.find(c => c.name === channel.channelName.replace('#', ''));
                        if (channelData) {
                          openModalForDelete(channelData);
                        }
                      }}
                      className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>

                    {/* Select Toggle */}
                    <button
                      onClick={() => toggleSwitch(channel.id)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#220282] focus:ring-offset-2 ${
                        activeSwitches[channel.id]
                          ? 'bg-[#220282]'
                          : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-3 w-3 transform rounded-full bg-white shadow-sm transition-transform ${
                          activeSwitches[channel.id]
                            ? 'translate-x-5'
                            : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* No results */}
      {filteredChannels.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No channels found</p>
        </div>
      )}
    </div>

    {/* Create Workspace Modal */}
    <Dialog open={isCreateWsOpen} onClose={closeCreateWorkspace} className="relative z-50">
      <div className="fixed inset-0 bg-black bg-opacity-25" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-md w-full rounded-lg bg-white p-6 shadow-xl relative">
          <Dialog.Title className="text-lg font-semibold text-gray-900 mb-4 pr-12">Create New Workspace</Dialog.Title>
          <button
            onClick={closeCreateWorkspace}
            className="absolute top-3 right-3 z-10 p-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
            aria-label="Close"
            title="Close"
          >
            <FiX className="h-5 w-5" />
          </button>
          <form onSubmit={submitCreateWorkspace}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Workspace Name *</label>
              <input
                type="text"
                value={workspaceName}
                onChange={(e) => { setWorkspaceName(e.target.value); setWorkspaceError(''); }}
                placeholder="e.g. Year 4, Team Alpha"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#220282] focus:border-transparent"
                autoFocus
              />
              {workspaceError && (
                <p className="mt-2 text-sm text-red-600">{workspaceError}</p>
              )}
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={closeCreateWorkspace}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-[#220282] hover:bg-[#1a1a6e] rounded-lg transition-colors"
              >
                Create Workspace
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>

    {/* Delete Workspace Modal */}
    <Dialog open={isDeleteWsOpen} onClose={closeDeleteWorkspace} className="relative z-50">
      <div className="fixed inset-0 bg-black bg-opacity-25" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-md w-full rounded-lg bg-white p-6 shadow-xl relative">
          <Dialog.Title className="text-lg font-semibold text-gray-900 mb-4 pr-12">Delete Workspace</Dialog.Title>
          <button
            onClick={closeDeleteWorkspace}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
            aria-label="Close"
            title="Close"
          >
            <FiX className="h-4 w-4" />
          </button>
          <form onSubmit={submitDeleteWorkspace}>
            <p className="text-sm text-gray-600 mb-4">
              You are about to delete workspace <span className="font-semibold">{selectedYear || 'N/A'}</span>.
              This action is only allowed if the workspace has no channels.
            </p>
            {(() => {
              const ws = channelsData.find(y => y.name === selectedYear);
              const count = ws ? ws.channels.length : 0;
              return (
                <p className="text-sm mb-2">
                  Current channels in this workspace: <span className="font-medium">{count}</span>
                </p>
              );
            })()}
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Type "delete" to confirm</label>
              <input
                type="text"
                value={deleteWsConfirm}
                onChange={(e) => setDeleteWsConfirm(e.target.value)}
                placeholder="delete"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            {deleteWsError && <p className="text-sm text-red-600 mb-2">{deleteWsError}</p>}

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={closeDeleteWorkspace}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={deleteWsConfirm.toLowerCase() !== 'delete'}
                className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors ${
                  deleteWsConfirm.toLowerCase() === 'delete' ? 'bg-red-600 hover:bg-red-700' : 'bg-red-300 cursor-not-allowed'
                }`}
              >
                Delete Workspace
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>

    {/* Channels Modal */}
    <ChannelsModal
      isOpen={isModalOpen}
      onClose={closeModal}
      selectedChannels={selectedChannels}
      destinationYear={destinationYear}
      onDestinationYearChange={setDestinationYear}
      onChannelsUpdate={handleChannelsUpdate}
      mode={modalMode}
      editingChannel={editingChannel}
    />
    </Fragment>
  );
}