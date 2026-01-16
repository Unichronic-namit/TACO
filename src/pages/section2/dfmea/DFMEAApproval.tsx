import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageHeader from '../../../components/PageHeader';
import Card from '../../../components/Card';
import Button from '../../../components/Button';
import { mockDFMEADocuments } from '../../../data/mockData';
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  AlertTriangle,
  FileCheck,
  Lock,
  Unlock,
  User,
  Calendar,
  FileText,
  ClipboardCheck
} from 'lucide-react';

interface ApprovalSignature {
  role: string;
  name: string;
  email: string;
  signedDate: string | null;
  status: 'pending' | 'approved' | 'rejected';
  comments?: string;
}

const DFMEAApproval = () => {
  const { id } = useParams<{ id: string }>();
  const dfmea = mockDFMEADocuments.find(d => d.id === id);

  const [approvalSignatures, setApprovalSignatures] = useState<ApprovalSignature[]>([
    {
      role: 'Design Engineer',
      name: 'John Smith',
      email: 'john.smith@taco.com',
      signedDate: null,
      status: 'pending'
    },
    {
      role: 'Quality Manager',
      name: 'Sarah Chen',
      email: 'sarah.chen@taco.com',
      signedDate: null,
      status: 'pending'
    },
    {
      role: 'Manufacturing Manager',
      name: 'Mike Johnson',
      email: 'mike.johnson@taco.com',
      signedDate: null,
      status: 'pending'
    },
    {
      role: 'Program Manager',
      name: 'Emily Wang',
      email: 'emily.wang@taco.com',
      signedDate: null,
      status: 'pending'
    }
  ]);

  const [showSignatureModal, setShowSignatureModal] = useState(false);
  const [selectedSigner, setSelectedSigner] = useState<ApprovalSignature | null>(null);
  const [signaturePassword, setSignaturePassword] = useState('');
  const [signatureComments, setSignatureComments] = useState('');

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

  // Calculate readiness
  const totalRows = dfmea.rows.length;
  const approvedRows = dfmea.rows.filter(r => r.status === 'approved').length;
  const highSeverityWithoutActions = dfmea.rows.filter(r =>
    r.severity >= 9 && r.recommendedActions.length === 0 && !r.waiverReason
  ).length;
  const openActions = dfmea.rows.reduce((sum, row) =>
    sum + row.recommendedActions.filter(a => a.status === 'open' || a.status === 'in_progress').length, 0
  );

  const isReadyForApproval = highSeverityWithoutActions === 0 && approvedRows === totalRows;
  const allApproved = approvalSignatures.every(sig => sig.status === 'approved');
  const canFreeze = allApproved && isReadyForApproval;

  const handleSign = (signer: ApprovalSignature) => {
    setSelectedSigner(signer);
    setShowSignatureModal(true);
    setSignaturePassword('');
    setSignatureComments('');
  };

  const submitSignature = (approved: boolean) => {
    if (!selectedSigner || !signaturePassword) {
      alert('Please enter your password to sign');
      return;
    }

    setApprovalSignatures(sigs =>
      sigs.map(sig =>
        sig.email === selectedSigner.email
          ? {
              ...sig,
              signedDate: new Date().toISOString(),
              status: approved ? 'approved' : 'rejected',
              comments: signatureComments || undefined
            }
          : sig
      )
    );

    setShowSignatureModal(false);
    setSelectedSigner(null);
    setSignaturePassword('');
    setSignatureComments('');
  };

  const handleFreeze = () => {
    if (!canFreeze) {
      alert('Cannot freeze: All approvals required and DFMEA must be ready');
      return;
    }

    const confirmed = window.confirm(
      `Freeze ${dfmea.name} v${dfmea.version}?\n\n` +
      'This will create a locked baseline that cannot be modified. ' +
      'Future changes will require a new version.\n\n' +
      'Continue?'
    );

    if (confirmed) {
      alert(`${dfmea.name} v${dfmea.version} has been frozen successfully!\n\nA new baseline has been created.`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title={`${dfmea.name} - Approval & Freeze`}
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
            <Link to={`/section2/dfmea/${dfmea.id}/editor`}>
              <Button variant="outline" size="sm">
                <FileText className="w-4 h-4" />
                View DFMEA
              </Button>
            </Link>
          </div>
        }
      />

      <div className="p-6 max-w-5xl mx-auto space-y-6">
        {/* Readiness Status */}
        <Card title="Approval Readiness">
          <div className="space-y-4">
            {/* Completion Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-6 h-6 text-blue-600" />
                  <div>
                    <p className="text-sm text-gray-600">Total Rows</p>
                    <p className="text-2xl font-semibold text-gray-900">{totalRows}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <div>
                    <p className="text-sm text-gray-600">Approved Rows</p>
                    <p className="text-2xl font-semibold text-gray-900">{approvedRows}/{totalRows}</p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                  <div>
                    <p className="text-sm text-gray-600">Open Actions</p>
                    <p className="text-2xl font-semibold text-gray-900">{openActions}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Validation Checks */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Pre-Approval Checklist:</h4>

              <div className="space-y-2">
                <div className={`flex items-start gap-3 p-3 rounded-lg border ${
                  approvedRows === totalRows ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'
                }`}>
                  {approvedRows === totalRows ? (
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">All rows approved</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {approvedRows === totalRows ?
                        'All DFMEA rows have been reviewed and approved' :
                        `${totalRows - approvedRows} row(s) still need approval`
                      }
                    </p>
                  </div>
                </div>

                <div className={`flex items-start gap-3 p-3 rounded-lg border ${
                  highSeverityWithoutActions === 0 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                }`}>
                  {highSeverityWithoutActions === 0 ? (
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">High severity items addressed</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {highSeverityWithoutActions === 0 ?
                        'All high severity (≥9) items have actions or waivers' :
                        `${highSeverityWithoutActions} high severity item(s) missing actions or waiver`
                      }
                    </p>
                  </div>
                </div>

                <div className={`flex items-start gap-3 p-3 rounded-lg border ${
                  isReadyForApproval ? 'bg-green-50 border-green-200' : 'bg-yellow-50 border-yellow-200'
                }`}>
                  {isReadyForApproval ? (
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Ready for approval</p>
                    <p className="text-sm text-gray-600 mt-1">
                      {isReadyForApproval ?
                        'DFMEA meets all requirements for approval' :
                        'Complete checklist items above before requesting approval'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* E-Signatures */}
        <Card title="Electronic Signatures">
          <div className="space-y-3">
            {approvalSignatures.map((signer, index) => (
              <div
                key={index}
                className={`p-4 border rounded-lg ${
                  signer.status === 'approved' ? 'border-green-300 bg-green-50' :
                  signer.status === 'rejected' ? 'border-red-300 bg-red-50' :
                  'border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-gray-600" />
                    <div>
                      <p className="font-medium text-gray-900">{signer.name}</p>
                      <p className="text-sm text-gray-600">{signer.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {signer.signedDate && (
                      <div className="text-right mr-4">
                        <p className="text-xs text-gray-500">Signed on</p>
                        <p className="text-sm font-medium text-gray-900">
                          {new Date(signer.signedDate).toLocaleString()}
                        </p>
                      </div>
                    )}

                    {signer.status === 'pending' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSign(signer)}
                        disabled={!isReadyForApproval}
                      >
                        <FileCheck className="w-4 h-4" />
                        Sign
                      </Button>
                    )}

                    {signer.status === 'approved' && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm font-medium flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        Approved
                      </span>
                    )}

                    {signer.status === 'rejected' && (
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm font-medium flex items-center gap-1">
                        <XCircle className="w-4 h-4" />
                        Rejected
                      </span>
                    )}
                  </div>
                </div>

                {signer.comments && (
                  <div className="mt-3 p-3 bg-white border border-gray-200 rounded">
                    <p className="text-xs font-semibold text-gray-700 mb-1">Comments:</p>
                    <p className="text-sm text-gray-600">{signer.comments}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {!isReadyForApproval && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> Signatures are disabled until all readiness checks pass.
              </p>
            </div>
          )}
        </Card>

        {/* Freeze Controls */}
        <Card title="Baseline Freeze">
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <Lock className="w-6 h-6 text-purple-600 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 mb-2">About Freezing</h4>
                <p className="text-sm text-gray-600 mb-3">
                  Freezing creates an immutable baseline of this DFMEA version. Once frozen:
                </p>
                <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                  <li>No further edits can be made to this version</li>
                  <li>A permanent record is created for compliance and audit</li>
                  <li>Future changes require creating a new version</li>
                  <li>All signatures and data are permanently locked</li>
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center gap-3">
                {dfmea.status === 'frozen' ? (
                  <>
                    <Lock className="w-6 h-6 text-purple-600" />
                    <div>
                      <p className="font-medium text-gray-900">Frozen Baseline</p>
                      <p className="text-sm text-gray-600">
                        This DFMEA was frozen on {dfmea.approvedDate ? new Date(dfmea.approvedDate).toLocaleDateString() : 'N/A'}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <Unlock className="w-6 h-6 text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900">Not Frozen</p>
                      <p className="text-sm text-gray-600">
                        {canFreeze ?
                          'Ready to freeze - all approvals complete' :
                          'Complete all approvals to freeze'
                        }
                      </p>
                    </div>
                  </>
                )}
              </div>

              <Button
                variant={canFreeze ? 'primary' : 'outline'}
                onClick={handleFreeze}
                disabled={!canFreeze || dfmea.status === 'frozen'}
              >
                {dfmea.status === 'frozen' ? (
                  <>
                    <Lock className="w-4 h-4" />
                    Frozen
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    Freeze Baseline
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {/* Approval History */}
        {dfmea.approvedBy && dfmea.approvedBy.length > 0 && (
          <Card title="Approval History">
            <div className="space-y-2">
              {dfmea.approvedBy.map((approver, index) => (
                <div key={index} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{approver}</p>
                    <p className="text-sm text-gray-600">
                      Approved on {dfmea.approvedDate ? new Date(dfmea.approvedDate).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Signature Modal */}
      {showSignatureModal && selectedSigner && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Electronic Signature</h3>
              <button
                onClick={() => setShowSignatureModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">Signing as:</p>
                <div className="p-3 bg-gray-50 border border-gray-200 rounded">
                  <p className="font-medium text-gray-900">{selectedSigner.name}</p>
                  <p className="text-sm text-gray-600">{selectedSigner.role}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  value={signaturePassword}
                  onChange={(e) => setSignaturePassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Comments (Optional)
                </label>
                <textarea
                  value={signatureComments}
                  onChange={(e) => setSignatureComments(e.target.value)}
                  placeholder="Add any comments..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <Button
                  variant="primary"
                  className="flex-1"
                  onClick={() => submitSignature(true)}
                >
                  <CheckCircle className="w-4 h-4" />
                  Approve
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => submitSignature(false)}
                >
                  <XCircle className="w-4 h-4" />
                  Reject
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default DFMEAApproval;
