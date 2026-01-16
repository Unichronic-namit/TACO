import { useState } from 'react';
import Card from './Card';
import Button from './Button';
import { Upload, Download, AlertTriangle, CheckCircle, X, FileText } from 'lucide-react';

interface ExcelImporterProps {
  onClose: () => void;
  onImport: (data: any[]) => void;
  templateType: 'dfma' | 'dvp';
}

const ExcelImporter = ({ onClose, onImport, templateType }: ExcelImporterProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState<'upload' | 'preview' | 'mapping'>('upload');
  const [previewData, setPreviewData] = useState<any[]>([]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      // In a real implementation, parse the Excel file here
      // For now, show mock preview
      simulateExcelParse(selectedFile);
    }
  };

  const simulateExcelParse = (file: File) => {
    // Mock data - in production, use a library like xlsx or papaparse
    const mockData = templateType === 'dfma' ? [
      {
        'Item ID': 'DFMA-003-I001',
        'Section': 'Assembly Accessibility',
        'Question': 'Are all components accessible for assembly?',
        'Rating': 'Pass',
        'Notes': 'Good access from all sides',
        'Owner': 'Manufacturing Engineering',
        'Due Date': '',
        'Evidence': 'assembly_access_photo.jpg'
      },
      {
        'Item ID': 'DFMA-003-I002',
        'Section': 'Fasteners/Torque Access',
        'Question': 'Can torque tools access all fasteners?',
        'Rating': 'Concern',
        'Notes': 'One bolt requires 30° adapter',
        'Owner': 'Manufacturing Engineering',
        'Due Date': '2026-03-01',
        'Evidence': ''
      },
      {
        'Item ID': 'DFMA-003-I003',
        'Section': 'Error-Proofing',
        'Question': 'Are there poka-yoke features?',
        'Rating': 'Fail',
        'Notes': 'No keying features detected',
        'Owner': 'Design Engineering',
        'Due Date': '2026-02-28',
        'Evidence': 'CAD_analysis.pdf'
      }
    ] : [
      {
        'Test ID': 'DV-003-TC001',
        'Title': 'Pressure Burst Test',
        'Objective': 'Validate casting withstands 3x operating pressure',
        'Method': 'Hydrostatic pressure test per ISO 1402',
        'Linked Requirements': 'REQ-007',
        'Sample Size': '5',
        'Sample Units': 'units',
        'Acceptance Criteria': 'No burst failure at 6 bar (3x operating)',
        'Responsible': 'Internal',
        'Risk Level': 'Critical',
        'Planned Start': '2026-03-01',
        'Planned End': '2026-03-15'
      },
      {
        'Test ID': 'DV-003-TC002',
        'Title': 'Thermal Cycling Fatigue',
        'Objective': 'Validate system withstands thermal cycling',
        'Method': 'Thermal shock test per SAE J2464',
        'Linked Requirements': 'REQ-001',
        'Sample Size': '3',
        'Sample Units': 'units',
        'Acceptance Criteria': 'No cracks or leaks after 1000 cycles',
        'Responsible': 'External Lab',
        'Risk Level': 'High',
        'Planned Start': '2026-03-10',
        'Planned End': '2026-04-01'
      }
    ];

    setPreviewData(mockData);
    setStep('preview');
  };

  const handleDownloadTemplate = () => {
    // In production, generate actual Excel template
    alert(`Downloading ${templateType.toUpperCase()} import template...`);
  };

  const handleImport = () => {
    onImport(previewData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <Card className="w-full max-w-5xl max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Import {templateType === 'dfma' ? 'DFMA Checklist' : 'DVP Test Cases'} from Excel
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'upload' && (
          <div className="space-y-4">
            {/* Template Download */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">Don't have the template?</h4>
                  <p className="text-xs text-gray-600 mb-2">
                    Download our standardized Excel template with all required columns and formatting.
                  </p>
                  <Button variant="outline" size="sm" onClick={handleDownloadTemplate}>
                    <Download className="w-4 h-4" />
                    Download Template
                  </Button>
                </div>
              </div>
            </div>

            {/* File Upload */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8">
              <div className="text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-sm text-gray-600 mb-2">
                  Drag and drop your Excel file here, or click to browse
                </p>
                <p className="text-xs text-gray-500 mb-4">Supported formats: .xlsx, .xls, .csv</p>
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload">
                  <Button variant="outline" size="sm" as="span">
                    Browse Files
                  </Button>
                </label>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Import Requirements:</h4>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• File must follow the standard template format</li>
                <li>• Required columns: {templateType === 'dfma'
                  ? 'Item ID, Section, Question, Rating, Owner'
                  : 'Test ID, Title, Objective, Method, Acceptance Criteria'
                }</li>
                <li>• Rating values (DFMA): Pass, Concern, Fail</li>
                <li>• Date format: YYYY-MM-DD</li>
                <li>• Maximum 500 rows per import</li>
              </ul>
            </div>
          </div>
        )}

        {step === 'preview' && (
          <div className="space-y-4">
            {/* Validation Summary */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{previewData.length} Rows Found</p>
                    <p className="text-xs text-gray-600">Ready to import</p>
                  </div>
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">All Columns Mapped</p>
                    <p className="text-xs text-gray-600">Template format valid</p>
                  </div>
                </div>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">0 Warnings</p>
                    <p className="text-xs text-gray-600">No issues detected</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Preview Table */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                <h4 className="text-sm font-semibold text-gray-900">Preview ({previewData.length} rows)</h4>
              </div>
              <div className="overflow-x-auto max-h-96">
                <table className="w-full text-xs">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      {previewData.length > 0 && Object.keys(previewData[0]).map(key => (
                        <th key={key} className="px-3 py-2 text-left text-xs font-medium text-gray-700 uppercase">
                          {key}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {previewData.map((row, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                        {Object.values(row).map((value: any, cellIdx) => (
                          <td key={cellIdx} className="px-3 py-2 text-gray-900">
                            {value || <span className="text-gray-400 italic">empty</span>}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Field Mapping Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">Field Mapping Validated</h4>
                  <p className="text-xs text-gray-600">
                    All required fields detected and mapped correctly. Data will be normalized during import.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button variant="outline" onClick={() => setStep('upload')}>
                Back
              </Button>
              <Button variant="primary" onClick={handleImport}>
                <Upload className="w-4 h-4" />
                Import {previewData.length} {templateType === 'dfma' ? 'Items' : 'Test Cases'}
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ExcelImporter;
