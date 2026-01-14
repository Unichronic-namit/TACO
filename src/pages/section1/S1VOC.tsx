import { useState } from 'react';
import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import DataTable from '../../components/DataTable';
import { mockVOCItems } from '../../data/mockData';
import { Plus, Download, Upload, Filter, X, FileText, Link as LinkIcon } from 'lucide-react';

const S1VOC = () => {
  const [vocItems] = useState(mockVOCItems);
  const [filteredItems, setFilteredItems] = useState(mockVOCItems);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedVOC, setSelectedVOC] = useState<typeof mockVOCItems[0] | null>(null);
  const [showDetailPanel, setShowDetailPanel] = useState(false);
  const [activeTab, setActiveTab] = useState<'voc-items' | 'integration'>('voc-items');

  // Filters
  const [filterCustomerType, setFilterCustomerType] = useState<'All' | 'Internal' | 'External'>('All');
  const [filterIntegrationStatus, setFilterIntegrationStatus] = useState<'All' | 'Pending' | 'In QFD' | 'Addressed'>('All');
  const [filterCollectionMethod, setFilterCollectionMethod] = useState<string>('All');

  // Apply filters
  const applyFilters = () => {
    let filtered = vocItems;

    if (filterCustomerType !== 'All') {
      filtered = filtered.filter(item => item.customerType === filterCustomerType);
    }

    if (filterIntegrationStatus !== 'All') {
      filtered = filtered.filter(item => item.integrationStatus === filterIntegrationStatus);
    }

    if (filterCollectionMethod !== 'All') {
      filtered = filtered.filter(item => item.collectionMethod === filterCollectionMethod);
    }

    setFilteredItems(filtered);
  };

  const resetFilters = () => {
    setFilterCustomerType('All');
    setFilterIntegrationStatus('All');
    setFilterCollectionMethod('All');
    setFilteredItems(vocItems);
  };

  const columns = [
    { header: 'VOC ID', accessor: 'id' as const },
    {
      header: 'Customer Type',
      accessor: (row: typeof mockVOCItems[0]) => (
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
          row.customerType === 'Internal' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
        }`}>
          {row.customerType}
        </span>
      ),
    },
    { header: 'VOC Statement', accessor: 'vocStatement' as const, className: 'max-w-md' },
    {
      header: 'Type',
      accessor: (row: typeof mockVOCItems[0]) => (
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
          row.requirementType === 'Stated' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
        }`}>
          {row.requirementType}
        </span>
      ),
    },
    {
      header: 'Importance',
      accessor: (row: typeof mockVOCItems[0]) => (
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < row.importance ? 'bg-orange-500' : 'bg-gray-200'
              }`}
            />
          ))}
          <span className="ml-2 text-xs text-gray-600">{row.importance}/5</span>
        </div>
      ),
    },
    { header: 'Collection Method', accessor: 'collectionMethod' as const, className: 'text-xs' },
    {
      header: 'Integration',
      accessor: (row: typeof mockVOCItems[0]) => (
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
          row.integrationStatus === 'Addressed' ? 'bg-green-100 text-green-700' :
          row.integrationStatus === 'In QFD' ? 'bg-blue-100 text-blue-700' :
          'bg-gray-100 text-gray-700'
        }`}>
          {row.integrationStatus}
        </span>
      ),
    },
  ];

  const handleRowClick = (row: typeof mockVOCItems[0]) => {
    setSelectedVOC(row);
    setShowDetailPanel(true);
  };

  const externalCount = vocItems.filter(v => v.customerType === 'External').length;
  const internalCount = vocItems.filter(v => v.customerType === 'Internal').length;
  const criticalCount = vocItems.filter(v => v.importance === 5).length;
  const pendingIntegration = vocItems.filter(v => v.integrationStatus === 'Pending').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-01 Voice of Customer (VOC)"
        description="Capture and manage customer requirements from multiple sources"
        badge={`${vocItems.length} items`}
        badgeColor="blue"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Upload className="w-4 h-4 mr-2" />
              AI Extract from RFQ
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Button variant="primary" size="sm" onClick={() => setShowAddModal(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add VOC Item
            </Button>
          </div>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* VOC Process Flow - At Very Top */}
        <Card title="VOC Process Flow">
          <div className="flex items-center justify-between gap-4">
            <ProcessStep number={1} label="Identify" description="Internal & External Customers" active />
            <div className="flex-1 h-0.5 bg-blue-500"></div>
            <ProcessStep number={2} label="Collect" description="Surveys, Interviews, Data" active />
            <div className="flex-1 h-0.5 bg-blue-500"></div>
            <ProcessStep number={3} label="Analyze" description="Prioritize & Classify" active />
            <div className="flex-1 h-0.5 bg-gray-300"></div>
            <ProcessStep number={4} label="Integrate" description="Translate to QFD" />
            <div className="flex-1 h-0.5 bg-gray-300"></div>
            <ProcessStep number={5} label="Maintain" description="Review & Update" />
          </div>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <Card className="!p-4">
            <p className="text-sm text-gray-600 mb-1">Total VOC</p>
            <p className="text-2xl font-semibold text-gray-900">{vocItems.length}</p>
          </Card>
          <Card className="!p-4">
            <p className="text-sm text-gray-600 mb-1">External</p>
            <p className="text-2xl font-semibold text-blue-600">{externalCount}</p>
          </Card>
          <Card className="!p-4">
            <p className="text-sm text-gray-600 mb-1">Internal</p>
            <p className="text-2xl font-semibold text-purple-600">{internalCount}</p>
          </Card>
          <Card className="!p-4">
            <p className="text-sm text-gray-600 mb-1">Critical (5)</p>
            <p className="text-2xl font-semibold text-red-600">{criticalCount}</p>
          </Card>
          <Card className="!p-4">
            <p className="text-sm text-gray-600 mb-1">Pending Integration</p>
            <p className="text-2xl font-semibold text-yellow-600">{pendingIntegration}</p>
          </Card>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('voc-items')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'voc-items'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              VOC Items & Filters
            </button>
            <button
              onClick={() => setActiveTab('integration')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'integration'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              VOC → QFD Integration Tracking
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'voc-items' && (
          <div className="space-y-6">
            {/* Filters */}
            <Card title="Filters">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Customer Type</label>
                  <select
                    value={filterCustomerType}
                    onChange={(e) => setFilterCustomerType(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="All">All</option>
                    <option value="External">External</option>
                    <option value="Internal">Internal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Integration Status</label>
                  <select
                    value={filterIntegrationStatus}
                    onChange={(e) => setFilterIntegrationStatus(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="All">All</option>
                    <option value="Pending">Pending</option>
                    <option value="In QFD">In QFD</option>
                    <option value="Addressed">Addressed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Collection Method</label>
                  <select
                    value={filterCollectionMethod}
                    onChange={(e) => setFilterCollectionMethod(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="All">All</option>
                    <option value="Personal Interview">Personal Interview</option>
                    <option value="Phone Interview">Phone Interview</option>
                    <option value="Survey">Survey</option>
                    <option value="Focus Group">Focus Group</option>
                    <option value="Dealer Feedback Session">Dealer Meeting</option>
                    <option value="Field Data Analysis">Field Data</option>
                  </select>
                </div>

                <div className="flex items-end gap-2">
                  <Button variant="primary" size="sm" onClick={applyFilters}>
                    <Filter className="w-4 h-4 mr-2" />
                    Apply
                  </Button>
                  <Button variant="outline" size="sm" onClick={resetFilters}>
                    Reset
                  </Button>
                </div>
              </div>

              {filteredItems.length !== vocItems.length && (
                <div className="mt-3 text-sm text-gray-600">
                  Showing {filteredItems.length} of {vocItems.length} items
                </div>
              )}
            </Card>

            {/* VOC Table */}
            <Card title="VOC Items (Click row for details)">
              <DataTable
                data={filteredItems}
                columns={columns}
                onRowClick={handleRowClick}
              />
            </Card>
          </div>
        )}

        {activeTab === 'integration' && (
          <div className="space-y-6">
            {/* Integration Tracking */}
            <Card title="VOC → QFD Integration Tracking">
              <div className="space-y-2">
                {vocItems.filter(v => v.integrationStatus !== 'Pending').map(voc => (
                  <div key={voc.id} className="flex items-start gap-3 p-3 border border-gray-200 rounded hover:border-blue-300">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm text-gray-900">{voc.id}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          voc.integrationStatus === 'Addressed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {voc.integrationStatus}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{voc.vocStatement}</p>

                      {voc.linkedQFDHows.length > 0 && (
                        <div className="flex items-center gap-2 text-xs">
                          <LinkIcon className="w-3 h-3 text-blue-500" />
                          <span className="text-gray-600">Linked to QFD:</span>
                          {voc.linkedQFDHows.map(how => (
                            <span key={how} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded font-medium">
                              {how}
                            </span>
                          ))}
                        </div>
                      )}

                      {voc.translatedToSpec && (
                        <p className="text-xs text-gray-600 mt-1">
                          <span className="font-medium">Spec:</span> {voc.translatedToSpec}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Detail Panel */}
      {showDetailPanel && selectedVOC && (
        <div className="fixed inset-y-0 right-0 w-1/2 bg-white shadow-2xl z-50 overflow-y-auto">
          <div className="p-6">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{selectedVOC.id}</h2>
                <div className="flex gap-2 mt-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    selectedVOC.customerType === 'Internal' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {selectedVOC.customerType}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    selectedVOC.requirementType === 'Stated' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {selectedVOC.requirementType}
                  </span>
                </div>
              </div>
              <button onClick={() => setShowDetailPanel(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <DetailSection label="VOC Statement">
                <p className="text-gray-900">{selectedVOC.vocStatement}</p>
              </DetailSection>

              <div className="grid grid-cols-2 gap-4">
                <DetailSection label="Source Type">
                  <p className="text-gray-900">{selectedVOC.sourceType}</p>
                </DetailSection>
                <DetailSection label="Collection Method">
                  <p className="text-gray-900">{selectedVOC.collectionMethod}</p>
                </DetailSection>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <DetailSection label="Customer Segment">
                  <p className="text-gray-900">{selectedVOC.customerSegment}</p>
                </DetailSection>
                <DetailSection label="Program">
                  <p className="text-gray-900">{selectedVOC.customerProgram}</p>
                </DetailSection>
              </div>

              <DetailSection label="Importance">
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`w-3 h-3 rounded-full ${
                        i < selectedVOC.importance ? 'bg-orange-500' : 'bg-gray-200'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm font-medium">{selectedVOC.importance}/5</span>
                </div>
              </DetailSection>

              <hr />

              <h3 className="font-semibold text-gray-900">Collection Details</h3>

              <div className="grid grid-cols-3 gap-4">
                <DetailSection label="Sample Size">
                  <p className="text-gray-900">{selectedVOC.sampleSize}</p>
                </DetailSection>
                <DetailSection label="Response Rate">
                  <p className="text-gray-900">{selectedVOC.responseRate}</p>
                </DetailSection>
                <DetailSection label="Confidence">
                  <p className="text-gray-900">{selectedVOC.confidenceLevel}</p>
                </DetailSection>
              </div>

              <DetailSection label="Collected By">
                <p className="text-gray-900">{selectedVOC.collectedBy}</p>
              </DetailSection>

              <div className="grid grid-cols-2 gap-4">
                <DetailSection label="Created Date">
                  <p className="text-gray-900">{selectedVOC.createdDate}</p>
                </DetailSection>
                <DetailSection label="Last Reviewed">
                  <p className="text-gray-900">{selectedVOC.lastReviewedDate}</p>
                </DetailSection>
              </div>

              <DetailSection label="Interview Notes / Raw Data">
                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">{selectedVOC.interviewNotes}</p>
              </DetailSection>

              <DetailSection label="Attachments">
                <div className="space-y-1">
                  {selectedVOC.rawDataAttachments.map((file, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 cursor-pointer">
                      <FileText className="w-4 h-4" />
                      <span>{file}</span>
                    </div>
                  ))}
                </div>
              </DetailSection>

              <hr />

              <h3 className="font-semibold text-gray-900">Integration Tracking</h3>

              <DetailSection label="Integration Status">
                <span className={`px-3 py-1 rounded text-sm font-medium ${
                  selectedVOC.integrationStatus === 'Addressed' ? 'bg-green-100 text-green-700' :
                  selectedVOC.integrationStatus === 'In QFD' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {selectedVOC.integrationStatus}
                </span>
              </DetailSection>

              {selectedVOC.linkedQFDHows.length > 0 && (
                <DetailSection label="Linked QFD Hows">
                  <div className="flex gap-2">
                    {selectedVOC.linkedQFDHows.map(how => (
                      <span key={how} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm font-medium">
                        {how}
                      </span>
                    ))}
                  </div>
                </DetailSection>
              )}

              <DetailSection label="Translated to Specification">
                <p className="text-gray-900">{selectedVOC.translatedToSpec}</p>
              </DetailSection>

              <DetailSection label="Design Impact">
                <p className="text-gray-900">{selectedVOC.designImpact}</p>
              </DetailSection>

              <DetailSection label="Tags">
                <div className="flex flex-wrap gap-1">
                  {selectedVOC.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </DetailSection>

              <DetailSection label="Notes">
                <p className="text-gray-700">{selectedVOC.notes}</p>
              </DetailSection>
            </div>

            <div className="mt-6 flex gap-2">
              <Button variant="primary" size="sm">Edit VOC Item</Button>
              <Button variant="outline" size="sm" onClick={() => setShowDetailPanel(false)}>Close</Button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal - Comprehensive */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Add VOC Item</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Customer Type *</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                  <option>External</option>
                  <option>Internal</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Requirement Type *</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                  <option>Stated</option>
                  <option>Unstated</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Source Type *</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                  <option>Customer Interview</option>
                  <option>Market Research</option>
                  <option>Warranty & Field Issues</option>
                  <option>Internal Team Experience</option>
                  <option>Dealer Meeting</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Collection Method *</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                  <option>Personal Interview</option>
                  <option>Phone Interview</option>
                  <option>Survey</option>
                  <option>Focus Group</option>
                  <option>Dealer Feedback Session</option>
                  <option>Field Data Analysis</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">VOC Statement *</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  rows={3}
                  placeholder="Enter customer requirement..."
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Importance (1-5) *</label>
                <input type="range" min="1" max="5" className="w-full" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sample Size</label>
                <input type="number" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Response Rate</label>
                <input type="text" placeholder="e.g., 93%" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confidence Level</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Interview Notes / Raw Data</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  rows={3}
                  placeholder="Detailed notes from interview or survey..."
                ></textarea>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-6 mt-6 border-t">
              <Button variant="outline" onClick={() => setShowAddModal(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setShowAddModal(false)}>Add VOC Item</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper Components
const ProcessStep = ({ number, label, description, active = false }: { number: number; label: string; description: string; active?: boolean }) => (
  <div className="flex flex-col items-center text-center">
    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold mb-2 ${
      active ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-500'
    }`}>
      {number}
    </div>
    <p className={`text-sm font-medium ${active ? 'text-gray-900' : 'text-gray-500'}`}>{label}</p>
    <p className="text-xs text-gray-500">{description}</p>
  </div>
);

const DetailSection = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    {children}
  </div>
);

export default S1VOC;
