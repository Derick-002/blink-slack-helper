export interface Channel {
  name: string;
  status: 'Public' | 'Private' | 'Restricted';
  description?: string;
  files?: {name: string, type: string, date: string, uploader: string}[];
}

export interface YearGroup {
  name: string;
  channels: Channel[];
}

// Mutable channels data for state management
let mutableChannels: YearGroup[] = [
  {
    name: 'Year 1',
    channels: [
      { 
        name: 'general', status: 'Public',
        files: [
          {
            name: 'file1',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          },
          {
            name: 'file2',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          }
        ] 
      },
      { name: 'social', status: 'Public', },
      { name: 'young devs', status: 'Public', },
      { name: 'projects', status: 'Private', },
      { name: 'help', status: 'Public', },
      { name: 'random', status: 'Public' },
      { 
        name: 'announcements', status: 'Public',
        files: [
          {
            name: 'file1',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          },
          {
            name: 'file2',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          }
        ]
      },
      { 
        name: 'events', status: 'Public',
        files: [
          {
            name: 'file1',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          },
          {
            name: 'file2',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          }
        ]
      },
      { name: 'study-group', status: 'Private' },
      { name: 'resources', status: 'Public' },
      { name: 'fun', status: 'Public' },
      { name: 'team-up', status: 'Private' },
    ],
  },
  {
    name: 'Year 2',
    channels: [
      { 
        name: 'general', status: 'Public',
        files: [
          {
            name: 'file1',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          },
          {
            name: 'file2',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          }
        ] 
      },
      { name: 'assignments', status: 'Private' },
      { name: 'solve-this', status: 'Private' },
      { name: 'social', status: 'Public' },
      { name: 'projects', status: 'Private' },
      { name: 'career', status: 'Public' },
      {
        name: 'research', status: 'Restricted',
        files: [
          {
            name: 'file1',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          },
          {
            name: 'file2',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          }
        ]
      },
      { name: 'events', status: 'Public' },
      { name: 'study-group', status: 'Private' },
      { 
        name: 'resources', status: 'Public',
        files: [
          {
            name: 'file1',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          },
          {
            name: 'file2',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          },
          {
            name: 'file3',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          }
        ]
      },
      { name: 'feedback', status: 'Public' },
      { name: 'tech-talks', status: 'Public' },
    ],
  },
  {
    name: 'Year 3',
    channels: [
      { 
        name: 'general', status: 'Public',
        files: [
          {
            name: 'file1',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          },
          {
            name: 'file2',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          }
        ] 
      },
      { name: 'courses-related-stuff', status: 'Private' },
      { name: 'assignment', status: 'Private' },
      { name: 'young devs', status: 'Public' },
      { 
        name: 'research', status: 'Restricted',
        files: [
          {
            name: 'file1',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          },
          {
            name: 'file2',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          }
        ]
      },
      { 
        name: 'internships', status: 'Restricted',
        files: [
          {
            name: 'file1',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          },
          {
            name: 'file2',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          }
        ]
      },
      { name: 'career', status: 'Public' },
      { name: 'projects', status: 'Private' },
      { 
        name: 'resources', status: 'Public',
        files: [
          {
            name: 'file1',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          },
          {
            name: 'file2',
            type: 'pdf',
            date: '2023-01-01',
            uploader: 'John Doe'
          }
        ]
      },
      { name: 'study-group', status: 'Private' },
      { name: 'events', status: 'Public' },
      { name: 'networking', status: 'Public' },
    ],
  },
];

// Export immutable version for initial data
export const channels: YearGroup[] = JSON.parse(JSON.stringify(mutableChannels));

// Functions to manage channels data
export const getChannels = (): YearGroup[] => {
  return JSON.parse(JSON.stringify(mutableChannels));
};

export const addChannelToYear = (yearName: string, channel: Channel): void => {
  const yearIndex = mutableChannels.findIndex(year => year.name === yearName);
  if (yearIndex !== -1) {
    mutableChannels[yearIndex].channels.push(channel);
  }
};

export const updateChannel = (yearName: string, oldChannelName: string, updatedChannel: Channel): void => {
  const yearIndex = mutableChannels.findIndex(year => year.name === yearName);
  if (yearIndex !== -1) {
    const channelIndex = mutableChannels[yearIndex].channels.findIndex(c => c.name === oldChannelName);
    if (channelIndex !== -1) {
      mutableChannels[yearIndex].channels[channelIndex] = updatedChannel;
    }
  }
};

export const deleteChannel = (yearName: string, channelName: string): void => {
  const yearIndex = mutableChannels.findIndex(year => year.name === yearName);
  if (yearIndex !== -1) {
    mutableChannels[yearIndex].channels = mutableChannels[yearIndex].channels.filter(c => c.name !== channelName);
  }
};

export const deleteChannels = (channelsToDelete: Channel[]): void => {
  channelsToDelete.forEach(channel => {
    const yearIndex = mutableChannels.findIndex(year => year.channels.some(c => c.name === channel.name));
    if (yearIndex !== -1) {
      mutableChannels[yearIndex].channels = mutableChannels[yearIndex].channels.filter(c => c.name !== channel.name);
    }
  });
};

export const moveChannelsToYear = (fromYearName: string, toYearName: string, channelsToMove: Channel[]): void => {
  // Remove channels from source year
  const fromYearIndex = mutableChannels.findIndex(year => year.name === fromYearName);
  if (fromYearIndex !== -1) {
    mutableChannels[fromYearIndex].channels = mutableChannels[fromYearIndex].channels.filter(
      channel => !channelsToMove.some(moveChannel => moveChannel.name === channel.name)
    );
  }

  // Add channels to destination year
  const toYearIndex = mutableChannels.findIndex(year => year.name === toYearName);
  if (toYearIndex !== -1) {
    mutableChannels[toYearIndex].channels.push(...channelsToMove);
  }
};

// Create a new empty workspace (year group)
export const addYearGroup = (yearName: string): void => {
  const exists = mutableChannels.some(year => year.name.toLowerCase() === yearName.toLowerCase());
  if (!exists && yearName.trim()) {
    mutableChannels.push({ name: yearName.trim(), channels: [] });
  }
};

// Remove an existing workspace (year group) only if it has no channels
export const removeYearGroup = (yearName: string): boolean => {
  const idx = mutableChannels.findIndex(y => y.name === yearName);
  if (idx === -1) return false;
  if (mutableChannels[idx].channels.length > 0) return false;
  mutableChannels.splice(idx, 1);
  return true;
};
