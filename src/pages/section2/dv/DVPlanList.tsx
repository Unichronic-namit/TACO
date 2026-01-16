import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import DataTable from '../../../components/DataTable';
import ExcelImporter from '../../../components/ExcelImporter';
import { mockDVPPlans, mockDVRequirements } from '../../../data/mockData';
import type { DVPPlan } from '../../../data/mockData';
import { Plus, FileText, CheckCircle, Clock, XCircle, AlertTriangle, Edit, Grid3x3, Upload } from 'lucide-react';

const DVPlanList = () => {
  const [dvpPlans] = useState<DVPPlan[]>(mockDVPPlans);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);

  const getStatusBadge = (status: string) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-700',
      in_review: 'bg-blue-100 text-blue-700',
      approved: 'bg-green-100 text-green-700',
      frozen: 'bg-purple-100 text-purple-700'
    };
    return styles[status as keyof typeof styles] || styles.draft;
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      draft: 'Draft',
      in_review: 'In Review',
      approved: 'Approved',
      frozen: 'Frozen'
    };
    return labels[status as keyof typeof labels] || status;
  };

  // Calculate coverage for each plan
  const plansWithCoverage = useMemo(() => {
    return dvpPlans.map(plan => {
      const totalTestCases = plan.testCases.length;
      const passedTests = plan.testCases.filter(tc => tc.status === 'passed').length;
      const failedTests = plan.testCases.filter(tc => tc.status === 'failed').length;
      const inProgressTests = plan.testCases.filter(tc => tc.status === 'in_progress').length;
      const plannedTests = plan.testCases.filter(tc => tc.status === 'planned').length;

      // Calculate requirement coverage
      const allTestCaseIds = plan.testCases.map(tc => tc.id);
      const coveredRequirements = mockDVRequirements.filter(req =>
        req.linkedTestCases.some(tcId => allTestCaseIds.includes(tcId))
      );
      const criticalRequirements = mockDVRequirements.filter(req => req.isCritical);
      const coveredCriticalRequirements = criticalRequirements.filter(req =>
        req.linkedTestCases.some(tcId => allTestCaseIds.includes(tcId))
      );

      const totalRequirements = mockDVRequirements.length;
      const totalCriticalRequirements = criticalRequirements.length;
      const coveragePercent = totalRequirements > 0 ? (coveredRequirements.length / totalRequirements) * 100 : 0;
      const criticalCoveragePercent = totalCriticalRequirements > 0 ? (coveredCriticalRequirements.length / totalCriticalRequirements) * 100 : 0;

      return {
        ...plan,
        totalTestCases,
        passedTests,
        failedTests,
        inProgressTests,
        plannedTests,
        coveragePercent: Math.round(coveragePercent),
        criticalCoveragePercent: Math.round(criticalCoveragePercent),
        hasGaps: criticalCoveragePercent < 100
      };
    });
  }, [dvpPlans]);

  const columns = [
    {
      header: 'DVP ID',
      accessor: (plan: typeof plansWithCoverage[0]) => (
        <div>
          <div className="font-medium text-gray-900">{plan.id}</div>
          <div className="text-xs text-gray-500">v{plan.version}</div>
        </div>
      )
    },
    {
      header: 'Name / Subsystem',
      accessor: (plan: typeof plansWithCoverage[0]) => (
        <div>
          <div className="font-medium text-gray-900">{plan.name}</div>
          <div className="text-xs text-gray-600">{plan.subsystem}</div>
        </div>
      )
    },
    {
      header: 'Owner / Team',
      accessor: (plan: typeof plansWithCoverage[0]) => (
        <div>
          <div className="text-sm text-gray-900">{plan.owner}</div>
          <div className="text-xs text-gray-500">{plan.team.length} members</div>
        </div>
      )
    },
    {
      header: 'Test Cases',
      accessor: (plan: typeof plansWithCoverage[0]) => (
        <div className="text-sm">
          <div className="text-gray-900 font-medium">{plan.totalTestCases} total</div>
          <div className="flex gap-2 text-xs mt-1">
            {plan.passedTests > 0 && <span className="text-green-600">{plan.passedTests} passed</span>}
            {plan.failedTests > 0 && <span className="text-red-600">{plan.failedTests} failed</span>}
            {plan.inProgressTests > 0 && <span className="text-blue-600">{plan.inProgressTests} active</span>}
            {plan.plannedTests > 0 && <span className="text-gray-600">{plan.plannedTests} planned</span>}
          </div>
        </div>
      )
    },
    {
      header: 'Req Coverage',
      accessor: (plan: typeof plansWithCoverage[0]) => (
        <div>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${plan.coveragePercent === 100 ? 'bg-green-500' : plan.coveragePercent >= 75 ? 'bg-yellow-500' : 'bg-red-500'}`}
                style={{ width: `${plan.coveragePercent}%` }}
              ></div>
            </div>
            <span className="text-sm font-medium text-gray-900">{plan.coveragePercent}%</span>
          </div>
          <div className="text-xs text-gray-600 mt-1">
            Critical: <span className={plan.criticalCoveragePercent === 100 ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
              {plan.criticalCoveragePercent}%
            </span>
            {plan.hasGaps && <span className="text-red-600"> (gaps exist)</span>}
          </div>
        </div>
      )
    },
    {
      header: 'Status',
      accessor: (plan: typeof plansWithCoverage[0]) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusBadge(plan.status)}`}>
          {getStatusLabel(plan.status)}
        </span>
      )
    },
    {
      header: 'Actions',
      accessor: (plan: typeof plansWithCoverage[0]) => (
        <div className="flex gap-2">
          <Link to={`/section2/design-verification/${plan.id}/tests`}>
            <Button variant="outline" size="sm">
              <Edit className="w-3 h-3" />
              Tests
            </Button>
          </Link>
          <Link to={`/section2/design-verification/${plan.id}/coverage`}>
            <Button variant="outline" size="sm">
              <Grid3x3 className="w-3 h-3" />
              Coverage
            </Button>
          </Link>
        </div>
      )
    }
  ];

  // Calculate overall stats
  const stats = useMemo(() => {
    const totalTests = plansWithCoverage.reduce((sum, p) => sum + p.totalTestCases, 0);
    const passedTests = plansWithCoverage.reduce((sum, p) => sum + p.passedTests, 0);
    const failedTests = plansWithCoverage.reduce((sum, p) => sum + p.failedTests, 0);
    const inProgressTests = plansWithCoverage.reduce((sum, p) => sum + p.inProgressTests, 0);

    const criticalRequirements = mockDVRequirements.filter(req => req.isCritical);
    const uncoveredCriticalRequirements = criticalRequirements.filter(req => req.linkedTestCases.length === 0);

    return {
      totalTests,
      passedTests,
      failedTests,
      inProgressTests,
      totalRequirements: mockDVRequirements.length,
      criticalRequirements: criticalRequirements.length,
      uncoveredCriticalRequirements: uncoveredCriticalRequirements.length
    };
  }, [plansWithCoverage]);

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S2-03 Design Verification (DVP&R)"
        description="Design validation plan and test execution tracking"
        badge={`${dvpPlans.length} plans`}
        badgeColor="blue"
        actions={
          <div className="flex gap-2">
            <Link to="/section2/design-verification/coverage-matrix">
              <Button variant="outline" size="sm">
                <Grid3x3 className="w-4 h-4" />
                Coverage Matrix
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={() => setShowImportModal(true)}>
              <Upload className="w-4 h-4" />
              Import Excel
            </Button>
            <Button variant="primary" size="sm" onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4" />
              New DVP Plan
            </Button>
          </div>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Quick Stats */}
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
                <p className="text-2xl font-semibold text-gray-900">{stats.passedTests}</p>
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
                <p className="text-2xl font-semibold text-gray-900">{stats.failedTests}</p>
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
                <p className="text-2xl font-semibold text-gray-900">{stats.inProgressTests}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stats.uncoveredCriticalRequirements > 0 ? 'bg-red-100' : 'bg-green-100'}`}>
                <AlertTriangle className={`w-5 h-5 ${stats.uncoveredCriticalRequirements > 0 ? 'text-red-600' : 'text-green-600'}`} />
              </div>
              <div>
                <p className="text-sm text-gray-600">Critical Gaps</p>
                <p className={`text-2xl font-semibold ${stats.uncoveredCriticalRequirements > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {stats.uncoveredCriticalRequirements}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Gate 3 Validation Warning */}
        {stats.uncoveredCriticalRequirements > 0 && (
          <Card className="!p-4 border-l-4 border-red-500">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Gate 3 Blocker</h4>
                <p className="text-sm text-gray-700">
                  {stats.uncoveredCriticalRequirements} critical requirement(s) without test coverage.
                  Gate 3 cannot pass until all critical requirements have associated test cases.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* DVP Plans Table */}
        <Card title="DVP Plans">
          <DataTable
            columns={columns}
            data={plansWithCoverage}
          />
        </Card>

        {/* AI Insights */}
        <Card title="AI Insights & Recommendations">
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="p-2 bg-red-100 rounded">
                <AlertTriangle className="w-4 h-4 text-red-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Critical Requirement Gap Detected</h4>
                <p className="text-xs text-gray-600">
                  REQ-004 "Vibration Resistance per ISO 16750-3" is marked as critical but has no linked test cases.
                  Recommend creating vibration test per ISO 16750-3 automotive standard.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="p-2 bg-yellow-100 rounded">
                <AlertTriangle className="w-4 h-4 text-yellow-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Test Failure Requires Follow-up</h4>
                <p className="text-xs text-gray-600">
                  DV-001-TC004 (IP67 Water Immersion) failed with 1/3 units showing water ingress. Issue ISSUE-001 created.
                  Containment action recommended: inspect all connector seals before next test run.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
              <div className="p-2 bg-purple-100 rounded">
                <FileText className="w-4 h-4 text-purple-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Suggested Test from DFMEA</h4>
                <p className="text-xs text-gray-600">
                  DFMEA-001-R004 "Casting crack / structural failure" (Severity 10) does not have corresponding burst pressure test.
                  Recommend adding pressure burst test to validate casting integrity.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Create DVP Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Create New DVP Plan</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-gray-400 hover:text-gray-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Plan Name</label>
                <input
                  type="text"
                  placeholder="e.g., Sensor System DVP&R"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Program</label>
                <input
                  type="text"
                  placeholder="e.g., Tesla Model Y BTMS"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subsystem</label>
                <input
                  type="text"
                  placeholder="e.g., Temperature & Pressure Sensors"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Owner</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>John Smith</option>
                  <option>Sarah Chen</option>
                  <option>Emily Wang</option>
                </select>
              </div>
              <div className="flex gap-3 justify-end pt-4">
                <Button variant="outline" onClick={() => setShowCreateModal(false)}>Cancel</Button>
                <Button variant="primary">Create Plan</Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Import Excel Modal */}
      {showImportModal && (
        <ExcelImporter
          templateType="dvp"
          onClose={() => setShowImportModal(false)}
          onImport={(data) => {
            console.log('Imported DVP data:', data);
            // In production, process and add to plans
            alert(`Successfully imported ${data.length} DVP test cases!`);
          }}
        />
      )}
    </div>
  );
};

export default DVPlanList;
