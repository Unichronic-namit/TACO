import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import DataTable from '../../components/DataTable';
import { mockQualityGoals } from '../../data/mockData';
import { Plus } from 'lucide-react';

const S1QualityGoals = () => {
  const columns = [
    { header: 'ID', accessor: 'id' as const },
    { header: 'Metric Name', accessor: 'metricName' as const },
    { header: 'Target Value', accessor: 'targetValue' as const },
    { header: 'Measurement Method', accessor: 'measurementMethod' as const },
    { header: 'Owner', accessor: 'owner' as const },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-08 Reliability & Quality Goals"
        description="Define quality and reliability targets for validation"
        badge={`${mockQualityGoals.length} goals`}
        badgeColor="blue"
        actions={
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Goal
          </Button>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <Card title="Quality & Reliability Goals">
          <DataTable data={mockQualityGoals} columns={columns} />
        </Card>

        <Card title="Conditions & Context">
          {mockQualityGoals.map(goal => (
            <div key={goal.id} className="mb-4 pb-4 border-b last:border-0">
              <h4 className="font-medium text-gray-900 mb-1">{goal.metricName}</h4>
              <p className="text-sm text-gray-600"><strong>Conditions:</strong> {goal.conditions}</p>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

export default S1QualityGoals;
