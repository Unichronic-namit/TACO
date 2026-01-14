import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import DataTable from '../../components/DataTable';
import { mockDesignGoals } from '../../data/mockData';
import { Plus } from 'lucide-react';

const S1DesignGoals = () => {
  const columns = [
    { header: 'ID', accessor: 'id' as const },
    { header: 'Goal Name', accessor: 'goalName' as const },
    { header: 'Target Value', accessor: 'targetValue' as const },
    { header: 'Priority', accessor: (row: typeof mockDesignGoals[0]) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          row.priority === 1 ? 'bg-red-100 text-red-700' :
          row.priority === 2 ? 'bg-orange-100 text-orange-700' :
          'bg-yellow-100 text-yellow-700'
        }`}>
          Priority {row.priority}
        </span>
      ),
    },
    { header: 'Owner', accessor: 'owner' as const },
    { header: 'Status', accessor: (row: typeof mockDesignGoals[0]) => (
        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
          {row.status}
        </span>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-07 Design Goals"
        description="Engineering targets derived from QFD analysis"
        badge={`${mockDesignGoals.length} goals`}
        badgeColor="blue"
        actions={
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Goal
          </Button>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <Card title="Design Goals">
          <DataTable data={mockDesignGoals} columns={columns} />
        </Card>

        <Card title="Details">
          {mockDesignGoals.map(goal => (
            <div key={goal.id} className="mb-4 pb-4 border-b last:border-0">
              <h4 className="font-medium text-gray-900 mb-1">{goal.goalName}</h4>
              <p className="text-sm text-gray-600"><strong>Rationale:</strong> {goal.rationale}</p>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

export default S1DesignGoals;
