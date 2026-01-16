import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import DataTable from '../components/DataTable';
import { Plus, Calendar, Users, FileText, Search } from 'lucide-react';

interface Meeting {
  id: string;
  title: string;
  client: string;
  participants: string[];
  teams: string[];
  section: string;
  subsection: string;
  date: string;
  duration: string;
  status: 'completed' | 'processing' | 'pending';
  hasAudio: boolean;
  audioUrl?: string;
  transcriptionStatus?: 'pending' | 'processing' | 'completed' | 'failed';
}

// Mock data
const mockMeetings: Meeting[] = [
  {
    id: 'MTG-001',
    title: 'Initial VOC Discussion with Tesla',
    client: 'Tesla',
    participants: ['John Smith', 'Sarah Chen', 'Mike Johnson'],
    teams: ['Engineering', 'Quality'],
    section: 'Section 1',
    subsection: 'S1-01 Voice of Customer (VOC)',
    date: '2026-01-10',
    duration: '45 min',
    status: 'completed',
    hasAudio: true,
    audioUrl: '/meetings/mtg-001.mp3',
    transcriptionStatus: 'completed'
  },
  {
    id: 'MTG-002',
    title: 'QFD Matrix Review',
    client: 'Tesla',
    participants: ['Sarah Chen', 'David Lee'],
    teams: ['Engineering'],
    section: 'Section 1',
    subsection: 'S1-06 QFD (House of Quality)',
    date: '2026-01-12',
    duration: '30 min',
    status: 'completed',
    hasAudio: true,
    audioUrl: '/meetings/mtg-002.mp3',
    transcriptionStatus: 'processing'
  },
  {
    id: 'MTG-003',
    title: 'Design Requirements Discussion',
    client: 'Tesla',
    participants: ['John Smith', 'Emily Wang'],
    teams: ['Engineering', 'Design'],
    section: 'Section 2',
    subsection: 'S2-01 Design FMEA (DFMEA)',
    date: '2026-01-13',
    duration: '60 min',
    status: 'pending',
    hasAudio: false,
    transcriptionStatus: 'pending'
  },
  {
    id: 'MTG-004',
    title: 'Benchmarking Analysis Review',
    client: 'Tesla',
    participants: ['Alex Kumar', 'Sarah Chen', 'Tom Wilson'],
    teams: ['Engineering', 'Research'],
    section: 'Section 1',
    subsection: 'S1-03 Benchmarking',
    date: '2026-01-08',
    duration: '50 min',
    status: 'completed',
    hasAudio: true,
    audioUrl: '/meetings/mtg-004.mp3',
    transcriptionStatus: 'completed'
  },
  {
    id: 'MTG-005',
    title: 'Reliability Testing Requirements',
    client: 'Tesla',
    participants: ['Mike Johnson', 'Rachel Park'],
    teams: ['Quality', 'Testing'],
    section: 'Section 1',
    subsection: 'S1-05 Reliability Studies',
    date: '2026-01-09',
    duration: '40 min',
    status: 'completed',
    hasAudio: true,
    audioUrl: '/meetings/mtg-005.mp3',
    transcriptionStatus: 'completed'
  },
  {
    id: 'MTG-006',
    title: 'Prototype Control Plan Discussion',
    client: 'Tesla',
    participants: ['Emily Wang', 'David Lee', 'Chris Brown'],
    teams: ['Engineering', 'Quality', 'Manufacturing'],
    section: 'Section 2',
    subsection: 'S2-05 Prototype Control Plan',
    date: '2026-01-11',
    duration: '55 min',
    status: 'completed',
    hasAudio: true,
    audioUrl: '/meetings/mtg-006.mp3',
    transcriptionStatus: 'completed'
  },
  {
    id: 'MTG-007',
    title: 'Engineering Specifications Review',
    client: 'Tesla',
    participants: ['John Smith', 'Sarah Chen'],
    teams: ['Engineering'],
    section: 'Section 2',
    subsection: 'S2-07 Engineering Specifications',
    date: '2026-01-12',
    duration: '35 min',
    status: 'processing',
    hasAudio: true,
    audioUrl: '/meetings/mtg-007.mp3',
    transcriptionStatus: 'processing'
  },
  {
    id: 'MTG-008',
    title: 'Process Flow Chart Walkthrough',
    client: 'Tesla',
    participants: ['Tom Wilson', 'Rachel Park', 'Alex Kumar'],
    teams: ['Manufacturing', 'Quality'],
    section: 'Section 3',
    subsection: 'S3-03 Process Flow Chart',
    date: '2026-01-13',
    duration: '65 min',
    status: 'processing',
    hasAudio: true,
    audioUrl: '/meetings/mtg-008.mp3',
    transcriptionStatus: 'processing'
  },
  {
    id: 'MTG-009',
    title: 'PFMEA Kickoff Meeting',
    client: 'Tesla',
    participants: ['Mike Johnson', 'Emily Wang', 'David Lee', 'Chris Brown'],
    teams: ['Engineering', 'Quality', 'Manufacturing'],
    section: 'Section 3',
    subsection: 'S3-06 Process FMEA (PFMEA)',
    date: '2026-01-14',
    duration: '90 min',
    status: 'pending',
    hasAudio: false,
    transcriptionStatus: 'pending'
  },
  {
    id: 'MTG-010',
    title: 'Material Specifications Clarification',
    client: 'Tesla',
    participants: ['Sarah Chen', 'John Smith'],
    teams: ['Engineering', 'Procurement'],
    section: 'Section 2',
    subsection: 'S2-08 Material Specifications',
    date: '2026-01-11',
    duration: '25 min',
    status: 'completed',
    hasAudio: true,
    audioUrl: '/meetings/mtg-010.mp3',
    transcriptionStatus: 'completed'
  },
  {
    id: 'MTG-011',
    title: 'Gate 1 Review Preparation',
    client: 'Tesla',
    participants: ['John Smith', 'Sarah Chen', 'Mike Johnson', 'Emily Wang', 'David Lee'],
    teams: ['Engineering', 'Quality', 'Management'],
    section: 'Section 1',
    subsection: 'S1-13 Gate 1 Review & Approvals',
    date: '2026-01-07',
    duration: '120 min',
    status: 'completed',
    hasAudio: true,
    audioUrl: '/meetings/mtg-011.mp3',
    transcriptionStatus: 'completed'
  },
  {
    id: 'MTG-012',
    title: 'Floor Plan Layout Discussion',
    client: 'Tesla',
    participants: ['Tom Wilson', 'Chris Brown', 'Rachel Park'],
    teams: ['Manufacturing', 'Facilities'],
    section: 'Section 3',
    subsection: 'S3-04 Floor Plan Layout',
    date: '2026-01-14',
    duration: '45 min',
    status: 'pending',
    hasAudio: false,
    transcriptionStatus: 'pending'
  }
];

const Meetings = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [meetings] = useState<Meeting[]>(mockMeetings);

  const filteredMeetings = meetings.filter((meeting) => {
    const matchesSearch =
      meeting.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meeting.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meeting.section.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = filterStatus === 'all' || meeting.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      header: 'Meeting Title',
      accessor: (meeting: Meeting) => (
        <div>
          <div className="font-medium text-gray-900">{meeting.title}</div>
          <div className="text-xs text-gray-500">{meeting.id}</div>
        </div>
      )
    },
    {
      header: 'Client',
      accessor: (meeting: Meeting) => (
        <div className="text-sm text-gray-900">{meeting.client}</div>
      )
    },
    {
      header: 'APQP Section',
      accessor: (meeting: Meeting) => (
        <div>
          <div className="text-sm font-medium text-gray-900">{meeting.section}</div>
          <div className="text-xs text-gray-600">{meeting.subsection}</div>
        </div>
      )
    },
    {
      header: 'Date',
      accessor: (meeting: Meeting) => (
        <div>
          <div className="text-sm text-gray-900">{new Date(meeting.date).toLocaleDateString()}</div>
          <div className="text-xs text-gray-500">{meeting.duration}</div>
        </div>
      )
    },
    {
      header: 'Participants',
      accessor: (meeting: Meeting) => (
        <div className="text-sm text-gray-600">
          {meeting.participants.length} people
        </div>
      )
    },
    {
      header: 'Status',
      accessor: (meeting: Meeting) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          meeting.status === 'completed'
            ? 'bg-green-100 text-green-700'
            : meeting.status === 'processing'
            ? 'bg-blue-100 text-blue-700'
            : 'bg-gray-100 text-gray-700'
        }`}>
          {meeting.status === 'completed' ? 'Completed' :
           meeting.status === 'processing' ? 'Processing' : 'Pending'}
        </span>
      )
    },
    {
      header: 'Actions',
      accessor: (meeting: Meeting) => (
        <div className="flex gap-2">
          <Link to={`/meetings/${meeting.id}`}>
            <Button variant="outline" size="sm">View</Button>
          </Link>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Meetings"
        description="Record and manage client discussions linked to APQP sections"
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Meetings</p>
                <p className="text-2xl font-semibold text-gray-900">{meetings.length}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Calendar className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {meetings.filter(m => m.status === 'completed').length}
                </p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Users className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Processing</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {meetings.filter(m => m.status === 'processing').length}
                </p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <FileText className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {meetings.filter(m => m.status === 'pending').length}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters and Actions */}
        <Card>
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div className="flex-1 w-full md:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search meetings, clients, or sections..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="processing">Processing</option>
                <option value="pending">Pending</option>
              </select>

              <Link to="/meetings/new" className="flex-1 md:flex-initial">
                <Button className="w-full">
                  <Plus className="w-4 h-4" />
                  New Meeting
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        {/* Meetings Table */}
        <Card title={`Meetings (${filteredMeetings.length})`}>
          {filteredMeetings.length > 0 ? (
            <DataTable
              columns={columns}
              data={filteredMeetings}
            />
          ) : (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No meetings found</p>
              <p className="text-sm text-gray-500 mt-2">
                {searchQuery || filterStatus !== 'all'
                  ? 'Try adjusting your filters'
                  : 'Create your first meeting to get started'}
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Meetings;
