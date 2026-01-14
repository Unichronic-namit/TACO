import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { CheckCircle, XCircle, FileDown, Send } from 'lucide-react';

const S1Overview = () => {
  const completionChecklist = [
    { name: 'VOC Complete', status: true },
    { name: 'Business Plan Defined', status: true },
    { name: 'Benchmarking Complete', status: true },
    { name: 'Assumptions Documented', status: true },
    { name: 'Reliability Studies', status: false },
    { name: 'QFD Matrix Complete', status: true },
    { name: 'Design Goals Set', status: true },
    { name: 'Quality Goals Set', status: true },
    { name: 'Preliminary BOM', status: true },
    { name: 'Preliminary Process Flow', status: true },
    { name: 'Special Characteristics List', status: true },
    { name: 'Product Assurance Plan', status: true },
  ];

  const completedCount = completionChecklist.filter(item => item.status).length;
  const totalCount = completionChecklist.length;
  const completionPercentage = Math.round((completedCount / totalCount) * 100);

  const readinessStatus = completionPercentage >= 90 ? 'green' : completionPercentage >= 70 ? 'yellow' : 'red';
  const readinessLabel = completionPercentage >= 90 ? 'Ready' : completionPercentage >= 70 ? 'Conditional' : 'Not Ready';

  const topRisks = [
    { id: 1, risk: 'New die cast supplier qualification', severity: 'High', mitigation: 'Dual sourcing + PPAP' },
    { id: 2, risk: 'Gasket sealing reliability', severity: 'High', mitigation: '100% leak test + validation' },
    { id: 3, risk: 'Cost target uncertainty', severity: 'Medium', mitigation: 'Feasibility analysis in progress' },
    { id: 4, risk: 'Thermal performance variability', severity: 'Medium', mitigation: 'DVP testing planned' },
    { id: 5, risk: 'Assembly time > target', severity: 'Low', mitigation: 'Poka-yoke design' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Plan & Define"
        description="Gate 1 Readiness Dashboard"
        badge="In Progress"
        badgeColor="blue"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <FileDown className="w-4 h-4 mr-2" />
              Generate Section 1 Pack
            </Button>
            <Button variant="primary" size="sm">
              <Send className="w-4 h-4 mr-2" />
              Request Gate 1 Review
            </Button>
          </div>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Gate 1 Readiness */}
        <Card title="Gate 1 Readiness">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Overall Completion</span>
                  <span className="text-sm font-semibold text-gray-900">{completedCount}/{totalCount} ({completionPercentage}%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${
                      readinessStatus === 'green' ? 'bg-green-500' :
                      readinessStatus === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${completionPercentage}%` }}
                  ></div>
                </div>
              </div>
              <div className={`px-4 py-2 rounded-lg font-semibold ${
                readinessStatus === 'green' ? 'bg-green-100 text-green-700' :
                readinessStatus === 'yellow' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
              }`}>
                {readinessLabel}
              </div>
            </div>

            {completionPercentage < 100 && (
              <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                <p className="text-sm font-medium text-yellow-800">Blockers:</p>
                <ul className="mt-1 text-sm text-yellow-700 list-disc list-inside">
                  <li>Reliability Studies needs completion</li>
                </ul>
              </div>
            )}
          </div>
        </Card>

        {/* Completion Checklist */}
        <Card title="Deliverables Checklist">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {completionChecklist.map((item, index) => (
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
        </Card>

        {/* Top 5 Risks */}
        <Card title="Top 5 Risks">
          <div className="space-y-2">
            {topRisks.map(risk => (
              <div key={risk.id} className="flex items-start gap-3 p-3 border border-gray-200 rounded hover:border-gray-300">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-gray-900">{risk.risk}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      risk.severity === 'High' ? 'bg-red-100 text-red-700' :
                      risk.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {risk.severity}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">
                    <span className="font-medium">Mitigation:</span> {risk.mitigation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default S1Overview;
