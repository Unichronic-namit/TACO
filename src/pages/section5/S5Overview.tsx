import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';

const S5Overview = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Section 5: Feedback, Assessment and Corrective Action"
        description="Continuous improvement through feedback and corrective actions"
        badge="Coming Soon"
        badgeColor="gray"
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <Card title="Section Overview">
          <p className="text-gray-700 mb-4">
            Section 5 focuses on continuous improvement by collecting and analyzing production
            feedback, implementing corrective actions, and applying lessons learned.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-teal-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Objectives</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Reduce process variation</li>
                <li>• Improve customer satisfaction</li>
                <li>• Enhance delivery performance</li>
                <li>• Capture and apply lessons learned</li>
              </ul>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Key Activities</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Monitor production metrics</li>
                <li>• Implement corrective actions</li>
                <li>• Customer feedback analysis</li>
                <li>• Knowledge management</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default S5Overview;
