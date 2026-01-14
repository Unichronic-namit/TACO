import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';

const S4Overview = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Section 4: Product and Process Validation"
        description="Validate product and process capability before full production"
        badge="Coming Soon"
        badgeColor="gray"
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <Card title="Section Overview">
          <p className="text-gray-700 mb-4">
            Section 4 focuses on validating that the manufacturing process is capable of
            producing products that meet all requirements in a production environment.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Objectives</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Validate process capability</li>
                <li>• Conduct significant production run</li>
                <li>• Complete MSA studies</li>
                <li>• Achieve PPAP approval</li>
              </ul>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Key Deliverables</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• MSA Results</li>
                <li>• Process Capability Studies</li>
                <li>• PPAP Documentation</li>
                <li>• Production Control Plan</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default S4Overview;
