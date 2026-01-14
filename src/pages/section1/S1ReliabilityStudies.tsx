import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { mockReliabilityStudies } from '../../data/mockData';
import { Save } from 'lucide-react';

const S1ReliabilityStudies = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-05 Reliability Studies"
        description="Define reliability targets and historical failure analysis"
        badge="Draft"
        badgeColor="yellow"
        actions={
          <Button variant="primary" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
        }
      />

      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <Card title="Reliability Requirements">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Reliability Target</label>
              <input
                type="text"
                defaultValue={mockReliabilityStudies.reliabilityTarget}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Known Historical Failures</label>
              <textarea
                defaultValue={mockReliabilityStudies.knownFailures}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Expected Warranty Life</label>
              <input
                type="text"
                defaultValue={mockReliabilityStudies.warrantyLife}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Environmental Conditions</label>
              <textarea
                defaultValue={mockReliabilityStudies.environmentalConditions}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Standards Referenced</label>
              <input
                type="text"
                defaultValue={mockReliabilityStudies.standardsReferenced}
                className="w-full px-3 py-2 border border-gray-300 rounded-md"
              />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default S1ReliabilityStudies;
