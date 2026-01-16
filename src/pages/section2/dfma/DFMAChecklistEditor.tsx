import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { mockDFMAChecklists, mockDFMEADocuments } from '../../../data/mockData';
import type { DFMAChecklistItem, DFMASection } from '../../../data/mockData';
import { CheckCircle, AlertTriangle, XCircle, FileText, Link as LinkIcon, Calendar, User, Paperclip, ArrowLeft, Save, Send } from 'lucide-react';

const DFMAChecklistEditor = () => {
  const { id } = useParams<{ id: string }>();
  const checklist = mockDFMAChecklists.find(c => c.id === id);
  const [selectedItem, setSelectedItem] = useState<DFMAChecklistItem | null>(null);

  if (!checklist) {
    return <div className="p-6">Checklist not found</div>;
  }

  const getRatingBadge = (rating: string) => {
    const styles = {
      pass: 'bg-green-100 text-green-700 border-green-300',
      concern: 'bg-yellow-100 text-yellow-700 border-yellow-300',
      fail: 'bg-red-100 text-red-700 border-red-300'
    };
    return styles[rating as keyof typeof styles] || styles.pass;
  };

  const getRatingIcon = (rating: string) => {
    const icons = {
      pass: <CheckCircle className="w-4 h-4" />,
      concern: <AlertTriangle className="w-4 h-4" />,
      fail: <XCircle className="w-4 h-4" />
    };
    return icons[rating as keyof typeof icons] || icons.pass;
  };

  const getRatingLabel = (rating: string) => {
    const labels = {
      pass: 'Pass',
      concern: 'Concern',
      fail: 'Fail'
    };
    return labels[rating as keyof typeof labels] || rating;
  };

  const getSectionLabel = (section: DFMASection) => {
    const labels: Record<DFMASection, string> = {
      assembly_accessibility: 'Assembly Accessibility',
      fasteners_torque_access: 'Fasteners / Torque Access',
      part_count_reduction: 'Part Count Reduction',
      standardization: 'Standardization',
      error_proofing: 'Error-Proofing (Poka-Yoke)',
      serviceability: 'Serviceability',
      manufacturability: 'Manufacturability',
      supplier_feasibility: 'Supplier Feasibility',
      cost_drivers: 'Cost Drivers'
    };
    return labels[section] || section;
  };

  // Group items by section
  const itemsBySection = useMemo(() => {
    const groups: Record<DFMASection, DFMAChecklistItem[]> = {
      assembly_accessibility: [],
      fasteners_torque_access: [],
      part_count_reduction: [],
      standardization: [],
      error_proofing: [],
      serviceability: [],
      manufacturability: [],
      supplier_feasibility: [],
      cost_drivers: []
    };

    checklist.checklistItems.forEach(item => {
      groups[item.section].push(item);
    });

    return groups;
  }, [checklist]);

  // Calculate stats
  const stats = useMemo(() => {
    const passCount = checklist.checklistItems.filter(i => i.rating === 'pass').length;
    const concernCount = checklist.checklistItems.filter(i => i.rating === 'concern').length;
    const failCount = checklist.checklistItems.filter(i => i.rating === 'fail').length;
    const total = checklist.checklistItems.length;

    return { passCount, concernCount, failCount, total };
  }, [checklist]);

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title={checklist.name}
        description={`Subsystem: ${checklist.subsystem} | Version ${checklist.version} | ${checklist.status}`}
        badge={`${stats.total} items`}
        badgeColor="blue"
        actions={
          <div className="flex gap-2">
            <Link to="/section2/dfma">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4" />
                Back to List
              </Button>
            </Link>
            <Button variant="outline" size="sm">
              <Save className="w-4 h-4" />
              Save
            </Button>
            <Button variant="primary" size="sm">
              <Send className="w-4 h-4" />
              Submit for Review
            </Button>
          </div>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Summary Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Items</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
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
                <p className="text-2xl font-semibold text-gray-900">{stats.passCount}</p>
                <p className="text-xs text-gray-500">{((stats.passCount / stats.total) * 100).toFixed(0)}%</p>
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
                <p className="text-2xl font-semibold text-gray-900">{stats.concernCount}</p>
                <p className="text-xs text-gray-500">{((stats.concernCount / stats.total) * 100).toFixed(0)}%</p>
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
                <p className="text-2xl font-semibold text-gray-900">{stats.failCount}</p>
                <p className="text-xs text-gray-500">{((stats.failCount / stats.total) * 100).toFixed(0)}%</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Validation Warnings */}
        {stats.failCount > 0 && (
          <Card className="!p-4 border-l-4 border-red-500">
            <div className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Gate 2 Blocker</h4>
                <p className="text-sm text-gray-700">
                  {stats.failCount} checklist item(s) rated as "Fail" require corrective action plan with owner and due date.
                  Gate 2 cannot pass with open "Fail" items without waiver approval.
                </p>
              </div>
            </div>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Checklist Items by Section */}
          <div className="lg:col-span-2 space-y-4">
            {(Object.keys(itemsBySection) as DFMASection[]).map(section => {
              const items = itemsBySection[section];
              if (items.length === 0) return null;

              return (
                <Card key={section} title={getSectionLabel(section)} className="!p-0">
                  <div className="divide-y divide-gray-200">
                    {items.map(item => (
                      <div
                        key={item.id}
                        className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                          selectedItem?.id === item.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                        }`}
                        onClick={() => setSelectedItem(item)}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-xs font-medium text-gray-500">{item.id}</span>
                              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium border ${getRatingBadge(item.rating)}`}>
                                {getRatingIcon(item.rating)}
                                {getRatingLabel(item.rating)}
                              </span>
                              {item.linkedDFMEARow && (
                                <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs bg-purple-100 text-purple-700 border border-purple-300">
                                  <LinkIcon className="w-3 h-3" />
                                  DFMEA Link
                                </span>
                              )}
                            </div>
                            <p className="text-sm font-medium text-gray-900 mb-1">{item.question}</p>
                            <p className="text-sm text-gray-600">{item.notes}</p>
                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <User className="w-3 h-3" />
                                {item.owner}
                              </span>
                              {item.dueDate && (
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  Due: {new Date(item.dueDate).toLocaleDateString()}
                                </span>
                              )}
                              {item.evidenceLinks.length > 0 && (
                                <span className="flex items-center gap-1">
                                  <Paperclip className="w-3 h-3" />
                                  {item.evidenceLinks.length} files
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Right Column: Item Details Panel */}
          <div className="space-y-4">
            {selectedItem ? (
              <>
                <Card title="Item Details">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Item ID</label>
                      <input
                        type="text"
                        value={selectedItem.id}
                        readOnly
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
                      <input
                        type="text"
                        value={getSectionLabel(selectedItem.section)}
                        readOnly
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Question</label>
                      <textarea
                        value={selectedItem.question}
                        readOnly
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                      <select
                        value={selectedItem.rating}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="pass">Pass</option>
                        <option value="concern">Concern</option>
                        <option value="fail">Fail</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                      <textarea
                        value={selectedItem.notes}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Owner</label>
                      <select
                        value={selectedItem.owner}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option>Manufacturing Engineering</option>
                        <option>Design Engineering</option>
                        <option>Quality Engineering</option>
                        <option>Cost Engineering</option>
                        <option>Purchasing</option>
                      </select>
                    </div>

                    {(selectedItem.rating === 'fail' || selectedItem.rating === 'concern') && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Due Date {selectedItem.rating === 'fail' && <span className="text-red-600">*</span>}
                        </label>
                        <input
                          type="date"
                          value={selectedItem.dueDate || ''}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        {selectedItem.rating === 'fail' && !selectedItem.dueDate && (
                          <p className="text-xs text-red-600 mt-1">Required for "Fail" rating</p>
                        )}
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Linked DFMEA Row</label>
                      <select
                        value={selectedItem.linkedDFMEARow || ''}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">None</option>
                        {mockDFMEADocuments.flatMap(doc =>
                          doc.rows.map(row => (
                            <option key={row.id} value={row.id}>
                              {doc.id} - {row.failureMode.substring(0, 40)}...
                            </option>
                          ))
                        )}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Evidence Links</label>
                      <div className="space-y-2">
                        {selectedItem.evidenceLinks.map((link, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                            <Paperclip className="w-4 h-4" />
                            <span className="flex-1 truncate">{link}</span>
                          </div>
                        ))}
                        <Button variant="outline" size="sm" className="w-full">
                          <Paperclip className="w-4 h-4" />
                          Add Evidence
                        </Button>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4">
                      <Button variant="outline" className="flex-1">Cancel</Button>
                      <Button variant="primary" className="flex-1">Save Changes</Button>
                    </div>
                  </div>
                </Card>
              </>
            ) : (
              <Card>
                <div className="text-center py-8 text-gray-500">
                  <FileText className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                  <p className="text-sm">Select a checklist item to view details</p>
                </div>
              </Card>
            )}

            {/* AI Suggestions */}
            <Card title="AI Suggestions">
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">Fastener Optimization</h4>
                  <p className="text-xs text-gray-600">
                    Consider standardizing all M5 and M8 fasteners to M6. Reduces assembly time by ~15% and inventory complexity.
                  </p>
                </div>

                <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">Similar Issue Detected</h4>
                  <p className="text-xs text-gray-600">
                    This accessibility issue is similar to DFMEA-001-R003. Consider linking for traceability.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DFMAChecklistEditor;
