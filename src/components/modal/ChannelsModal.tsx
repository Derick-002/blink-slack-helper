import { Dialog } from '@headlessui/react';
import { useState, useEffect } from 'react';
import { FiX, FiTrash2 } from 'react-icons/fi';
import { channels as channelsData, addChannelToYear, moveChannelsToYear, getChannels, updateChannel, deleteChannels } from '../../__mock__/channels';
import type { Channel } from '../../__mock__/channels';

type ModalMode = 'add' | 'edit' | 'delete';

interface ChannelsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedChannels: Channel[];
  destinationYear: string;
  onDestinationYearChange: (year: string) => void;
  onChannelsUpdate: () => void;
  mode: ModalMode;
  editingChannel?: Channel;
}

export function ChannelsModal({
  isOpen,
  onClose,
  selectedChannels,
  destinationYear,
  onDestinationYearChange,
  onChannelsUpdate,
  mode,
  editingChannel,
}: ChannelsModalProps) {
  const [channelName, setChannelName] = useState('');
  const [channelDescription, setChannelDescription] = useState('');
  const [channelStatus, setChannelStatus] = useState<'Public' | 'Private' | 'Restricted'>('Public');
  const [deleteConfirmation, setDeleteConfirmation] = useState('');

  const isAddingSelected = selectedChannels.length > 0;
  const isDeleting = mode === 'delete';
  const isEditing = mode === 'edit';

  useEffect(() => {
    if (isEditing && editingChannel) {
      setChannelName(editingChannel.name);
      setChannelDescription(editingChannel.description || '');
      setChannelStatus(editingChannel.status);
    } else {
      setChannelName('');
      setChannelDescription('');
      setChannelStatus('Public');
    }
    setDeleteConfirmation('');
  }, [mode, editingChannel, isEditing]);

  const handleClose = () => {
    setChannelName('');
    setChannelDescription('');
    setChannelStatus('Public');
    setDeleteConfirmation('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isDeleting) {
      if (deleteConfirmation.toLowerCase() === 'delete') {
        // Handle delete logic
        if (editingChannel) {
          // Delete single channel
          deleteChannels([editingChannel]);
        } else if (selectedChannels.length > 0) {
          // Delete multiple selected channels
          deleteChannels(selectedChannels);
        }
        onChannelsUpdate();
        handleClose();

        // TODO: Show success message through toasts
      }
      return;
    }

    if (isEditing && editingChannel) {
      // Handle edit logic - update the channel
      const currentChannels = getChannels();
      let foundYearIndex = -1;
      let foundChannelIndex = -1;

      // Find the channel across all years
      for (let yearIndex = 0; yearIndex < currentChannels.length; yearIndex++) {
        const channelIndex = currentChannels[yearIndex].channels.findIndex(c => c.name === editingChannel.name);
        if (channelIndex !== -1) {
          foundYearIndex = yearIndex;
          foundChannelIndex = channelIndex;
          break;
        }
      }

      if (foundYearIndex !== -1 && foundChannelIndex !== -1) {
        updateChannel(currentChannels[foundYearIndex].name, editingChannel.name, {
          name: channelName.trim(),
          description: channelDescription.trim(),
          status: channelStatus,
        });
      }
    } else if (isAddingSelected) {
      // Add selected channels to destination year
      if (selectedChannels.length > 0 && destinationYear) {
        moveChannelsToYear('Year 1', destinationYear, selectedChannels);
      }
    } else {
      // Create new channel
      if (channelName.trim()) {
        addChannelToYear('Year 1', {
          name: channelName.trim(),
          description: channelDescription.trim(),
          status: channelStatus,
        });
      }
    }

    onChannelsUpdate();
    handleClose();

    // TODO: Show success message through toasts
  };

  const getModalTitle = () => {
    switch (mode) {
      case 'edit':
        return 'Edit Channel';
      case 'delete':
        return 'Delete Channel';
      default:
        return isAddingSelected ? 'Add Selected Channels' : 'Create New Channel';
    }
  };

  const getButtonText = () => {
    switch (mode) {
      case 'edit':
        return 'Save Changes';
      case 'delete':
        return 'Delete Channel';
      default:
        return isAddingSelected ? 'Add Channels' : 'Create Channel';
    }
  };

  const isSubmitDisabled = () => {
    if (isDeleting) {
      return deleteConfirmation.toLowerCase() !== 'delete';
    }
    if (isEditing) {
      return !channelName.trim();
    }
    if (isAddingSelected) {
      return !destinationYear || selectedChannels.length === 0;
    }
    return !channelName.trim();
  };

  return (
    <Dialog open={isOpen} onClose={handleClose} className="relative z-50">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black bg-opacity-25" />

      {/* Modal container */}
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-4xl rounded-lg bg-white p-10 shadow-xl relative">
          <Dialog.Title className="text-2xl font-semibold text-gray-900 mb-8 pr-10">
            {getModalTitle()}
          </Dialog.Title>

          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-10 right-10 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#220282] focus:ring-offset-2"
          >
            <FiX className="h-5 w-5" />
          </button>

          <form onSubmit={handleSubmit}>
            {isDeleting ? (
              // Delete confirmation
              <div className="space-y-6 mb-8">
                <div className="text-center">
                  <FiTrash2 className="h-16 w-16 text-red-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {selectedChannels.length > 0
                      ? `Delete ${selectedChannels.length} channels?`
                      : `Delete "${editingChannel?.name}" channel?`
                    }
                  </h3>
                  <p className="text-gray-600 mb-6">
                    This action cannot be undone. Type <strong>delete</strong> below to confirm.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type "delete" to confirm
                  </label>
                  <input
                    type="text"
                    value={deleteConfirmation}
                    onChange={(e) => setDeleteConfirmation(e.target.value)}
                    placeholder="delete"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div>
            ) : isEditing && editingChannel ? (
              // Edit form
              <div className="space-y-8 mb-8">
                {/* Channel Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Channel Name *
                  </label>
                  <input
                    type="text"
                    value={channelName}
                    onChange={(e) => setChannelName(e.target.value)}
                    placeholder="Enter channel name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#220282] focus:border-transparent"
                    required
                  />
                </div>

                {/* Channel Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={channelDescription}
                    onChange={(e) => setChannelDescription(e.target.value)}
                    placeholder="Enter channel description (optional)"
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#220282] focus:border-transparent resize-none"
                  />
                </div>

                {/* Channel Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Channel Status
                  </label>
                  <div className="flex gap-4">
                    {(['Public', 'Private', 'Restricted'] as const).map((status) => (
                      <label key={status} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          value={status}
                          checked={channelStatus === status}
                          onChange={(e) => setChannelStatus(e.target.value as typeof channelStatus)}
                          className="text-[#220282] focus:ring-[#220282]"
                        />
                        <span className="text-sm">
                          {status}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            ) : isAddingSelected ? (
              // Show selected channels list
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-3">
                  You have selected {selectedChannels.length} channel(s) to add:
                </p>
                <div className="max-h-48 overflow-y-auto">
                  {selectedChannels.map((channel) => (
                    <div key={channel.name} className="flex items-center justify-between py-1">
                      <span className="text-sm font-medium text-gray-900">#{channel.name}</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-800">
                        {channel.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              // Create new channel form
              <div className="space-y-8 mb-8">
                {/* Channel Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Channel Name *
                  </label>
                  <input
                    type="text"
                    value={channelName}
                    onChange={(e) => setChannelName(e.target.value)}
                    placeholder="Enter channel name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#220282] focus:border-transparent"
                    required
                  />
                </div>

                {/* Channel Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={channelDescription}
                    onChange={(e) => setChannelDescription(e.target.value)}
                    placeholder="Enter channel description (optional)"
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#220282] focus:border-transparent resize-none"
                  />
                </div>

                {/* Channel Status */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Channel Status
                  </label>
                  <div className="flex gap-4">
                    {(['Public', 'Private', 'Restricted'] as const).map((status) => (
                      <label key={status} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          value={status}
                          checked={channelStatus === status}
                          onChange={(e) => setChannelStatus(e.target.value as typeof channelStatus)}
                          className="text-[#220282] focus:ring-[#220282]"
                        />
                        <span className="text-sm">
                          {status}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Destination selection - only for adding selected channels, not for deleting */}
            {isAddingSelected && !isDeleting && (
              <div className="mb-10">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Add to which year group?
                </label>
                <select
                  value={destinationYear}
                  onChange={(e) => onDestinationYearChange(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-[#220282] focus:border-transparent"
                >
                  <option value="" disabled>Select a year group</option>
                  {channelsData.map((year) => (
                    <option key={year.name} value={year.name}>
                      {year.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex gap-6 justify-end pt-6">
              <button
                type="button"
                onClick={handleClose}
                className="px-8 py-3 text-base font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitDisabled()}
                className={`px-8 py-3 text-base font-medium rounded-lg transition-colors ${
                  isDeleting
                    ? 'bg-red-600 hover:bg-red-700 text-white disabled:opacity-50 disabled:cursor-not-allowed'
                    : 'bg-[#220282] hover:bg-[#1a1a6e] text-white disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                {getButtonText()}
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
