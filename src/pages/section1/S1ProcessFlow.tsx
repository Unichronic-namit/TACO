import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import DataTable from '../../components/DataTable';
import { mockProcessFlow } from '../../data/mockData';
import { Plus } from 'lucide-react';

const S1ProcessFlow = () => {
  const columns = [
    { header: 'Step #', accessor: 'stepNumber' as const },
    { header: 'Step Name', accessor: 'stepName' as const },
    { header: 'Inputs', accessor: 'inputs' as const },
    { header: 'Outputs', accessor: 'outputs' as const },
    { header: 'Key Parameters', accessor: 'keyParameters' as const, className: 'max-w-xs' },
    { header: 'Risk Notes', accessor: 'riskNotes' as const, className: 'max-w-xs text-red-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-10 Preliminary Process Flow"
        description="High-level manufacturing process sequence"
        badge={`${mockProcessFlow.length} steps`}
        badgeColor="blue"
        actions={
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Process Step
          </Button>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <Card title="Process Flow">
          <DataTable data={mockProcessFlow} columns={columns} />
        </Card>

        <Card title="Process Flow Diagram">
          <div className="p-8 bg-gray-50 border-2 border-dashed border-gray-300 rounded text-center">
            <p className="text-gray-500">Process flow diagram placeholder</p>
            <p className="text-sm text-gray-400 mt-2">Upload Visio, PDF, or draw diagram</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default S1ProcessFlow;
