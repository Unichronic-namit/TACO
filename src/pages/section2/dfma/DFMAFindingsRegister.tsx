import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { mockDFMAFindings, mockDFMAChecklists } from '../../../data/mockData';
import type { DFMAFinding } from '../../../data/mockData';
import { ArrowLeft, Download, Filter, AlertTriangle, CheckCircle, Clock, XCircle, FileText, Calendar, User, Users, Paperclip } from 'lucide-react';

const DFMAFindingsRegister = () => {
  const [findings] = useState<DFMAFinding[]>(mockDFMAFindings);
  const [selectedFinding, setSelectedFinding] = useState<DFMAFinding | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');

  const getSeverityBadge = (severity: string) => {
    const styles = {
      low: 'bg-blue-100 text-blue-700 border-blue-300',
      medium: 'bg-yellow-100 text-yellow-700 border-yellow-300',
      high: 'bg-orange-100 text-orange-700 border-orange-300',
      critical: 'bg-red-100 text-red-700 border-red-300'
    };
    return styles[severity as keyof typeof styles] || styles.low;
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      open: 'bg-gray-100 text-gray-700',
      in_progress: 'bg-blue-100 text-blue-700',
      resolved: 'bg-green-100 text-green-700',
      closed: 'bg-purple-100 text-purple-700'
    };
    return styles[status as keyof typeof styles] || styles.open;
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      open: <AlertTriangle className="w-4 h-4" />,
      in_progress: <Clock className="w-4 h-4" />,
      resolved: <CheckCircle className="w-4 h-4" />,
      closed: <XCircle className="w-4 h-4" />
    };
    return icons[status as keyof typeof icons] || icons.open;
  };

  const getStatusLabel = (status: string) => {
    const labels = {
      open: 'Open',
      in_progress: 'In Progress',
      resolved: 'Resolved',
      closed: 'Closed'
    };
    return labels[status as keyof typeof labels] || status;
  };

  const getSeverityLabel = (severity: string) => {
    const labels = {
      low: 'Low',
      medium: 'Medium',
      high: 'High',
      critical: 'Critical'
    };
    return labels[severity as keyof typeof labels] || severity;
  };

  // Filter findings
  const filteredFindings = useMemo(() => {
    return findings.filter(finding => {
      const statusMatch = filterStatus === 'all' || finding.status === filterStatus;
      const severityMatch = filterSeverity === 'all' || finding.severity === filterSeverity;
      return statusMatch && severityMatch;
    });
  }, [findings, filterStatus, filterSeverity]);

  // Calculate stats
  const stats = useMemo(() => {
    const total = findings.length;
    const openCount = findings.filter(f => f.status === 'open').length;
    const inProgressCount = findings.filter(f => f.status === 'in_progress').length;
    const resolvedCount = findings.filter(f => f.status === 'resolved').length;
    const criticalCount = findings.filter(f => f.severity === 'critical').length;

    return { total, openCount, inProgressCount, resolvedCount, criticalCount };
  }, [findings]);

  const handleExportSummary = () => {
    // Placeholder for export functionality
    alert('Export DFMA Summary Report - Feature coming soon');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="DFMA Findings Register (8D Tracker)"
        description="Track and resolve manufacturing & assembly issues with 8D methodology"
        badge={`${stats.total} findings`}
        badgeColor="orange"
        actions={
          <div className="flex gap-2">
            <Link to="/section2/dfma">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4" />
                Back to Checklists
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={handleExportSummary}>
              <Download className="w-4 h-4" />
              Export Summary
            </Button>
          </div>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Summary Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Findings</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Open</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.openCount}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.inProgressCount}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Resolved</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.resolvedCount}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Critical</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.criticalCount}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="!p-4">
          <div className="flex items-center gap-4">
            <Filter className="w-5 h-5 text-gray-500" />
            <div className="flex gap-4 flex-1">
              <div className="flex-1">
                <label className="block text-xs font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-xs font-medium text-gray-700 mb-1">Severity</label>
                <select
                  value={filterSeverity}
                  onChange={(e) => setFilterSeverity(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Severity</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Findings List */}
          <div className="lg:col-span-1 space-y-3">
            <Card title={`Findings (${filteredFindings.length})`} className="!p-0">
              <div className="divide-y divide-gray-200 max-h-[800px] overflow-y-auto">
                {filteredFindings.map(finding => (
                  <div
                    key={finding.id}
                    className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                      selectedFinding?.id === finding.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                    }`}
                    onClick={() => setSelectedFinding(finding)}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs font-medium text-gray-500">{finding.id}</span>
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${getStatusBadge(finding.status)}`}>
                        {getStatusIcon(finding.status)}
                        {getStatusLabel(finding.status)}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-1">{finding.title}</h4>
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">{finding.description}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium border ${getSeverityBadge(finding.severity)}`}>
                        {getSeverityLabel(finding.severity).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {finding.owner}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(finding.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
                {filteredFindings.length === 0 && (
                  <div className="p-8 text-center text-gray-500">
                    <AlertTriangle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                    <p className="text-sm">No findings match the selected filters</p>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Right Column: 8D Details */}
          <div className="lg:col-span-2 space-y-4">
            {selectedFinding ? (
              <>
                <Card title={`8D Report: ${selectedFinding.id}`}>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Finding ID</label>
                        <input
                          type="text"
                          value={selectedFinding.id}
                          readOnly
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Severity</label>
                        <select
                          value={selectedFinding.severity}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                          <option value="critical">Critical</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                        <select
                          value={selectedFinding.status}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="open">Open</option>
                          <option value="in_progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Owner</label>
                        <input
                          type="text"
                          value={selectedFinding.owner}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                      <input
                        type="date"
                        value={selectedFinding.dueDate}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                      <input
                        type="text"
                        value={selectedFinding.title}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <textarea
                        value={selectedFinding.description}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </Card>

                <Card title="8D Methodology">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        <span className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          D1: Team
                        </span>
                      </label>
                      <div className="bg-gray-50 rounded-lg p-3 mb-2">
                        {selectedFinding.d1_team.map((member, idx) => (
                          <div key={idx} className="text-sm text-gray-700">{member}</div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">D2: Problem Description</label>
                      <textarea
                        value={selectedFinding.d2_problemDescription}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">D3: Interim Containment Actions</label>
                      <textarea
                        value={selectedFinding.d3_interimActions}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">D4: Root Cause Analysis</label>
                      <textarea
                        value={selectedFinding.d4_rootCause}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">D5: Permanent Corrective Actions</label>
                      <textarea
                        value={selectedFinding.d5_permanentActions}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">D6: Implement & Validate Actions</label>
                      <textarea
                        value={selectedFinding.d6_implementActions}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">D7: Prevent Recurrence</label>
                      <textarea
                        value={selectedFinding.d7_preventRecurrence}
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">D8: Team Recognition</label>
                      <textarea
                        value={selectedFinding.d8_teamRecognition}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Evidence</label>
                      <div className="space-y-2">
                        {selectedFinding.evidence.map((file, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 p-2 rounded">
                            <Paperclip className="w-4 h-4" />
                            <span className="flex-1 truncate">{file}</span>
                          </div>
                        ))}
                        <Button variant="outline" size="sm" className="w-full">
                          <Paperclip className="w-4 h-4" />
                          Add Evidence
                        </Button>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4 border-t">
                      <Button variant="outline" className="flex-1">Cancel</Button>
                      <Button variant="primary" className="flex-1">Save Changes</Button>
                    </div>
                  </div>
                </Card>
              </>
            ) : (
              <Card>
                <div className="text-center py-12 text-gray-500">
                  <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-sm">Select a finding to view 8D details</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DFMAFindingsRegister;
