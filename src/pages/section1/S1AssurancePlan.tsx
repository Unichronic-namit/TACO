import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { mockAssurancePlan } from '../../data/mockData';
import { Save } from 'lucide-react';

const S1AssurancePlan = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-12 Product Assurance Plan"
        description="Quality strategy and risk mitigation approach"
        badge="Complete"
        badgeColor="green"
        actions={
          <Button variant="primary" size="sm">
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
        }
      />

      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <Card title="Quality Strategy">
          <textarea
            defaultValue={mockAssurancePlan.qualityStrategy}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </Card>

        <Card title="Key Risks & Mitigation">
          <div className="space-y-3">
            {mockAssurancePlan.keyRisks.map((item, index) => (
              <div key={index} className="p-3 border border-gray-200 rounded">
                <p className="font-medium text-gray-900 mb-1">Risk: {item.risk}</p>
                <p className="text-sm text-gray-600">Mitigation: {item.mitigation}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Planned Reviews">
          <textarea
            defaultValue={mockAssurancePlan.plannedReviews}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </Card>

        <Card title="Validation Approach">
          <textarea
            defaultValue={mockAssurancePlan.validationApproach}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </Card>

        <Card title="Supplier Quality Approach">
          <textarea
            defaultValue={mockAssurancePlan.supplierQuality}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </Card>

        <Card title="Traceability Expectations">
          <textarea
            defaultValue={mockAssurancePlan.traceability}
            rows={2}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </Card>
      </div>
    </div>
  );
};

export default S1AssurancePlan;
