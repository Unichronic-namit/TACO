import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import DataTable from '../../../components/DataTable';
import { mockDFMEADocuments } from '../../../data/mockData';
import type { DFMEADocument } from '../../../data/mockData';
import { Plus, Upload, GitCompare, FileText, Edit, Trash2, Copy, Clock, ListTodo, FileCheck } from 'lucide-react';

const DFMEAList = () => {
  const [dfmeaList] = useState<DFMEADocument[]>(mockDFMEADocuments);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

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
      header: 'DFMEA ID',
      accessor: (doc: DFMEADocument) => (
        <div>
          <div className="font-medium text-gray-900">{doc.id}</div>
          <div className="text-xs text-gray-500">v{doc.version}</div>
        </div>
      )
    },
    {
      header: 'Name / Subsystem',
      accessor: (doc: DFMEADocument) => (
        <div>
          <div className="font-medium text-gray-900">{doc.name}</div>
          <div className="text-xs text-gray-600">{doc.subsystem}</div>
        </div>
      )
    },
    {
      header: 'Owner / Team',
      accessor: (doc: DFMEADocument) => (
        <div>
          <div className="text-sm text-gray-900">{doc.owner}</div>
          <div className="text-xs text-gray-500">{doc.team.length} members</div>
        </div>
      )
    },
    {
      header: 'Rows / Actions',
      accessor: (doc: DFMEADocument) => {
        const totalActions = doc.rows.reduce((sum, row) => sum + row.recommendedActions.length, 0);
        const openActions = doc.rows.reduce((sum, row) =>
          sum + row.recommendedActions.filter(a => a.status === 'open' || a.status === 'in_progress').length, 0
        );
        return (
          <div className="text-sm">
            <div className="text-gray-900">{doc.rows.length} rows</div>
            <div className="text-xs text-gray-600">
              {openActions > 0 && <span className="text-orange-600">{openActions} open</span>}
              {openActions === 0 && totalActions > 0 && <span className="text-green-600">All actions closed</span>}
              {totalActions === 0 && <span className="text-gray-500">No actions</span>}
            </div>
          </div>
        );
      }
    },
    {
      header: 'Status',
      accessor: (doc: DFMEADocument) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusBadge(doc.status)}`}>
          {getStatusLabel(doc.status)}
        </span>
      )
    },
    {
      header: 'Last Modified',
      accessor: (doc: DFMEADocument) => (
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
      accessor: (doc: DFMEADocument) => (
        <div className="flex gap-2">
          <Link to={`/section2/dfmea/${doc.id}/editor`}>
            <Button variant="outline" size="sm">
              <Edit className="w-3 h-3" />
              Edit
            </Button>
          </Link>
          <Link to={`/section2/dfmea/${doc.id}/approval`}>
            <Button variant="outline" size="sm">
              <FileCheck className="w-3 h-3" />
              Approve
            </Button>
          </Link>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S2-01 Design FMEA (DFMEA)"
        description="Identify and mitigate potential design failure modes"
        badge={`${dfmeaList.length} documents`}
        badgeColor="blue"
        actions={
          <div className="flex gap-2">
            <Link to="/section2/dfmea/actions">
              <Button variant="outline" size="sm">
                <ListTodo className="w-4 h-4" />
                Action Tracker
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={() => setShowCompareModal(true)}>
              <GitCompare className="w-4 h-4" />
              Compare Revisions
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowImportModal(true)}>
              <Upload className="w-4 h-4" />
              Import Excel
            </Button>
            <Button variant="primary" size="sm" onClick={() => setShowCreateModal(true)}>
              <Plus className="w-4 h-4" />
              New DFMEA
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
                <p className="text-sm text-gray-600">Total DFMEAs</p>
                <p className="text-2xl font-semibold text-gray-900">{dfmeaList.length}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <FileText className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {dfmeaList.filter(d => d.status === 'approved' || d.status === 'frozen').length}
                </p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">In Review</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {dfmeaList.filter(d => d.status === 'in_review').length}
                </p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Edit className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Draft</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {dfmeaList.filter(d => d.status === 'draft').length}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* DFMEA List Table */}
        <Card title="DFMEA Documents">
          <DataTable
            columns={columns}
            data={dfmeaList}
          />
        </Card>

        {/* AI Insights Card */}
        <Card title="AI Insights & Recommendations">
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="p-2 bg-blue-100 rounded">
                <FileText className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Duplicate Detection</h4>
                <p className="text-xs text-gray-600">
                  2 potential duplicate failure modes found across Chiller Assembly and Valve Assembly DFMEAs.
                  Review for consolidation.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="p-2 bg-yellow-100 rounded">
                <FileText className="w-4 h-4 text-yellow-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">High Severity Alert</h4>
                <p className="text-xs text-gray-600">
                  3 rows with Severity ≥9 without detection controls. Recommend adding fail-safe mechanisms.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
              <div className="p-2 bg-purple-100 rounded">
                <FileText className="w-4 h-4 text-purple-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Suggested Failure Modes</h4>
                <p className="text-xs text-gray-600">
                  Based on similar systems: Consider adding "thermal cycling fatigue" and "corrosion under insulation"
                  to Sensor System DFMEA.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Create DFMEA Modal - Placeholder */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Create New DFMEA</h3>
              <button onClick={() => setShowCreateModal(false)} className="text-gray-400 hover:text-gray-600">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">DFMEA Name</label>
                <input
                  type="text"
                  placeholder="e.g., Coolant Hoses DFMEA"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subsystem</label>
                <input
                  type="text"
                  placeholder="e.g., Coolant Distribution"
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
                <Button variant="primary">Create DFMEA</Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Import Modal - Placeholder */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Import DFMEA from Excel</h3>
              <button onClick={() => setShowImportModal(false)} className="text-gray-400 hover:text-gray-600">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-sm text-gray-600 mb-2">Drag and drop Excel file or click to browse</p>
                <p className="text-xs text-gray-500">Supported: .xlsx, .xls</p>
                <input type="file" accept=".xlsx,.xls" className="hidden" />
                <Button variant="outline" className="mt-4">Browse Files</Button>
              </div>
              <div className="flex gap-3 justify-end pt-4">
                <Button variant="outline" onClick={() => setShowImportModal(false)}>Cancel</Button>
                <Button variant="primary">Import & Normalize</Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Compare Revisions Modal - Placeholder */}
      {showCompareModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-4xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Compare DFMEA Revisions</h3>
              <button onClick={() => setShowCompareModal(false)} className="text-gray-400 hover:text-gray-600">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Baseline Version</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option>DFMEA-001 v2.0</option>
                    <option>DFMEA-001 v1.9</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Compare To</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option>DFMEA-001 v2.1 (Current)</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 justify-end pt-4">
                <Button variant="outline" onClick={() => setShowCompareModal(false)}>Cancel</Button>
                <Button variant="primary">View Comparison</Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default DFMEAList;
