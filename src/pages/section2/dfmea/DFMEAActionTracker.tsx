import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { mockDFMEADocuments } from '../../../data/mockData';
import type { DFMEAAction, DFMEARow } from '../../../data/mockData';
import {
  ArrowLeft,
  ListTodo,
  LayoutGrid,
  Calendar,
  User,
  AlertTriangle,
  CheckCircle,
  Clock,
  Filter,
  Search,
  FileText
} from 'lucide-react';

interface ActionWithContext extends DFMEAAction {
  dfmeaId: string;
  dfmeaName: string;
  rowId: string;
  failureMode: string;
}

const DFMEAActionTracker = () => {
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('kanban');
  const [filterOwner, setFilterOwner] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOverdueOnly, setShowOverdueOnly] = useState(false);

  // Extract all actions from all DFMEA documents with context
  const allActions = useMemo(() => {
    const actions: ActionWithContext[] = [];

    mockDFMEADocuments.forEach(dfmea => {
      dfmea.rows.forEach(row => {
        row.recommendedActions.forEach(action => {
          actions.push({
            ...action,
            dfmeaId: dfmea.id,
            dfmeaName: dfmea.name,
            rowId: row.id,
            failureMode: row.failureMode
          });
        });
      });
    });

    return actions;
  }, []);

  // Get unique owners for filter
  const uniqueOwners = useMemo(() => {
    const owners = new Set(allActions.map(a => a.owner));
    return Array.from(owners).sort();
  }, [allActions]);

  // Check if action is overdue
  const isOverdue = (action: ActionWithContext) => {
    if (action.status === 'completed' || action.status === 'cancelled') return false;
    return new Date(action.dueDate) < new Date();
  };

  // Days until/past due
  const getDaysUntilDue = (action: ActionWithContext) => {
    const today = new Date();
    const dueDate = new Date(action.dueDate);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Filter actions
  const filteredActions = useMemo(() => {
    return allActions.filter(action => {
      // Owner filter
      if (filterOwner !== 'all' && action.owner !== filterOwner) return false;

      // Status filter
      if (filterStatus !== 'all' && action.status !== filterStatus) return false;

      // Search filter
      if (searchQuery && !action.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;

      // Overdue filter
      if (showOverdueOnly && !isOverdue(action)) return false;

      return true;
    });
  }, [allActions, filterOwner, filterStatus, searchQuery, showOverdueOnly]);

  // Group actions by status for Kanban view
  const actionsByStatus = useMemo(() => {
    return {
      open: filteredActions.filter(a => a.status === 'open'),
      in_progress: filteredActions.filter(a => a.status === 'in_progress'),
      completed: filteredActions.filter(a => a.status === 'completed'),
      cancelled: filteredActions.filter(a => a.status === 'cancelled')
    };
  }, [filteredActions]);

  // Stats
  const stats = useMemo(() => {
    const total = allActions.length;
    const open = allActions.filter(a => a.status === 'open').length;
    const inProgress = allActions.filter(a => a.status === 'in_progress').length;
    const completed = allActions.filter(a => a.status === 'completed').length;
    const overdue = allActions.filter(a => isOverdue(a)).length;

    return { total, open, inProgress, completed, overdue };
  }, [allActions]);

  const getActionTypeIcon = (type: string) => {
    const icons = {
      design_change: '🔧',
      test: '🧪',
      process_control: '⚙️',
      validation: '✓'
    };
    return icons[type as keyof typeof icons] || '📋';
  };

  const getActionTypeBadge = (type: string) => {
    const styles = {
      design_change: 'bg-blue-100 text-blue-700',
      test: 'bg-purple-100 text-purple-700',
      process_control: 'bg-orange-100 text-orange-700',
      validation: 'bg-green-100 text-green-700'
    };
    const labels = {
      design_change: 'Design Change',
      test: 'Test',
      process_control: 'Process Control',
      validation: 'Validation'
    };
    return {
      style: styles[type as keyof typeof styles] || 'bg-gray-100 text-gray-700',
      label: labels[type as keyof typeof labels] || type
    };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="DFMEA Action Tracker"
        description="Track and manage all DFMEA actions across all documents"
        badge={`${stats.total} total actions`}
        badgeColor="blue"
        actions={
          <div className="flex gap-2">
            <Link to="/section2/dfmea">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4" />
                Back to DFMEA List
              </Button>
            </Link>
            <Button
              variant={viewMode === 'list' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <ListTodo className="w-4 h-4" />
              List
            </Button>
            <Button
              variant={viewMode === 'kanban' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setViewMode('kanban')}
            >
              <LayoutGrid className="w-4 h-4" />
              Kanban
            </Button>
          </div>
        }
      />

      <div className="p-6 max-w-full mx-auto space-y-6">
        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <ListTodo className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Actions</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Open</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.open}</p>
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
                <p className="text-2xl font-semibold text-gray-900">{stats.inProgress}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.completed}</p>
              </div>
            </div>
          </Card>

          <Card className="!p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Overdue</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.overdue}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="flex-1 w-full md:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search actions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto flex-wrap">
              <select
                value={filterOwner}
                onChange={(e) => setFilterOwner(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Owners</option>
                {uniqueOwners.map(owner => (
                  <option key={owner} value={owner}>{owner}</option>
                ))}
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>

              <Button
                variant={showOverdueOnly ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setShowOverdueOnly(!showOverdueOnly)}
              >
                <AlertTriangle className="w-4 h-4" />
                Overdue Only
              </Button>
            </div>
          </div>
        </Card>

        {/* Overdue Alert Banner */}
        {stats.overdue > 0 && !showOverdueOnly && (
          <Card>
            <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-semibold text-red-900 mb-1">Overdue Actions Alert</h4>
                <p className="text-sm text-red-700">
                  {stats.overdue} action{stats.overdue > 1 ? 's are' : ' is'} past due date.
                  Immediate attention required to prevent project delays.
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setShowOverdueOnly(true)}>
                View Overdue
              </Button>
            </div>
          </Card>
        )}

        {/* Kanban View */}
        {viewMode === 'kanban' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Open Column */}
            <Card title={`Open (${actionsByStatus.open.length})`} className="!p-4">
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {actionsByStatus.open.map(action => (
                  <ActionCard key={action.id} action={action} isOverdue={isOverdue(action)} getDaysUntilDue={getDaysUntilDue} getActionTypeBadge={getActionTypeBadge} />
                ))}
                {actionsByStatus.open.length === 0 && (
                  <div className="text-center py-8 text-gray-500 text-sm">
                    No open actions
                  </div>
                )}
              </div>
            </Card>

            {/* In Progress Column */}
            <Card title={`In Progress (${actionsByStatus.in_progress.length})`} className="!p-4">
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {actionsByStatus.in_progress.map(action => (
                  <ActionCard key={action.id} action={action} isOverdue={isOverdue(action)} getDaysUntilDue={getDaysUntilDue} getActionTypeBadge={getActionTypeBadge} />
                ))}
                {actionsByStatus.in_progress.length === 0 && (
                  <div className="text-center py-8 text-gray-500 text-sm">
                    No actions in progress
                  </div>
                )}
              </div>
            </Card>

            {/* Completed Column */}
            <Card title={`Completed (${actionsByStatus.completed.length})`} className="!p-4">
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {actionsByStatus.completed.map(action => (
                  <ActionCard key={action.id} action={action} isOverdue={isOverdue(action)} getDaysUntilDue={getDaysUntilDue} getActionTypeBadge={getActionTypeBadge} />
                ))}
                {actionsByStatus.completed.length === 0 && (
                  <div className="text-center py-8 text-gray-500 text-sm">
                    No completed actions
                  </div>
                )}
              </div>
            </Card>

            {/* Cancelled Column */}
            <Card title={`Cancelled (${actionsByStatus.cancelled.length})`} className="!p-4">
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {actionsByStatus.cancelled.map(action => (
                  <ActionCard key={action.id} action={action} isOverdue={isOverdue(action)} getDaysUntilDue={getDaysUntilDue} getActionTypeBadge={getActionTypeBadge} />
                ))}
                {actionsByStatus.cancelled.length === 0 && (
                  <div className="text-center py-8 text-gray-500 text-sm">
                    No cancelled actions
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}

        {/* List View */}
        {viewMode === 'list' && (
          <Card title={`Actions (${filteredActions.length})`}>
            <div className="space-y-3">
              {filteredActions.length > 0 ? (
                filteredActions.map(action => (
                  <div
                    key={action.id}
                    className={`p-4 border rounded-lg hover:border-blue-300 transition-colors ${
                      isOverdue(action) ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-gray-500">{action.id}</span>
                          {isOverdue(action) && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-semibold flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" />
                              Overdue
                            </span>
                          )}
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${getActionTypeBadge(action.actionType).style}`}>
                            {getActionTypeBadge(action.actionType).label}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            action.status === 'completed' ? 'bg-green-100 text-green-700' :
                            action.status === 'in_progress' ? 'bg-blue-100 text-blue-700' :
                            action.status === 'cancelled' ? 'bg-gray-100 text-gray-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                            {action.status.replace('_', ' ')}
                          </span>
                        </div>

                        <h4 className="font-medium text-gray-900 mb-2">{action.description}</h4>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                          <div>
                            <span className="text-gray-600">DFMEA:</span>
                            <Link to={`/section2/dfmea/${action.dfmeaId}/editor`} className="ml-1 text-blue-600 hover:underline">
                              {action.dfmeaName}
                            </Link>
                          </div>
                          <div>
                            <span className="text-gray-600">Failure Mode:</span>
                            <span className="ml-1 text-gray-900">{action.failureMode}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Owner:</span>
                            <span className="ml-1 text-gray-900">{action.owner}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Due:</span>
                            <span className={`ml-1 font-medium ${isOverdue(action) ? 'text-red-600' : 'text-gray-900'}`}>
                              {new Date(action.dueDate).toLocaleDateString()}
                              {getDaysUntilDue(action) >= 0 ?
                                ` (${getDaysUntilDue(action)} days)` :
                                ` (${Math.abs(getDaysUntilDue(action))} days overdue)`
                              }
                            </span>
                          </div>
                        </div>

                        {action.evidence && (
                          <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-sm">
                            <span className="font-medium text-green-900">Evidence:</span>
                            <span className="ml-1 text-green-700">{action.evidence}</span>
                          </div>
                        )}

                        {action.completedDate && (
                          <div className="mt-2 text-xs text-green-600">
                            Completed on {new Date(action.completedDate).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <ListTodo className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No actions found</p>
                  <p className="text-sm text-gray-500 mt-2">Try adjusting your filters</p>
                </div>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

interface ActionCardProps {
  action: ActionWithContext;
  isOverdue: boolean;
  getDaysUntilDue: (action: ActionWithContext) => number;
  getActionTypeBadge: (type: string) => { style: string; label: string };
}

const ActionCard = ({ action, isOverdue, getDaysUntilDue, getActionTypeBadge }: ActionCardProps) => {
  const daysUntilDue = getDaysUntilDue(action);
  const typeBadge = getActionTypeBadge(action.actionType);

  return (
    <div className={`p-3 border rounded-lg ${isOverdue ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'}`}>
      <div className="flex items-start gap-2 mb-2">
        <span className="text-xs font-mono text-gray-500">{action.id}</span>
        {isOverdue && <AlertTriangle className="w-3 h-3 text-red-500" />}
      </div>

      <p className="text-sm font-medium text-gray-900 mb-2 line-clamp-2">{action.description}</p>

      <div className="space-y-1 text-xs">
        <div className="flex items-center gap-1 text-gray-600">
          <FileText className="w-3 h-3" />
          <span className="truncate">{action.dfmeaName}</span>
        </div>
        <div className="flex items-center gap-1 text-gray-600">
          <User className="w-3 h-3" />
          <span>{action.owner}</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="w-3 h-3 text-gray-600" />
          <span className={isOverdue ? 'text-red-600 font-medium' : 'text-gray-600'}>
            {daysUntilDue >= 0 ? `${daysUntilDue}d` : `${Math.abs(daysUntilDue)}d overdue`}
          </span>
        </div>
      </div>

      <div className="mt-2">
        <span className={`px-2 py-0.5 rounded text-xs ${typeBadge.style}`}>
          {typeBadge.label}
        </span>
      </div>

      {action.evidence && (
        <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded">
          <p className="text-xs text-green-700 line-clamp-1">{action.evidence}</p>
        </div>
      )}
    </div>
  );
};

export default DFMEAActionTracker;
