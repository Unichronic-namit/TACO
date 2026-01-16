import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { mockDFMEADocuments, calculateRPN } from '../../../data/mockData';
import type { DFMEARow, DFMEAAction } from '../../../data/mockData';
import { ArrowLeft, Plus, Save, AlertTriangle, CheckCircle, Clock, X, Edit2, Trash2 } from 'lucide-react';

const DFMEAEditor = () => {
  const { id } = useParams<{ id: string }>();
  const dfmea = mockDFMEADocuments.find(d => d.id === id);

  const [rows, setRows] = useState<DFMEARow[]>(dfmea?.rows || []);
  const [selectedRow, setSelectedRow] = useState<DFMEARow | null>(null);
  const [showRightPanel, setShowRightPanel] = useState(false);
  const [showAddRowModal, setShowAddRowModal] = useState(false);

  if (!dfmea) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <Card>
          <div className="text-center py-12">
            <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-gray-600">DFMEA document not found</p>
            <Link to="/section2/dfmea">
              <Button className="mt-4">Back to DFMEA List</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const handleRowClick = (row: DFMEARow) => {
    setSelectedRow(row);
    setShowRightPanel(true);
  };

  const getRPNColor = (rpn: number) => {
    if (rpn >= 200) return 'bg-red-100 text-red-700 font-semibold';
    if (rpn >= 100) return 'bg-orange-100 text-orange-700 font-semibold';
    if (rpn >= 50) return 'bg-yellow-100 text-yellow-700';
    return 'bg-green-100 text-green-700';
  };

  const getSeverityColor = (severity: number) => {
    if (severity >= 9) return 'bg-red-100 text-red-700 font-semibold';
    if (severity >= 7) return 'bg-orange-100 text-orange-700';
    if (severity >= 5) return 'bg-yellow-100 text-yellow-700';
    return 'bg-green-100 text-green-700';
  };

  const getActionStatusBadge = (actions: DFMEAAction[]) => {
    if (actions.length === 0) return <span className="text-xs text-gray-400">No actions</span>;

    const openCount = actions.filter(a => a.status === 'open').length;
    const inProgressCount = actions.filter(a => a.status === 'in_progress').length;
    const completedCount = actions.filter(a => a.status === 'completed').length;

    return (
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-gray-900">{actions.length} action{actions.length > 1 ? 's' : ''}</div>
        <div className="flex gap-1 flex-wrap">
          {completedCount > 0 && (
            <span className="px-1.5 py-0.5 bg-green-100 text-green-700 rounded text-xs">
              {completedCount} done
            </span>
          )}
          {inProgressCount > 0 && (
            <span className="px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
              {inProgressCount} active
            </span>
          )}
          {openCount > 0 && (
            <span className="px-1.5 py-0.5 bg-orange-100 text-orange-700 rounded text-xs">
              {openCount} open
            </span>
          )}
        </div>
      </div>
    );
  };

  const getRowStatusIcon = (row: DFMEARow) => {
    // Validation: High severity (≥9) requires actions OR waiver
    if (row.severity >= 9 && row.recommendedActions.length === 0 && !row.waiverReason) {
      return <AlertTriangle className="w-4 h-4 text-red-500" title="High severity requires actions or waiver" />;
    }

    // Validation: Missing S/O/D
    if (!row.severity || !row.occurrence || !row.detection) {
      return <AlertTriangle className="w-4 h-4 text-orange-500" title="S/O/D ratings required" />;
    }

    if (row.status === 'approved') {
      return <CheckCircle className="w-4 h-4 text-green-500" title="Approved" />;
    }

    if (row.status === 'in_review') {
      return <Clock className="w-4 h-4 text-blue-500" title="In Review" />;
    }

    return <Edit2 className="w-4 h-4 text-gray-400" title="Draft" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title={`${dfmea.name} - Editor`}
        description={`${dfmea.subsystem} | Version ${dfmea.version}`}
        badge={dfmea.status}
        badgeColor={
          dfmea.status === 'approved' ? 'green' :
          dfmea.status === 'in_review' ? 'blue' :
          dfmea.status === 'frozen' ? 'purple' : 'gray'
        }
        actions={
          <div className="flex gap-2">
            <Link to="/section2/dfmea">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4" />
                Back to List
              </Button>
            </Link>
            <Button variant="outline" size="sm">
              <Save className="w-4 h-4" />
              Save Draft
            </Button>
            <Button variant="primary" size="sm" onClick={() => setShowAddRowModal(true)}>
              <Plus className="w-4 h-4" />
              Add Row
            </Button>
          </div>
        }
      />

      <div className="p-6 max-w-full mx-auto">
        <div className="flex gap-6">
          {/* Main Grid Area */}
          <div className={`flex-1 ${showRightPanel ? 'w-2/3' : 'w-full'} transition-all`}>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card className="!p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Edit2 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Rows</p>
                    <p className="text-2xl font-semibold text-gray-900">{rows.length}</p>
                  </div>
                </div>
              </Card>

              <Card className="!p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">High RPN (≥200)</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {rows.filter(r => r.rpn >= 200).length}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="!p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Open Actions</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {rows.reduce((sum, row) =>
                        sum + row.recommendedActions.filter(a => a.status === 'open' || a.status === 'in_progress').length, 0
                      )}
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="!p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Approved Rows</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {rows.filter(r => r.status === 'approved').length}
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* AI Suggestions Card */}
            <Card title="AI Suggestions" className="mb-6">
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="p-2 bg-purple-100 rounded">
                    <AlertTriangle className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">Suggested Failure Mode</h4>
                    <p className="text-xs text-gray-600 mb-2">
                      Consider adding: "Thermal cycling fatigue" for Chiller Assembly based on similar BTMS systems
                    </p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">Add to DFMEA</Button>
                      <Button variant="outline" size="sm">Dismiss</Button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="p-2 bg-blue-100 rounded">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">Duplicate Detection</h4>
                    <p className="text-xs text-gray-600">
                      Row DFMEA-001-R001 (Gasket seal failure) appears similar to DFMEA-002-R002. Consider consolidating.
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* DFMEA Grid */}
            <Card title={`DFMEA Rows (${rows.length})`}>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[200px]">
                        Item / Function
                      </th>
                      <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[180px]">
                        Failure Mode
                      </th>
                      <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[180px]">
                        Effects of Failure
                      </th>
                      <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        S
                      </th>
                      <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[180px]">
                        Cause / Mechanism
                      </th>
                      <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        O
                      </th>
                      <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[150px]">
                        Prevention Controls
                      </th>
                      <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[150px]">
                        Detection Controls
                      </th>
                      <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        D
                      </th>
                      <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        RPN
                      </th>
                      <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">
                        Actions
                      </th>
                      <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Post-Action RPN
                      </th>
                      <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {rows.length === 0 ? (
                      <tr>
                        <td colSpan={14} className="px-6 py-12 text-center text-sm text-gray-500">
                          <Edit2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                          <p>No DFMEA rows yet</p>
                          <p className="text-xs mt-2">Click "Add Row" to create your first failure mode analysis</p>
                        </td>
                      </tr>
                    ) : (
                      rows.map((row) => (
                        <tr
                          key={row.id}
                          onClick={() => handleRowClick(row)}
                          className="hover:bg-gray-50 cursor-pointer"
                        >
                          <td className="px-3 py-4 text-sm">
                            {getRowStatusIcon(row)}
                          </td>
                          <td className="px-3 py-4 text-sm text-gray-900">
                            <div className="line-clamp-2">{row.itemFunction}</div>
                          </td>
                          <td className="px-3 py-4 text-sm text-gray-700">
                            <div className="line-clamp-2">{row.failureMode}</div>
                          </td>
                          <td className="px-3 py-4 text-sm text-gray-700">
                            <div className="line-clamp-2">{row.effectsOfFailure}</div>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <span className={`px-2 py-1 rounded text-xs ${getSeverityColor(row.severity)}`}>
                              {row.severity}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-sm text-gray-700">
                            <div className="line-clamp-2">{row.causeMechanism}</div>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                              {row.occurrence}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-sm text-gray-700">
                            <div className="line-clamp-2">{row.currentPreventionControls}</div>
                          </td>
                          <td className="px-3 py-4 text-sm text-gray-700">
                            <div className="line-clamp-2">{row.currentDetectionControls}</div>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                              {row.detection}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-center">
                            <span className={`px-2 py-1 rounded text-xs ${getRPNColor(row.rpn)}`}>
                              {row.rpn}
                            </span>
                          </td>
                          <td className="px-3 py-4 text-sm">
                            {getActionStatusBadge(row.recommendedActions)}
                          </td>
                          <td className="px-3 py-4 text-center">
                            {row.postActionRPN ? (
                              <div className="flex flex-col items-center gap-1">
                                <span className={`px-2 py-1 rounded text-xs ${getRPNColor(row.postActionRPN)}`}>
                                  {row.postActionRPN}
                                </span>
                                <span className="text-xs text-gray-500">
                                  S{row.postActionSeverity} × O{row.postActionOccurrence} × D{row.postActionDetection}
                                </span>
                              </div>
                            ) : (
                              <span className="text-xs text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-3 py-4 text-center">
                            <div className="flex gap-1 justify-center">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleRowClick(row);
                                }}
                              >
                                <Edit2 className="w-3 h-3" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // Delete functionality
                                }}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Right Panel - Row Details */}
          {showRightPanel && selectedRow && (
            <div className="w-1/3 min-w-[400px]">
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Row Details</h3>
                  <button
                    onClick={() => setShowRightPanel(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto pr-2">
                  {/* Row ID */}
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Row ID</label>
                    <div className="text-sm font-mono text-gray-900">{selectedRow.id}</div>
                  </div>

                  {/* Item / Function */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Item / Function *</label>
                    <textarea
                      value={selectedRow.itemFunction}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                      rows={2}
                      readOnly
                    />
                  </div>

                  {/* Failure Mode */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Failure Mode *</label>
                    <textarea
                      value={selectedRow.failureMode}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                      rows={2}
                      readOnly
                    />
                  </div>

                  {/* Effects of Failure */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Effects of Failure *</label>
                    <textarea
                      value={selectedRow.effectsOfFailure}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                      rows={3}
                      readOnly
                    />
                  </div>

                  {/* Severity */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Severity (S) * (1-10)</label>
                    <input
                      type="number"
                      value={selectedRow.severity}
                      min="1"
                      max="10"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                      readOnly
                    />
                  </div>

                  {/* Cause / Mechanism */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Cause / Mechanism *</label>
                    <textarea
                      value={selectedRow.causeMechanism}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                      rows={3}
                      readOnly
                    />
                  </div>

                  {/* Occurrence */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Occurrence (O) * (1-10)</label>
                    <input
                      type="number"
                      value={selectedRow.occurrence}
                      min="1"
                      max="10"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                      readOnly
                    />
                  </div>

                  {/* Prevention Controls */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Current Prevention Controls *</label>
                    <textarea
                      value={selectedRow.currentPreventionControls}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                      rows={2}
                      readOnly
                    />
                  </div>

                  {/* Detection Controls */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Current Detection Controls *</label>
                    <textarea
                      value={selectedRow.currentDetectionControls}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                      rows={2}
                      readOnly
                    />
                  </div>

                  {/* Detection */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Detection (D) * (1-10)</label>
                    <input
                      type="number"
                      value={selectedRow.detection}
                      min="1"
                      max="10"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                      readOnly
                    />
                  </div>

                  {/* RPN Display */}
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="text-xs font-medium text-gray-500 mb-1">Risk Priority Number (RPN)</div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1.5 rounded text-lg font-semibold ${getRPNColor(selectedRow.rpn)}`}>
                        {selectedRow.rpn}
                      </span>
                      <span className="text-sm text-gray-600">
                        = {selectedRow.severity} × {selectedRow.occurrence} × {selectedRow.detection}
                      </span>
                    </div>
                  </div>

                  {/* Recommended Actions */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-xs font-medium text-gray-700">Recommended Actions</label>
                      <Button variant="outline" size="sm">
                        <Plus className="w-3 h-3" />
                        Add Action
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {selectedRow.recommendedActions.length === 0 ? (
                        <div className="text-xs text-gray-500 italic p-3 border border-dashed border-gray-300 rounded">
                          No actions defined
                          {selectedRow.severity >= 9 && !selectedRow.waiverReason && (
                            <div className="mt-2 text-red-600 font-medium">
                              ⚠ High severity (≥9) requires actions or waiver
                            </div>
                          )}
                        </div>
                      ) : (
                        selectedRow.recommendedActions.map((action) => (
                          <div key={action.id} className="p-3 border border-gray-200 rounded-lg">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="text-sm font-medium text-gray-900">{action.description}</div>
                                <div className="text-xs text-gray-500 mt-1">
                                  Owner: {action.owner} | Due: {new Date(action.dueDate).toLocaleDateString()}
                                </div>
                              </div>
                              <span className={`px-2 py-1 rounded text-xs font-medium ${
                                action.status === 'completed' ? 'bg-green-100 text-green-700' :
                                action.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                                action.status === 'cancelled' ? 'bg-gray-100 text-gray-700' :
                                'bg-orange-100 text-orange-700'
                              }`}>
                                {action.status.replace('_', ' ')}
                              </span>
                            </div>
                            {action.evidence && (
                              <div className="text-xs text-gray-600 mt-2">
                                Evidence: {action.evidence}
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Post-Action Ratings */}
                  {selectedRow.postActionRPN && (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <div className="text-xs font-medium text-green-900 mb-2">Post-Action Assessment</div>
                      <div className="grid grid-cols-3 gap-2 mb-2">
                        <div>
                          <div className="text-xs text-gray-600">S</div>
                          <div className="text-sm font-semibold">{selectedRow.postActionSeverity}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-600">O</div>
                          <div className="text-sm font-semibold">{selectedRow.postActionOccurrence}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-600">D</div>
                          <div className="text-sm font-semibold">{selectedRow.postActionDetection}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-600">Post-Action RPN:</span>
                        <span className={`px-2 py-1 rounded text-sm font-semibold ${getRPNColor(selectedRow.postActionRPN)}`}>
                          {selectedRow.postActionRPN}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Waiver Reason */}
                  {selectedRow.waiverReason && (
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div className="text-xs font-medium text-yellow-900 mb-1">Waiver Justification</div>
                      <div className="text-xs text-gray-700">{selectedRow.waiverReason}</div>
                    </div>
                  )}

                  {/* Row Status */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Row Status</label>
                    <select
                      value={selectedRow.status}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                      disabled
                    >
                      <option value="draft">Draft</option>
                      <option value="in_review">In Review</option>
                      <option value="approved">Approved</option>
                      <option value="frozen">Frozen</option>
                    </select>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Created</label>
                      <div className="text-xs text-gray-700">{new Date(selectedRow.createdDate).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Modified</label>
                      <div className="text-xs text-gray-700">{new Date(selectedRow.modifiedDate).toLocaleDateString()}</div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-4 border-t">
                    <Button variant="primary" className="flex-1">
                      <Save className="w-4 h-4" />
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setShowRightPanel(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Add Row Modal - Placeholder */}
      {showAddRowModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-3xl max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Add New DFMEA Row</h3>
              <button onClick={() => setShowAddRowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  New row creation form will appear here with all required fields for failure mode analysis.
                </p>
              </div>
              <div className="flex gap-3 justify-end pt-4">
                <Button variant="outline" onClick={() => setShowAddRowModal(false)}>Cancel</Button>
                <Button variant="primary">Create Row</Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default DFMEAEditor;
