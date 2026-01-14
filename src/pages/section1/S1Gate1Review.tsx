import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { mockGate1Data } from '../../data/mockData';
import { CheckCircle, XCircle, Clock, FileDown, Send } from 'lucide-react';

const S1Gate1Review = () => {
  const completedDeliverables = mockGate1Data.deliverables.filter(d => d.status).length;
  const totalDeliverables = mockGate1Data.deliverables.length;
  const completionPercentage = Math.round((completedDeliverables / totalDeliverables) * 100);

  const getDecisionColor = (decision: string) => {
    if (decision === 'Approve') return 'bg-green-100 text-green-700 border-green-300';
    if (decision === 'Conditional') return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    return 'bg-red-100 text-red-700 border-red-300';
  };

  const getApprovalStatusIcon = (status: string) => {
    if (status === 'Approved') return <CheckCircle className="w-5 h-5 text-green-500" />;
    if (status === 'Conditional') return <Clock className="w-5 h-5 text-yellow-500" />;
    if (status === 'Pending') return <Clock className="w-5 h-5 text-gray-400" />;
    return <XCircle className="w-5 h-5 text-red-500" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-13 Gate 1 Review & Approvals"
        description="Gate 1 decision and approval routing"
        badge={mockGate1Data.decision}
        badgeColor={mockGate1Data.decision === 'Conditional' ? 'yellow' : 'gray'}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <FileDown className="w-4 h-4 mr-2" />
              Generate Gate 1 Pack (PDF)
            </Button>
            <Button variant="primary" size="sm">
              <Send className="w-4 h-4 mr-2" />
              Submit for Approval
            </Button>
          </div>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Deliverables Checklist */}
        <Card title="Deliverables Checklist">
          <div className="space-y-2 mb-4">
            {mockGate1Data.deliverables.map((item, index) => (
              <div key={index} className="flex items-center gap-3 p-2 rounded hover:bg-gray-50">
                {item.status ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <XCircle className="w-5 h-5 text-gray-300" />
                )}
                <span className={`text-sm ${item.status ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                  {item.name}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Overall Completion</span>
              <span className="text-sm font-semibold">{completedDeliverables}/{totalDeliverables} ({completionPercentage}%)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div
                className="bg-blue-500 h-2 rounded-full"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </div>
        </Card>

        {/* Gate Decision */}
        <Card title="Gate Decision">
          <div className={`p-4 border-2 rounded-lg ${getDecisionColor(mockGate1Data.decision)}`}>
            <p className="font-semibold text-lg mb-2">Decision: {mockGate1Data.decision}</p>
            <p className="text-sm">{mockGate1Data.notes}</p>
          </div>

          {mockGate1Data.conditions.length > 0 && (
            <div className="mt-4">
              <h4 className="font-medium text-gray-900 mb-2">Conditions to Close:</h4>
              <div className="space-y-2">
                {mockGate1Data.conditions.map((condition, index) => (
                  <div key={index} className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                    <p className="text-sm font-medium text-gray-900">{condition.task}</p>
                    <div className="flex gap-4 mt-1 text-xs text-gray-600">
                      <span><strong>Owner:</strong> {condition.owner}</span>
                      <span><strong>Due:</strong> {condition.dueDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>

        {/* Approvers */}
        <Card title="Approval Routing">
          <div className="space-y-3">
            {mockGate1Data.approvers.map((approver, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded">
                <div className="flex items-center gap-3">
                  {getApprovalStatusIcon(approver.status)}
                  <div>
                    <p className="font-medium text-gray-900">{approver.role}</p>
                    <p className="text-sm text-gray-600">{approver.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    approver.status === 'Approved' ? 'bg-green-100 text-green-700' :
                    approver.status === 'Conditional' ? 'bg-yellow-100 text-yellow-700' :
                    approver.status === 'Pending' ? 'bg-gray-100 text-gray-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {approver.status}
                  </span>
                  {approver.date && (
                    <p className="text-xs text-gray-500 mt-1">{approver.date}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default S1Gate1Review;
