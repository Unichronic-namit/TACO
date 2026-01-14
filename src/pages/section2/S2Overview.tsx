import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';

const S2Overview = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Section 2: Product Design and Development"
        description="Design and validate the product to meet customer requirements"
        badge="In Progress"
        badgeColor="blue"
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <Card title="Section Overview">
          <p className="text-gray-700 mb-4">
            Section 2 focuses on translating customer requirements into detailed product designs
            and verifying that the design meets all specifications and requirements.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Objectives</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Finalize product design</li>
                <li>• Conduct design reviews and verification</li>
                <li>• Identify special characteristics</li>
                <li>• Plan for manufacturing feasibility</li>
              </ul>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Key Deliverables</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Design FMEA (DFMEA)</li>
                <li>• Engineering drawings and specifications</li>
                <li>• Prototype control plan</li>
                <li>• Gate 2 approval</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default S2Overview;
