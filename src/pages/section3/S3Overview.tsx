import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';

const S3Overview = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Section 3: Process Design and Development"
        description="Design and validate the manufacturing process"
        badge="Coming Soon"
        badgeColor="gray"
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <Card title="Section Overview">
          <p className="text-gray-700 mb-4">
            Section 3 focuses on developing and optimizing the manufacturing process to ensure
            consistent production of quality products that meet design specifications.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Objectives</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Design robust manufacturing processes</li>
                <li>• Develop process flow and floor plan</li>
                <li>• Conduct Process FMEA</li>
                <li>• Create pre-launch control plan</li>
              </ul>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Key Deliverables</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Process Flow Chart</li>
                <li>• Process FMEA (PFMEA)</li>
                <li>• MSA Plan</li>
                <li>• Gate 3 approval</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default S3Overview;
