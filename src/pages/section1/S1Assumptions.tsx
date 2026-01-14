import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import DataTable from '../../components/DataTable';
import { mockAssumptions } from '../../data/mockData';
import { Plus, AlertTriangle } from 'lucide-react';

const S1Assumptions = () => {
  const columns = [
    { header: 'ID', accessor: 'id' as const },
    { header: 'Category', accessor: 'category' as const },
    { header: 'Assumption', accessor: 'statement' as const, className: 'max-w-md' },
    {
      header: 'Impact',
      accessor: (row: typeof mockAssumptions[0]) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          row.impactIfWrong === 'High' ? 'bg-red-100 text-red-700' :
          row.impactIfWrong === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
          'bg-green-100 text-green-700'
        }`}>
          {row.impactIfWrong}
        </span>
      ),
    },
    { header: 'Owner', accessor: 'owner' as const },
    {
      header: 'Status',
      accessor: (row: typeof mockAssumptions[0]) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          row.status === 'Validated' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {row.status}
        </span>
      ),
    },
    { header: 'Due Date', accessor: 'dueDate' as const },
  ];

  const highImpactOpen = mockAssumptions.filter(a => a.impactIfWrong === 'High' && a.status === 'Open').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-04 Assumptions & Constraints"
        description="Document and track critical assumptions requiring validation"
        badge={`${mockAssumptions.length} assumptions`}
        badgeColor="blue"
        actions={
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Assumption
          </Button>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {highImpactOpen > 0 && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
            <div>
              <p className="font-medium text-red-800">
                {highImpactOpen} high-impact assumption{highImpactOpen > 1 ? 's' : ''} require{highImpactOpen === 1 ? 's' : ''} validation before Gate 1
              </p>
              <p className="text-sm text-red-700 mt-1">
                All high-impact assumptions must have an owner and validation plan.
              </p>
            </div>
          </div>
        )}

        <Card title="Assumptions List">
          <DataTable data={mockAssumptions} columns={columns} />
        </Card>
      </div>
    </div>
  );
};

export default S1Assumptions;
