import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { mockDVRequirements, mockDVPPlans } from '../../../data/mockData';
import { ArrowLeft, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const DVCoverageMatrix = () => {
  const { id } = useParams<{ id: string }>();
  const plan = id ? mockDVPPlans.find(p => p.id === id) : null;

  const coverageData = useMemo(() => {
    return mockDVRequirements.map(req => {
      const linkedTests = plan
        ? plan.testCases.filter(tc => tc.linkedRequirements.includes(req.id))
        : mockDVPPlans.flatMap(p => p.testCases).filter(tc => tc.linkedRequirements.includes(req.id));

      return {
        ...req,
        linkedTests,
        hasCoverage: linkedTests.length > 0,
        passedTests: linkedTests.filter(tc => tc.status === 'passed').length,
        failedTests: linkedTests.filter(tc => tc.status === 'failed').length
      };
    });
  }, [plan]);

  const stats = useMemo(() => {
    const criticalReqs = coverageData.filter(r => r.isCritical);
    const coveredReqs = coverageData.filter(r => r.hasCoverage);
    const uncoveredCritical = criticalReqs.filter(r => !r.hasCoverage);

    return {
      totalRequirements: coverageData.length,
      criticalRequirements: criticalReqs.length,
      coveredRequirements: coveredReqs.length,
      uncoveredCritical: uncoveredCritical.length,
      coveragePercent: Math.round((coveredReqs.length / coverageData.length) * 100)
    };
  }, [coverageData]);

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title={plan ? `${plan.name} - Coverage Matrix` : "Overall Coverage Matrix"}
        description="Requirement to test case mapping and gap analysis"
        badge={`${stats.coveragePercent}% coverage`}
        badgeColor={stats.uncoveredCritical > 0 ? "red" : "green"}
        actions={
          <div className="flex gap-2">
            <Link to={plan ? `/section2/design-verification/${plan.id}/tests` : "/section2/design-verification"}>
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4" />
                Back
              </Button>
            </Link>
          </div>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="!p-4">
            <div className="text-sm text-gray-600">Total Requirements</div>
            <div className="text-2xl font-semibold text-gray-900">{stats.totalRequirements}</div>
          </Card>
          <Card className="!p-4">
            <div className="text-sm text-gray-600">Coverage</div>
            <div className="text-2xl font-semibold text-green-600">{stats.coveragePercent}%</div>
          </Card>
          <Card className="!p-4">
            <div className="text-sm text-gray-600">Critical Requirements</div>
            <div className="text-2xl font-semibold text-gray-900">{stats.criticalRequirements}</div>
          </Card>
          <Card className="!p-4">
            <div className="text-sm text-gray-600">Uncovered Critical</div>
            <div className={`text-2xl font-semibold ${stats.uncoveredCritical > 0 ? 'text-red-600' : 'text-green-600'}`}>
              {stats.uncoveredCritical}
            </div>
          </Card>
        </div>

        {/* Gate 3 Warning */}
        {stats.uncoveredCritical > 0 && (
          <Card className="!p-4 border-l-4 border-red-500">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Gate 3 Blocker</h4>
                <p className="text-sm text-gray-700">
                  {stats.uncoveredCritical} critical requirement(s) without test coverage. All critical requirements must have test cases before Gate 3.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Coverage Matrix */}
        <Card title="Requirement → Test Coverage Matrix">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Requirement ID</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Title</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Category</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Critical</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Linked Tests</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {coverageData.map(req => (
                  <tr key={req.id} className={req.isCritical && !req.hasCoverage ? 'bg-red-50' : ''}>
                    <td className="px-4 py-3">
                      <span className="font-medium text-gray-900">{req.id}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-gray-900">{req.title}</div>
                      <div className="text-xs text-gray-600">{req.description}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 rounded text-xs bg-gray-100 text-gray-700">{req.category}</span>
                    </td>
                    <td className="px-4 py-3">
                      {req.isCritical ? (
                        <span className="px-2 py-1 rounded text-xs bg-red-100 text-red-700 font-medium">YES</span>
                      ) : (
                        <span className="px-2 py-1 rounded text-xs bg-gray-100 text-gray-600">No</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {req.linkedTests.length > 0 ? (
                        <div className="space-y-1">
                          {req.linkedTests.map(tc => (
                            <div key={tc.id} className="text-xs">
                              <span className="text-blue-600 font-medium">{tc.id}</span>
                              <span className="text-gray-600"> - {tc.title.substring(0, 40)}...</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-xs text-gray-500 italic">No linked tests</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {req.hasCoverage ? (
                        <div className="flex items-center gap-1">
                          <CheckCircle className="w-4 h-4 text-green-600" />
                          <span className="text-xs text-green-600 font-medium">Covered</span>
                          {req.passedTests > 0 && <span className="text-xs text-gray-600">({req.passedTests} passed)</span>}
                        </div>
                      ) : (
                        <div className="flex items-center gap-1">
                          <XCircle className="w-4 h-4 text-red-600" />
                          <span className="text-xs text-red-600 font-medium">GAP</span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* AI Recommendations */}
        <Card title="AI Recommendations">
          <div className="space-y-3">
            {coverageData.filter(r => r.isCritical && !r.hasCoverage).map(req => (
              <div key={req.id} className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">Critical Requirement Gap: {req.id}</h4>
                  <p className="text-xs text-gray-600">
                    {req.title} is marked as critical but has no test coverage. Recommend creating a test case to validate this requirement.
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

export default DVCoverageMatrix;
