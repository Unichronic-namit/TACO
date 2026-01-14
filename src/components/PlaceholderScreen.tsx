import PageHeader from './PageHeader';
import Card from './Card';
import Button from './Button';
import { Save, FileDown, AlertCircle } from 'lucide-react';

interface PlaceholderScreenProps {
  title: string;
  description: string;
  section: string;
  badge?: string;
  badgeColor?: 'blue' | 'green' | 'yellow' | 'red' | 'gray';
}

const PlaceholderScreen = ({ title, description, section, badge = 'Coming Soon', badgeColor = 'gray' }: PlaceholderScreenProps) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title={title}
        description={description}
        badge={badge}
        badgeColor={badgeColor}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <FileDown className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="primary" size="sm">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <Card>
          <div className="flex items-start gap-4 p-6">
            <div className="p-3 bg-blue-100 rounded-lg">
              <AlertCircle className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {section} - Under Development
              </h3>
              <p className="text-gray-600 mb-4">
                This screen is part of the {section} phase of the APQP process.
                The interface and functionality are currently being developed.
              </p>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">Expected Features:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Data entry and management capabilities</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Integration with upstream and downstream processes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Document attachment and version control</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Reporting and analytics dashboards</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-500 mt-0.5">•</span>
                    <span>Approval workflows and collaboration tools</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Card>

        <Card title="Screen Information">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Section</h4>
              <p className="text-gray-900">{section}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Status</h4>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                {badge}
              </span>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Screen Title</h4>
              <p className="text-gray-900">{title}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Description</h4>
              <p className="text-gray-600 text-sm">{description}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PlaceholderScreen;
