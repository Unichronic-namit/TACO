import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import { FileText, CheckCircle, Clock, AlertCircle } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="TACO Manufacturing OS"
        description="Advanced Product Quality Planning (APQP) Management System"
      />

      <div className="p-6 max-w-7xl mx-auto">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Programs</p>
                <p className="text-2xl font-semibold text-gray-900">1</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Completed Tasks</p>
                <p className="text-2xl font-semibold text-gray-900">12/18</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending Reviews</p>
                <p className="text-2xl font-semibold text-gray-900">3</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">High Risks</p>
                <p className="text-2xl font-semibold text-gray-900">2</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Current Program */}
        <Card title="Current Program: Tesla Model Y BTMS" className="mb-6">
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Target SOP:</span>
                <p className="font-medium text-gray-900">2026-Q3</p>
              </div>
              <div>
                <span className="text-gray-600">Annual Volume:</span>
                <p className="font-medium text-gray-900">500k-750k units</p>
              </div>
              <div>
                <span className="text-gray-600">Current Phase:</span>
                <p className="font-medium text-blue-600">Plan & Define</p>
              </div>
              <div>
                <span className="text-gray-600">Gate 1 Status:</span>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">
                  Conditional
                </span>
              </div>
            </div>

            <div className="pt-4 border-t">
              <Link
                to="/section1/overview"
                className="text-blue-600 hover:text-blue-700 font-medium text-sm"
              >
                Go to Section 1: Plan & Define →
              </Link>
            </div>
          </div>
        </Card>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Recent Activity">
            <div className="space-y-3">
              <ActivityItem
                title="VOC items added"
                description="5 customer requirements captured"
                time="2 hours ago"
              />
              <ActivityItem
                title="QFD matrix updated"
                description="Relationship scoring completed"
                time="1 day ago"
              />
              <ActivityItem
                title="Assumptions validated"
                description="Supply chain assumption ASM-003 validated"
                time="2 days ago"
              />
            </div>
          </Card>

          <Card title="Upcoming Milestones">
            <div className="space-y-3">
              <MilestoneItem
                title="Gate 1 Review"
                date="Jan 25, 2026"
                status="upcoming"
              />
              <MilestoneItem
                title="Feasibility Cost Analysis"
                date="Feb 15, 2026"
                status="upcoming"
              />
              <MilestoneItem
                title="Supplier Selection"
                date="Mar 1, 2026"
                status="at-risk"
              />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const ActivityItem = ({ title, description, time }: { title: string; description: string; time: string }) => (
  <div className="flex items-start gap-3 pb-3 border-b last:border-0">
    <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5"></div>
    <div className="flex-1">
      <p className="text-sm font-medium text-gray-900">{title}</p>
      <p className="text-xs text-gray-600">{description}</p>
    </div>
    <span className="text-xs text-gray-500">{time}</span>
  </div>
);

const MilestoneItem = ({ title, date, status }: { title: string; date: string; status: 'upcoming' | 'at-risk' }) => (
  <div className="flex items-center justify-between pb-3 border-b last:border-0">
    <div>
      <p className="text-sm font-medium text-gray-900">{title}</p>
      <p className="text-xs text-gray-600">{date}</p>
    </div>
    <span
      className={`px-2 py-1 rounded text-xs font-medium ${
        status === 'upcoming' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
      }`}
    >
      {status === 'upcoming' ? 'Upcoming' : 'At Risk'}
    </span>
  </div>
);

export default HomePage;
