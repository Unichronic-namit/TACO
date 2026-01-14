import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { mockBusinessPlan } from '../../data/mockData';
import { Save } from 'lucide-react';

const S1BusinessPlan = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-02 Business & Marketing Plan"
        description="Define commercial constraints and business objectives"
        badge="Complete"
        badgeColor="green"
        actions={
          <Button variant="primary" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        }
      />

      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <Card title="Business Parameters">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Annual Volume
              </label>
              <input
                type="text"
                defaultValue={mockBusinessPlan.targetAnnualVolume}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Cost / Cost-Down Expectation
              </label>
              <input
                type="text"
                defaultValue={mockBusinessPlan.targetCost}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target SOP Date <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                defaultValue={mockBusinessPlan.targetSOPDate}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Customer Segment / Vehicle Platform
              </label>
              <input
                type="text"
                defaultValue={mockBusinessPlan.customerSegment}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Commercial Constraints
              </label>
              <textarea
                defaultValue={mockBusinessPlan.commercialConstraints}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Packaging / Logistics Constraints
              </label>
              <textarea
                defaultValue={mockBusinessPlan.packagingConstraints}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </Card>

        <Card title="Attachments">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <p className="text-sm text-gray-600 mb-2">Upload customer decks, pricing notes, or related documents</p>
            <Button variant="outline" size="sm">Choose Files</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default S1BusinessPlan;
