import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { Inbox as InboxIcon, AlertCircle, Sparkles, CheckCircle, X, ChevronDown, ChevronUp, Clock } from 'lucide-react';

interface InboxItem {
  id: string;
  meetingId: string;
  meetingTitle: string;
  extractedContent: string;
  suggestedSection: string;
  suggestedSubsection: string;
  confidence: 'high' | 'medium' | 'low';
  timestamp: string;
  status: 'pending' | 'approved' | 'rejected';
  keyPoints?: string[];
}

const mockInboxItems: InboxItem[] = [
  {
    id: 'INBOX-001',
    meetingId: 'MTG-001',
    meetingTitle: 'Initial VOC Discussion with Tesla',
    extractedContent: 'Customer requires operating temperature range of -40°C to 85°C for the battery thermal management system. Must maintain ±2°C temperature uniformity across all battery cells. Peak cooling capacity requirement is 7kW during fast charging scenarios.',
    suggestedSection: 'Section 1',
    suggestedSubsection: 'S1-01 Voice of Customer (VOC)',
    confidence: 'high',
    timestamp: '2026-01-10T14:30:00',
    status: 'pending',
    keyPoints: [
      'Operating temp: -40°C to 85°C',
      'Temperature uniformity: ±2°C',
      'Peak cooling: 7kW'
    ]
  },
  {
    id: 'INBOX-002',
    meetingId: 'MTG-004',
    meetingTitle: 'Benchmarking Analysis Review',
    extractedContent: 'Competitor analysis shows BMW iX uses liquid cooling with glycol mixture achieving 0.15 K/W thermal resistance. Audi e-tron GT system weighs 12.5kg and uses aluminum cold plates. Tesla Model 3 system demonstrates best-in-class efficiency at 95% heat transfer.',
    suggestedSection: 'Section 1',
    suggestedSubsection: 'S1-03 Benchmarking',
    confidence: 'high',
    timestamp: '2026-01-08T16:45:00',
    status: 'pending',
    keyPoints: [
      'BMW iX: 0.15 K/W thermal resistance',
      'Audi e-tron GT: 12.5kg weight',
      'Tesla Model 3: 95% heat transfer efficiency'
    ]
  },
  {
    id: 'INBOX-003',
    meetingId: 'MTG-005',
    meetingTitle: 'Reliability Testing Requirements',
    extractedContent: 'Reliability testing must include 10,000 thermal cycles between -40°C and 85°C. Vibration testing per ISO 16750-3 specification. Salt spray testing for 1,000 hours. Expected MTBF of 150,000 hours under normal operating conditions.',
    suggestedSection: 'Section 1',
    suggestedSubsection: 'S1-05 Reliability Studies',
    confidence: 'high',
    timestamp: '2026-01-09T11:20:00',
    status: 'pending',
    keyPoints: [
      '10,000 thermal cycles testing',
      'Vibration per ISO 16750-3',
      '1,000hr salt spray test',
      'MTBF: 150,000 hours'
    ]
  },
  {
    id: 'INBOX-004',
    meetingId: 'MTG-006',
    meetingTitle: 'Prototype Control Plan Discussion',
    extractedContent: 'First prototype phase requires 10 units for validation testing. Critical control characteristics: coolant flow rate (8-12 L/min), pressure drop (<50 kPa), and thermal response time (<30 seconds). Inspection frequency: 100% for first 50 units, then transition to sampling plan.',
    suggestedSection: 'Section 2',
    suggestedSubsection: 'S2-05 Prototype Control Plan',
    confidence: 'high',
    timestamp: '2026-01-11T13:15:00',
    status: 'approved',
    keyPoints: [
      '10 prototype units required',
      'Flow rate: 8-12 L/min',
      'Pressure drop: <50 kPa',
      'Response time: <30 sec'
    ]
  },
  {
    id: 'INBOX-005',
    meetingId: 'MTG-010',
    meetingTitle: 'Material Specifications Clarification',
    extractedContent: 'Aluminum alloy 6061-T6 selected for cold plates due to excellent thermal conductivity (167 W/m·K) and corrosion resistance. Coolant hoses must be EPDM rubber rated for -40°C to 125°C. All O-rings specification: Viton FKM with 90 Shore A hardness.',
    suggestedSection: 'Section 2',
    suggestedSubsection: 'S2-08 Material Specifications',
    confidence: 'high',
    timestamp: '2026-01-11T10:05:00',
    status: 'pending',
    keyPoints: [
      'Cold plates: AL 6061-T6 (167 W/m·K)',
      'Hoses: EPDM (-40°C to 125°C)',
      'O-rings: Viton FKM 90A'
    ]
  },
  {
    id: 'INBOX-006',
    meetingId: 'MTG-002',
    meetingTitle: 'QFD Matrix Review',
    extractedContent: 'QFD analysis reveals top customer priorities: thermal performance (weight 9), system weight reduction (weight 7), and cost optimization (weight 6). Engineering characteristics mapped: heat transfer coefficient, system mass, and component count. Strong correlation identified between aluminum thickness and both performance and weight.',
    suggestedSection: 'Section 1',
    suggestedSubsection: 'S1-06 QFD (House of Quality)',
    confidence: 'medium',
    timestamp: '2026-01-12T15:30:00',
    status: 'pending',
    keyPoints: [
      'Top priority: thermal performance (9)',
      'Weight reduction priority: 7',
      'Cost optimization: 6',
      'Strong correlation: AL thickness vs performance'
    ]
  }
];

const Inbox = () => {
  const [inboxItems, setInboxItems] = useState<InboxItem[]>(mockInboxItems);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected'>('pending');

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const handleApprove = (id: string) => {
    setInboxItems(items =>
      items.map(item =>
        item.id === id ? { ...item, status: 'approved' as const } : item
      )
    );
  };

  const handleReject = (id: string) => {
    setInboxItems(items =>
      items.map(item =>
        item.id === id ? { ...item, status: 'rejected' as const } : item
      )
    );
  };

  const pendingItems = inboxItems.filter(item => item.status === 'pending');
  const approvedItems = inboxItems.filter(item => item.status === 'approved');
  const rejectedItems = inboxItems.filter(item => item.status === 'rejected');

  const currentItems = activeTab === 'pending' ? pendingItems : activeTab === 'approved' ? approvedItems : rejectedItems;
  const getConfidenceBadge = (confidence: string) => {
    const colors = {
      high: 'bg-green-100 text-green-700',
      medium: 'bg-yellow-100 text-yellow-700',
      low: 'bg-red-100 text-red-700'
    };
    return colors[confidence as keyof typeof colors] || colors.medium;
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Inbox"
        description="Review AI-suggested section assignments from meeting transcriptions"
        badge="Demo Mode"
        badgeColor="blue"
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending Review</p>
                <p className="text-2xl font-semibold text-gray-900">{pendingItems.length}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-2xl font-semibold text-gray-900">{approvedItems.length}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <X className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Rejected</p>
                <p className="text-2xl font-semibold text-gray-900">{rejectedItems.length}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Info Banner */}
        <Card>
          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
            <Sparkles className="w-5 h-5 text-blue-600 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900 mb-1">AI-Powered Demo</h4>
              <p className="text-sm text-gray-600">
                This is a demonstration of how AI transcription will work. Below are sample suggestions
                extracted from meeting recordings. In production, these will be automatically generated
                from audio transcriptions.
              </p>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <Card>
          <div className="border-b border-gray-200">
            <div className="flex gap-4">
              <button
                onClick={() => setActiveTab('pending')}
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'pending'
                    ? 'border-yellow-500 text-yellow-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>Pending Review</span>
                  <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">
                    {pendingItems.length}
                  </span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('approved')}
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'approved'
                    ? 'border-green-500 text-green-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Approved</span>
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    {approvedItems.length}
                  </span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('rejected')}
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                  activeTab === 'rejected'
                    ? 'border-red-500 text-red-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <X className="w-4 h-4" />
                  <span>Rejected</span>
                  <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                    {rejectedItems.length}
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {currentItems.length > 0 ? (
              <div className="space-y-4">
                {currentItems.map((item) => (
                  <InboxItemCard
                    key={item.id}
                    item={item}
                    isExpanded={expandedItems.has(item.id)}
                    onToggleExpand={() => toggleExpanded(item.id)}
                    onApprove={activeTab === 'pending' ? () => handleApprove(item.id) : undefined}
                    onReject={activeTab === 'pending' ? () => handleReject(item.id) : undefined}
                    getConfidenceBadge={getConfidenceBadge}
                    formatTimestamp={formatTimestamp}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <InboxIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No {activeTab} items
                </h3>
                <p className="text-gray-500">
                  {activeTab === 'pending' && 'All items have been reviewed'}
                  {activeTab === 'approved' && 'No approved items yet'}
                  {activeTab === 'rejected' && 'No rejected items yet'}
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

interface InboxItemCardProps {
  item: InboxItem;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onApprove?: () => void;
  onReject?: () => void;
  getConfidenceBadge: (confidence: string) => string;
  formatTimestamp: (timestamp: string) => string;
}

const InboxItemCard = ({
  item,
  isExpanded,
  onToggleExpand,
  onApprove,
  onReject,
  getConfidenceBadge,
  formatTimestamp
}: InboxItemCardProps) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-gray-500">{item.id}</span>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs text-gray-500">{formatTimestamp(item.timestamp)}</span>
            <span className={`px-2 py-0.5 rounded text-xs font-medium ${getConfidenceBadge(item.confidence)}`}>
              {item.confidence} confidence
            </span>
            {item.status === 'approved' && (
              <span className="px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700">
                ✓ Approved
              </span>
            )}
            {item.status === 'rejected' && (
              <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-700">
                ✗ Rejected
              </span>
            )}
          </div>

          <h4 className="font-medium text-gray-900 mb-1">From: {item.meetingTitle}</h4>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm text-gray-600">Suggested:</span>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-sm font-medium">
              {item.suggestedSubsection}
            </span>
          </div>

          {item.keyPoints && item.keyPoints.length > 0 && (
            <div className="mb-3">
              <div className="flex flex-wrap gap-2">
                {item.keyPoints.map((point, idx) => (
                  <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                    {point}
                  </span>
                ))}
              </div>
            </div>
          )}

          {isExpanded && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <h5 className="text-xs font-semibold text-gray-700 mb-2">Extracted Content:</h5>
              <p className="text-sm text-gray-600">{item.extractedContent}</p>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={onToggleExpand}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
            title={isExpanded ? 'Collapse' : 'Expand'}
          >
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>
      </div>

      {item.status === 'pending' && onApprove && onReject && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
          <Button onClick={onApprove} size="sm">
            <CheckCircle className="w-4 h-4" />
            Approve & Route
          </Button>
          <Button onClick={onReject} variant="outline" size="sm">
            <X className="w-4 h-4" />
            Reject
          </Button>
        </div>
      )}
    </div>
  );
};

export default Inbox;
