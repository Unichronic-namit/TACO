import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import DataTable from '../../../components/DataTable';
import ExcelImporter from '../../../components/ExcelImporter';
import { mockDFMAChecklists } from '../../../data/mockData';
import type { DFMAChecklist as DFMAChecklistType } from '../../../data/mockData';
import { Plus, FileText, AlertTriangle, CheckCircle, Clock, XCircle, Edit, Upload } from 'lucide-react';

const DFMAChecklist = () => {
  const [checklists] = useState<DFMAChecklistType[]>(mockDFMAChecklists);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);

  const getStatusBadge = (status: string) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-700',
      in_review: 'bg-blue-100 text-blue-700',
      approved: 'bg-green-100 text-green-700',
      frozen: 'bg-purple-100 text-purple-700'
    };
    return styles[status as keyof typeof styles] || styles.draft;
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      draft: 'Draft',
      in_review: 'In Review',
      approved: 'Approved',
      frozen: 'Frozen'
    };
    return labels[status as keyof typeof labels] || status;
  };

  const columns = [
    {
      header: 'DFMA ID',
      accessor: (doc: DFMAChecklistType) => (
        <div>
          <div className="font-medium text-gray-900">{doc.id}</div>
          <div className="text-xs text-gray-500">v{doc.version}</div>
        </div>
      )
    },
    {
      header: 'Name / Subsystem',
      accessor: (doc: DFMAChecklistType) => (
        <div>
          <div className="font-medium text-gray-900">{doc.name}</div>
          <div className="text-xs text-gray-600">{doc.subsystem}</div>
        </div>
      )
    },
    {
      header: 'Owner / Team',
      accessor: (doc: DFMAChecklistType) => (
        <div>
          <div className="text-sm text-gray-900">{doc.owner}</div>
          <div className="text-xs text-gray-500">{doc.team.length} members</div>
        </div>
      )
    },
    {
      header: 'Items Summary',
      accessor: (doc: DFMAChecklistType) => {
        const passCount = doc.checklistItems.filter(i => i.rating === 'pass').length;
        const concernCount = doc.checklistItems.filter(i => i.rating === 'concern').length;
        const failCount = doc.checklistItems.filter(i => i.rating === 'fail').length;
        const total = doc.checklistItems.length;
        return (
          <div className="text-sm">
            <div className="text-gray-900">{total} items</div>
            <div className="flex gap-2 text-xs mt-1">
              {passCount > 0 && <span className="text-green-600">{passCount} pass</span>}
              {concernCount > 0 && <span className="text-yellow-600">{concernCount} concern</span>}
              {failCount > 0 && <span className="text-red-600">{failCount} fail</span>}
            </div>
          </div>
        );
      }
    },
    {
      header: 'Status',
      accessor: (doc: DFMAChecklistType) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusBadge(doc.status)}`}>
          {getStatusLabel(doc.status)}
        </span>
      )
    },
    {
      header: 'Last Modified',
      accessor: (doc: DFMAChecklistType) => (
        <div className="text-sm">
          <div className="text-gray-900">{new Date(doc.modifiedDate).toLocaleDateString()}</div>
          {doc.approvedDate && (
            <div className="text-xs text-gray-500">Approved {new Date(doc.approvedDate).toLocaleDateString()}</div>
          )}
        </div>
      )
    },
    {
      header: 'Actions',
      accessor: (doc: DFMAChecklistType) => (
        <div className="flex gap-2">
          <Link to={`/section2/dfma/${doc.id}/checklist`}>
            <Button variant="outline" size="sm">
              <Edit className="w-3 h-3" />
              Edit
            </Button>
          </Link>
        </div>
      )
    }
  ];

  // Calculate statistics
  const stats = useMemo(() => {
    const totalItems = checklists.reduce((sum, c) => sum + c.checklistItems.length, 0);
    const passItems = checklists.reduce((sum, c) => sum + c.checklistItems.filter(i => i.rating === 'pass').length, 0);
    const concernItems = checklists.reduce((sum, c) => sum + c.checklistItems.filter(i => i.rating === 'concern').length, 0);
    const failItems = checklists.reduce((sum, c) => sum + c.checklistItems.filter(i => i.rating === 'fail').length, 0);

    return { totalItems, passItems, concernItems, failItems };
  }, [checklists]);

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S2-02 DFM/A (Design for Manufacturing & Assembly)"
        description="Assess buildability, manufacturability, and cost optimization"
        badge={`${checklists.length} checklists`}
        badgeColor="blue"
        actions={
          <div className="flex gap-2">
            <Link to="/section2/dfma/findings">
              <Button variant="outline" size="sm">
                <AlertTriangle className="w-4 h-4" />
                Findings Register
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={() => setShowImportModal(true)}>
              <Upload className="w-4 h-4" />
              Import Excel
            </Button>
            <Button variant="primary" size="sm" onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4" />
              New DFMA Checklist
            </Button>
          </div>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Items</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.totalItems}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pass</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.passItems}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Concern</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.concernItems}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <XCircle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Fail</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.failItems}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* DFMA Checklists Table */}
        <Card title="DFMA Checklists">
          <DataTable
            columns={columns}
            data={checklists}
          />
        </Card>

        {/* AI Insights Card */}
        <Card title="AI Insights & Recommendations">
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="p-2 bg-red-100 rounded">
                <AlertTriangle className="w-4 h-4 text-red-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">High Part Count Detected</h4>
                <p className="text-xs text-gray-600">
                  Chiller Assembly has 47 total parts. Industry benchmark for similar thermal systems averages 32 parts.
                  Recommend part consolidation study focusing on fasteners and brackets.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="p-2 bg-yellow-100 rounded">
                <AlertTriangle className="w-4 h-4 text-yellow-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Tolerance Stack Risk</h4>
                <p className="text-xs text-gray-600">
                  CAD analysis identified 3 dimensional chains with &gt;6 contributing tolerances. High risk of
                  assembly variation. Consider redesign to reduce stack-up or relax non-critical tolerances.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="p-2 bg-orange-100 rounded">
                <AlertTriangle className="w-4 h-4 text-orange-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Inaccessible Fasteners</h4>
                <p className="text-xs text-gray-600">
                  CAD clearance analysis found 2 M6 bolts with &lt;30mm tool access clearance. Requires specialized
                  angle adapter. Assembly time impact: +2.5 minutes per unit. Suggest relocating fasteners.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
              <div className="p-2 bg-purple-100 rounded">
                <FileText className="w-4 h-4 text-purple-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Standardization Opportunity</h4>
                <p className="text-xs text-gray-600">
                  3 different fastener types used in Chiller Assembly (M6, M8, M5). Standardizing to M6 would reduce
                  inventory SKUs by 40% and simplify assembly (single tool size).
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Create DFMA Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Create New DFMA Checklist</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-gray-400 hover:text-gray-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Checklist Name</label>
                <input
                  type="text"
                  placeholder="e.g., Sensor System DFMA Review"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subsystem</label>
                <input
                  type="text"
                  placeholder="e.g., Temperature & Pressure Sensors"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Owner</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                  <option>John Smith</option>
                  <option>Sarah Chen</option>
                  <option>Emily Wang</option>
                </select>
              </div>
              <div className="flex gap-3 justify-end pt-4">
                <Button variant="outline" onClick={() => setShowCreateModal(false)}>Cancel</Button>
                <Button variant="primary">Create Checklist</Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Import Excel Modal */}
      {showImportModal && (
        <ExcelImporter
          templateType="dfma"
          onClose={() => setShowImportModal(false)}
          onImport={(data) => {
            console.log('Imported DFMA data:', data);
            // In production, process and add to checklists
            alert(`Successfully imported ${data.length} DFMA checklist items!`);
          }}
        />
      )}
    </div>
  );
};

export default DFMAChecklist;
