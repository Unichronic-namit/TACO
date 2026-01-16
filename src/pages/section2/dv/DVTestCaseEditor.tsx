import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { mockDVPPlans, mockDVRequirements, mockDFMEADocuments } from '../../../data/mockData';
import type { DVTestCase } from '../../../data/mockData';
import { ArrowLeft, Plus, Save, FileText, AlertTriangle, CheckCircle, Clock, XCircle, Calendar, User, Link as LinkIcon, Paperclip } from 'lucide-react';

const DVTestCaseEditor = () => {
  const { id } = useParams<{ id: string }>();
  const plan = mockDVPPlans.find(p => p.id === id);
  const [selectedTestCase, setSelectedTestCase] = useState<DVTestCase | null>(null);

  if (!plan) {
    return <div className="p-6">DVP Plan not found</div>;
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      planned: 'bg-gray-100 text-gray-700 border-gray-300',
      in_progress: 'bg-blue-100 text-blue-700 border-blue-300',
      passed: 'bg-green-100 text-green-700 border-green-300',
      failed: 'bg-red-100 text-red-700 border-red-300',
      waived: 'bg-purple-100 text-purple-700 border-purple-300'
    };
    return styles[status as keyof typeof styles] || styles.planned;
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      planned: <FileText className="w-4 h-4" />,
      in_progress: <Clock className="w-4 h-4" />,
      passed: <CheckCircle className="w-4 h-4" />,
      failed: <XCircle className="w-4 h-4" />,
      waived: <AlertTriangle className="w-4 h-4" />
    };
    return icons[status as keyof typeof icons] || icons.planned;
  };

  const getRiskBadge = (risk: string) => {
    const styles = {
      low: 'bg-blue-100 text-blue-700',
      medium: 'bg-yellow-100 text-yellow-700',
      high: 'bg-orange-100 text-orange-700',
      critical: 'bg-red-100 text-red-700'
    };
    return styles[risk as keyof typeof styles] || styles.low;
  };

  // Calculate stats
  const stats = useMemo(() => {
    const totalTests = plan.testCases.length;
    const passed = plan.testCases.filter(tc => tc.status === 'passed').length;
    const failed = plan.testCases.filter(tc => tc.status === 'failed').length;
    const inProgress = plan.testCases.filter(tc => tc.status === 'in_progress').length;
    const planned = plan.testCases.filter(tc => tc.status === 'planned').length;

    return { totalTests, passed, failed, inProgress, planned };
  }, [plan]);

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title={plan.name}
        description={`Program: ${plan.program} | Subsystem: ${plan.subsystem} | Version ${plan.version}`}
        badge={`${stats.totalTests} test cases`}
        badgeColor="blue"
        actions={
          <div className="flex gap-2">
            <Link to="/section2/design-verification">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4" />
                Back to Plans
              </Button>
            </Link>
            <Link to={`/section2/design-verification/${plan.id}/coverage`}>
              <Button variant="outline" size="sm">
                Coverage Matrix
              </Button>
            </Link>
            <Button variant="primary" size="sm">
              <Plus className="w-4 h-4" />
              New Test Case
            </Button>
          </div>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Summary Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Tests</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.totalTests}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Passed</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.passed}</p>
                <p className="text-xs text-gray-500">{stats.totalTests > 0 ? ((stats.passed / stats.totalTests) * 100).toFixed(0) : 0}%</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <XCircle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Failed</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.failed}</p>
                <p className="text-xs text-gray-500">{stats.totalTests > 0 ? ((stats.failed / stats.totalTests) * 100).toFixed(0) : 0}%</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.inProgress}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <FileText className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Planned</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.planned}</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Test Case List */}
          <div className="lg:col-span-1 space-y-3">
            <Card title={`Test Cases (${plan.testCases.length})`} className="!p-0">
              <div className="divide-y divide-gray-200 max-h-[800px] overflow-y-auto">
                {plan.testCases.map(testCase => (
                  <div
                    key={testCase.id}
                    className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                      selectedTestCase?.id === testCase.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                    }`}
                    onClick={() => setSelectedTestCase(testCase)}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs font-medium text-gray-500">{testCase.id}</span>
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium border ${getStatusBadge(testCase.status)}`}>
                        {getStatusIcon(testCase.status)}
                        {testCase.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">{testCase.title}</h4>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getRiskBadge(testCase.riskLevel)}`}>
                        {testCase.riskLevel.toUpperCase()}
                      </span>
                      {testCase.linkedRequirements.length > 0 && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs bg-purple-100 text-purple-700">
                          <LinkIcon className="w-3 h-3" />
                          {testCase.linkedRequirements.length} reqs
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {testCase.responsible}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(testCase.plannedEndDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Column: Test Case Details */}
          <div className="lg:col-span-2 space-y-4">
            {selectedTestCase ? (
              <>
                <Card title="Test Case Details">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Test ID</label>
                        <input
                          type="text"
                          value={selectedTestCase.id}
                          readOnly
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                          value={selectedTestCase.status}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="planned">Planned</option>
                          <option value="in_progress">In Progress</option>
                          <option value="passed">Passed</option>
                          <option value="failed">Failed</option>
                          <option value="waived">Waived</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title <span className="text-red-600">*</span></label>
                      <input
                        type="text"
                        value={selectedTestCase.title}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Objective / What it proves</label>
                      <textarea
                        value={selectedTestCase.objective}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Method / Standard</label>
                      <input
                        type="text"
                        value={selectedTestCase.method}
                        placeholder="e.g., ISO 16750-4, SAE J2464, Customer spec XYZ"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Linked Requirements <span className="text-red-600">* (required for critical)</span>
                      </label>
                      <select
                        multiple
                        value={selectedTestCase.linkedRequirements}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        size={4}
                      >
                        {mockDVRequirements.map(req => (
                          <option key={req.id} value={req.id}>
                            {req.id} - {req.title} {req.isCritical ? '(CRITICAL)' : ''}
                          </option>
                        ))}
                      </select>
                      <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple requirements</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Related DFMEA Rows (optional)</label>
                      <select
                        multiple
                        value={selectedTestCase.linkedDFMEARows}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        size={3}
                      >
                        {mockDFMEADocuments.flatMap(doc =>
                          doc.rows.map(row => (
                            <option key={row.id} value={row.id}>
                              {doc.id} - {row.failureMode.substring(0, 50)}... (S:{row.severity})
                            </option>
                          ))
                        )}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Risk Level (auto from DFMEA)</label>
                        <select
                          value={selectedTestCase.riskLevel}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                          <option value="critical">Critical</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Responsible</label>
                        <select
                          value={selectedTestCase.responsible}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="internal">Internal</option>
                          <option value="external_lab">External Lab</option>
                          <option value="supplier">Supplier</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Sample Size</label>
                        <input
                          type="number"
                          value={selectedTestCase.sampleSize}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Sample Units</label>
                        <input
                          type="text"
                          value={selectedTestCase.sampleUnits}
                          placeholder="e.g., units, cycles, hours"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Acceptance Criteria <span className="text-red-600">*</span>
                      </label>
                      <textarea
                        value={selectedTestCase.acceptanceCriteria}
                        rows={2}
                        placeholder="Clear pass/fail criteria"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Planned Start Date</label>
                        <input
                          type="date"
                          value={selectedTestCase.plannedStartDate}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Planned End Date</label>
                        <input
                          type="date"
                          value={selectedTestCase.plannedEndDate}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </Card>

                <Card title="Test Conditions">
                  <div className="space-y-3">
                    {selectedTestCase.conditions.map((condition, idx) => (
                      <div key={idx} className="grid grid-cols-3 gap-4">
                        <input
                          type="text"
                          value={condition.parameter}
                          placeholder="Parameter name"
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                          type="text"
                          value={condition.value}
                          placeholder="Value"
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                          type="text"
                          value={condition.unit || ''}
                          placeholder="Unit (optional)"
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    ))}
                    <Button variant="outline" size="sm" className="w-full">
                      <Plus className="w-4 h-4" />
                      Add Condition
                    </Button>
                  </div>
                </Card>

                {selectedTestCase.notes && (
                  <Card title="Notes">
                    <textarea
                      value={selectedTestCase.notes}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </Card>
                )}

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">Cancel</Button>
                  <Button variant="primary" className="flex-1">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </Button>
                </div>
              </>
            ) : (
              <Card>
                <div className="text-center py-12 text-gray-500">
                  <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-sm">Select a test case to view details</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DVTestCaseEditor;
