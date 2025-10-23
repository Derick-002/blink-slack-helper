import { useState, useEffect } from 'react';
import { Header } from "../Header";
import { FiSearch, FiChevronDown, FiFilter, FiFileText, FiEye, FiTrash2, FiChevronRight } from 'react-icons/fi';
import { getChannels } from '../../__mock__/channels';
import type { Channel, YearGroup } from '../../__mock__/channels';

type FileData = {
  name: string;
  type: string;
  date: string;
  uploader: string;
};

export function UploadsContent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [timeFilter, setTimeFilter] = useState('All time');
  const [fileTypeFilter, setFileTypeFilter] = useState('File type');
  const [uploadDateFilter, setUploadDateFilter] = useState('Upload date');
  const [channelsData] = useState<YearGroup[]>(getChannels());
  const [expandedYears, setExpandedYears] = useState<Record<string, boolean>>({});
  const [selectedChannel, setSelectedChannel] = useState<{ year: string; channel: Channel } | null>(null);
  const [searchResults, setSearchResults] = useState<Array<{year: string, channel: Channel}>>([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  // Initialize with all years collapsed and no channel selected
  useEffect(() => {
    // Start with all years collapsed
    const initialExpanded: Record<string, boolean> = {};
    channelsData.forEach(year => {
      initialExpanded[year.name] = false;
    });
    setExpandedYears(initialExpanded);
  }, [channelsData]);

  const toggleYear = (yearName: string) => {
    setExpandedYears(prev => {
      const newExpanded: Record<string, boolean> = {};
      // Close all other years, only open the clicked one
      channelsData.forEach(year => {
        newExpanded[year.name] = year.name === yearName ? !prev[year.name] : false;
      });
      return newExpanded;
    });
  };

  const selectChannel = (year: string, channel: Channel) => {
    setSelectedChannel({ year, channel });
    setShowSearchDropdown(false);
    setSearchTerm('');
    // Also expand the year group and highlight the channel in sidebar
    setExpandedYears(prev => ({
      ...prev,
      [year]: true
    }));
  };

  // Search functionality
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setSearchResults([]);
      setShowSearchDropdown(false);
      return;
    }

    const results: Array<{year: string, channel: Channel}> = [];
    channelsData.forEach(year => {
      year.channels.forEach(channel => {
        if (year.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            channel.name.toLowerCase().includes(searchTerm.toLowerCase())) {
          results.push({ year: year.name, channel });
        }
      });
    });

    setSearchResults(results);
    setShowSearchDropdown(results.length > 0);
  }, [searchTerm, channelsData]);

  // Get files from selected channel
  const files: FileData[] = selectedChannel?.channel.files || [];

  // Filter files based on search (only if channel is selected)
  const filteredFiles = searchTerm.trim() === '' ? files : files.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         file.uploader.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="m-10" onClick={() => setShowSearchDropdown(false)}>
      <Header title={'Manage Uploads'} />

      <div className="flex gap-6 mt-6">
        {/* Left Sidebar - Workspaces */}
        <div className="w-64 bg-white rounded-lg shadow-sm p-4 max-h-[calc(100vh-8rem)] overflow-y-auto">
          <h3 className="font-semibold text-gray-900 mb-4">Workspaces</h3>
          <div className="space-y-2">
            {channelsData.map((year) => (
              <div key={year.name}>
                {/* Year Group Header */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleYear(year.name);
                  }}
                  className="flex items-center gap-2 w-full text-left py-2 hover:bg-gray-50 rounded transition-colors"
                >
                  <FiChevronRight 
                    className={`h-4 w-4 transition-transform ${expandedYears[year.name] ? 'rotate-90' : ''}`}
                  />
                  <FiFileText className="h-4 w-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-900">{year.name}</span>
                </button>

                {/* Channels List */}
                {expandedYears[year.name] && (
                  <div className="ml-6 mt-1 space-y-1 max-h-64 overflow-y-auto year-scroll bg-gray-50 rounded-md p-2">
                    {year.channels.map((channel) => (
                      <button
                        key={channel.name}
                        onClick={(e) => {
                          e.stopPropagation();
                          selectChannel(year.name, channel);
                        }}
                        className={`flex items-center gap-2 w-full text-left py-1.5 px-2 text-sm rounded transition-colors ${
                          selectedChannel?.channel.name === channel.name && selectedChannel?.year === year.name
                            ? 'bg-white text-gray-900 font-medium shadow-sm'
                            : 'text-gray-600 hover:bg-white hover:shadow-sm'
                        }`}
                      >
                        <span className="flex-1">#{channel.name}</span>
                        {/* File count */}
                        {channel.files && channel.files.length > 0 && (
                          <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full font-medium">
                            {channel.files.length}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1">
          {/* Channel Info Header */}
          {selectedChannel ? (
            <div className="mb-6 cursor-pointer hover:bg-gray-50 p-4 rounded-lg transition-colors" onClick={() => {
              setSelectedChannel(null);
              // Also collapse all year groups back to initial state
              setExpandedYears(() => {
                const collapsed: Record<string, boolean> = {};
                channelsData.forEach(year => {
                  collapsed[year.name] = false;
                });
                return collapsed;
              });
            }}>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Files uploaded to&nbsp;
                <span className="text-[#220282] font-medium ">
                  {selectedChannel.year} → #{selectedChannel.channel.name}
                </span>
              </h1>
              <p className="text-sm text-gray-600">
                {selectedChannel.channel.status} channel • {filteredFiles.length} files
              </p>
            </div>
          ) : (
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Manage Uploads
              </h1>
              <p className="text-sm text-gray-600">
                Select a channel to view and manage uploaded files
              </p>
            </div>
          )}

          {/* Search & Filters Row */}
          <div className="flex gap-4 mb-6 relative">
            {/* Search Input */}
            <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search channels and workspaces..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#220282] focus:border-transparent"
              />

              {/* Search Results Dropdown */}
              {showSearchDropdown && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto year-scroll">
                  {searchResults.map((result, index) => (
                    <button
                      key={`${result.year}-${result.channel.name}-${index}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        selectChannel(result.year, result.channel);
                      }}
                      className="flex items-center gap-3 w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors"
                    >
                      <FiFileText className="h-4 w-4 text-gray-600" />
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{result.year} → #{result.channel.name}</div>
                        <div className="text-sm text-gray-500">{result.channel.status} channel</div>
                      </div>
                      {result.channel.files && result.channel.files.length > 0 && (
                        <span className="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full font-medium">
                          {result.channel.files.length}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Filter Button */}
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <FiFilter className="h-4 w-4 text-gray-600" />
              <span className="text-sm text-gray-700">Filter By</span>
            </button>

            {/* Filter Dropdowns */}
            <div className="flex gap-2">
              <div className="relative">
                <select
                  value={timeFilter}
                  onChange={(e) => setTimeFilter(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:ring-2 focus:ring-[#220282]"
                >
                  <option>All time</option>
                  <option>Today</option>
                  <option>This week</option>
                  <option>This month</option>
                </select>
                <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={fileTypeFilter}
                  onChange={(e) => setFileTypeFilter(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:ring-2 focus:ring-[#220282]"
                >
                  <option>File type</option>
                  <option>PDF</option>
                  <option>DOCX</option>
                  <option>XLSX</option>
                </select>
                <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>

              <div className="relative">
                <select
                  value={uploadDateFilter}
                  onChange={(e) => setUploadDateFilter(e.target.value)}
                  className="appearance-none bg-white border border-gray-300 rounded-lg px-3 py-2 pr-8 text-sm focus:ring-2 focus:ring-[#220282]"
                >
                  <option>Upload date</option>
                  <option>Newest first</option>
                  <option>Oldest first</option>
                </select>
                <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Files Table or Empty State */}
          {!selectedChannel ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="flex justify-center mb-4">
                <FiFileText className="h-16 w-16 text-gray-300" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Select a channel to view files
              </h3>
              <p className="text-sm text-gray-500">
                Choose a channel from the sidebar to see uploaded files
              </p>
            </div>
          ) : filteredFiles.length > 0 ? (
            <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="text-left py-3 px-4 font-medium text-sm text-gray-700">File name</th>
                    <th className="text-left py-3 px-4 font-medium text-sm text-gray-700">Uploader</th>
                    <th className="text-left py-3 px-4 font-medium text-sm text-gray-700">Upload type</th>
                    <th className="text-left py-3 px-4 font-medium text-sm text-gray-700">Upload date</th>
                    <th className="text-left py-3 px-4 font-medium text-sm text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFiles.map((file, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="text-sm text-gray-900">{file.name}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm text-gray-600">{file.uploader}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm text-gray-600">{file.type}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm text-gray-600">{file.date}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          {/* View Button */}
                          <button
                            className="p-1.5 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded transition-colors"
                            title="View file"
                          >
                            <FiEye className="h-4 w-4" />
                          </button>

                          {/* Delete Button */}
                          <button
                            className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Delete file"
                          >
                            <FiTrash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <div className="flex justify-center mb-4">
                <FiFileText className="h-16 w-16 text-gray-300" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No file uploaded yet in this channel
              </h3>
              <p className="text-sm text-gray-500">
                Files uploaded here will appear in this list
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
