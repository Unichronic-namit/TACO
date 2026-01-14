import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import DataTable from '../../components/DataTable';
import { mockPreliminaryBOM } from '../../data/mockData';
import { Plus, AlertCircle } from 'lucide-react';

const S1PreliminaryBOM = () => {
  const columns = [
    { header: 'Line #', accessor: 'lineNumber' as const },
    { header: 'Part Name', accessor: 'partName' as const },
    { header: 'Type', accessor: 'partType' as const },
    { header: 'Supplier', accessor: 'supplier' as const },
    { header: 'Revision', accessor: 'revision' as const },
    {
      header: 'Risk',
      accessor: (row: typeof mockPreliminaryBOM[0]) => row.riskFlag ? (
        <AlertCircle className="w-4 h-4 text-red-500" />
      ) : (
        <span className="text-gray-400">-</span>
      ),
    },
    { header: 'Notes', accessor: 'notes' as const, className: 'max-w-xs' },
  ];

  const riskItems = mockPreliminaryBOM.filter(item => item.riskFlag);

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-09 Preliminary BOM"
        description="Bill of Materials - preliminary structure"
        badge={`${mockPreliminaryBOM.length} items`}
        badgeColor="blue"
        actions={
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add BOM Item
          </Button>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {riskItems.length > 0 && (
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="font-medium text-yellow-800">
              {riskItems.length} item(s) flagged with supply risk
            </p>
          </div>
        )}

        <Card title="Preliminary BOM">
          <DataTable data={mockPreliminaryBOM} columns={columns} />
        </Card>
      </div>
    </div>
  );
};

export default S1PreliminaryBOM;
