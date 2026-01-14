import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import DataTable from '../../components/DataTable';
import { mockSpecialCharacteristics } from '../../data/mockData';
import { Plus } from 'lucide-react';

const S1SpecialCharacteristics = () => {
  const columns = [
    { header: 'SC ID', accessor: 'id' as const },
    { header: 'Characteristic', accessor: 'characteristicName' as const },
    {
      header: 'Type',
      accessor: (row: typeof mockSpecialCharacteristics[0]) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          row.type === 'Safety' ? 'bg-red-100 text-red-700' :
          row.type === 'CTQ' ? 'bg-orange-100 text-orange-700' :
          row.type === 'Customer Special' ? 'bg-blue-100 text-blue-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {row.type}
        </span>
      ),
    },
    { header: 'Source', accessor: 'source' as const },
    { header: 'Target/Spec', accessor: 'targetSpec' as const },
    { header: 'Control Method', accessor: 'controlMethod' as const, className: 'max-w-xs' },
    { header: 'Owner', accessor: 'owner' as const },
    {
      header: 'Status',
      accessor: (row: typeof mockSpecialCharacteristics[0]) => (
        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
          {row.status}
        </span>
      ),
    },
  ];

  const safetyChars = mockSpecialCharacteristics.filter(sc => sc.type === 'Safety').length;
  const ctqChars = mockSpecialCharacteristics.filter(sc => sc.type === 'CTQ').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-11 Preliminary Special Characteristics"
        description="Critical characteristics requiring control"
        badge={`${mockSpecialCharacteristics.length} characteristics`}
        badgeColor="blue"
        actions={
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add SC
          </Button>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div className="grid grid-cols-3 gap-4">
          <Card className="!p-4">
            <p className="text-sm text-gray-600 mb-1">Total SCs</p>
            <p className="text-2xl font-semibold">{mockSpecialCharacteristics.length}</p>
          </Card>
          <Card className="!p-4">
            <p className="text-sm text-gray-600 mb-1">Safety/Regulatory</p>
            <p className="text-2xl font-semibold text-red-600">{safetyChars}</p>
          </Card>
          <Card className="!p-4">
            <p className="text-sm text-gray-600 mb-1">CTQ</p>
            <p className="text-2xl font-semibold text-orange-600">{ctqChars}</p>
          </Card>
        </div>

        <Card title="Special Characteristics List">
          <DataTable data={mockSpecialCharacteristics} columns={columns} />
        </Card>
      </div>
    </div>
  );
};

export default S1SpecialCharacteristics;
