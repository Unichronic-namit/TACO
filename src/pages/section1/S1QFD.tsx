import { useState, useMemo } from 'react';
import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { mockQFDData } from '../../data/mockData';
import { Save, FileDown, Upload, HelpCircle, TrendingUp, TrendingDown, Target } from 'lucide-react';
import clsx from 'clsx';

// Type definitions
type RelationshipStrength = 'strong' | 'moderate' | 'weak' | null;

const S1QFD = () => {
  const [qfdData, setQfdData] = useState(mockQFDData);
  const [activeTab, setActiveTab] = useState<'matrix' | 'priorities'>('matrix');
  const [showHowToUse, setShowHowToUse] = useState(false);
  const [showRoofCorrelations, setShowRoofCorrelations] = useState(false);

  // Calculate relative importance for each How
  const calculateRelativeImportance = (howId: string) => {
    const strengthValues = { strong: 9, moderate: 3, weak: 1 };
    return qfdData.relationships
      .filter(r => r.howId === howId)
      .reduce((sum, r) => {
        const what = qfdData.whats.find(w => w.id === r.whatId);
        const strength = strengthValues[r.strength as keyof typeof strengthValues] || 0;
        return sum + (what ? what.importance * strength : 0);
      }, 0);
  };

  // Get relationship for a specific What-How pair
  const getRelationship = (whatId: string, howId: string): RelationshipStrength => {
    const rel = qfdData.relationships.find(r => r.whatId === whatId && r.howId === howId);
    return rel?.strength as RelationshipStrength || null;
  };

  // Toggle relationship strength on cell click
  const toggleRelationship = (whatId: string, howId: string) => {
    const current = getRelationship(whatId, howId);
    const cycle: RelationshipStrength[] = [null, 'weak', 'moderate', 'strong'];
    const currentIndex = cycle.indexOf(current);
    const nextStrength = cycle[(currentIndex + 1) % cycle.length];

    setQfdData(prev => {
      const existingIndex = prev.relationships.findIndex(
        r => r.whatId === whatId && r.howId === howId
      );

      if (nextStrength === null) {
        // Remove relationship
        return {
          ...prev,
          relationships: prev.relationships.filter(
            r => !(r.whatId === whatId && r.howId === howId)
          ),
        };
      } else if (existingIndex >= 0) {
        // Update existing
        const newRelationships = [...prev.relationships];
        newRelationships[existingIndex] = { whatId, howId, strength: nextStrength };
        return { ...prev, relationships: newRelationships };
      } else {
        // Add new
        return {
          ...prev,
          relationships: [...prev.relationships, { whatId, howId, strength: nextStrength }],
        };
      }
    });
  };

  // Calculate all relative importance scores
  const importanceScores = useMemo(() => {
    return qfdData.hows.map(how => ({
      id: how.id,
      score: calculateRelativeImportance(how.id),
    }));
  }, [qfdData.relationships, qfdData.whats]);

  const maxImportance = Math.max(...importanceScores.map(s => s.score));

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-06 QFD (House of Quality) - Level 1"
        description="Translate customer requirements into engineering characteristics"
        badge={qfdData.status}
        badgeColor="yellow"
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <HelpCircle className="w-4 h-4 mr-2" />
              QFD Guide
            </Button>
            <Button variant="outline" size="sm">
              <Upload className="w-4 h-4 mr-2" />
              Import VOC
            </Button>
            <Button variant="outline" size="sm">
              <FileDown className="w-4 h-4 mr-2" />
              Export PDF
            </Button>
            <Button variant="primary" size="sm">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        }
      />

      <div className="p-6 max-w-[1400px] mx-auto space-y-6">
        {/* QFD Info */}
        <Card>
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Program:</span>
              <p className="font-medium">{qfdData.program}</p>
            </div>
            <div>
              <span className="text-gray-600">Owner:</span>
              <p className="font-medium">{qfdData.owner}</p>
            </div>
            <div>
              <span className="text-gray-600">Last Modified:</span>
              <p className="font-medium">{qfdData.lastModified}</p>
            </div>
            <div>
              <span className="text-gray-600">Completion:</span>
              <p className="font-medium">
                {qfdData.relationships.length} relationships defined
              </p>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('matrix')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'matrix'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              House of Quality Matrix
            </button>
            <button
              onClick={() => setActiveTab('priorities')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'priorities'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Top Priority Characteristics
            </button>
          </nav>
        </div>

        {/* House of Quality Matrix */}
        {activeTab === 'matrix' && (
        <Card>
          {/* Custom Header with Toggle Buttons */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900">House of Quality Matrix</h3>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowHowToUse(!showHowToUse)}
                >
                  💡 How to use
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowRoofCorrelations(!showRoofCorrelations)}
                >
                  🏠 Roof Correlations
                </Button>
              </div>
            </div>

            {/* Legends - Always visible below header */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="p-3 bg-gray-50 rounded text-xs">
                <p className="font-semibold mb-2">Relationship Legend:</p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">●</span>
                    <span>Strong (9) - Directly drives this characteristic</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">○</span>
                    <span>Moderate (3) - Has some influence</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">△</span>
                    <span>Weak (1) - Minimal relationship</span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded text-xs">
                <p className="font-semibold mb-2">Direction Symbols:</p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>Increase - More is better</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingDown className="w-4 h-4" />
                    <span>Decrease - Less is better</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    <span>Target - Nominal value desired</span>
                  </div>
                </div>
              </div>
            </div>

            {/* How to Use - Toggleable */}
            {showHowToUse && (
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded text-sm">
                <p className="font-semibold mb-1">💡 How to use:</p>
                <p className="text-gray-700">
                  Click any cell in the matrix to cycle through relationship strengths:
                  <span className="mx-2">Empty → △ Weak → ○ Moderate → ● Strong → Empty</span>
                </p>
              </div>
            )}

            {/* Roof Correlations - Toggleable */}
            {showRoofCorrelations && (
              <div className="mb-4 p-4 border border-gray-200 rounded bg-gray-50">
                <h4 className="text-sm font-semibold text-gray-700 mb-2">
                  🏠 Roof - Technical Correlations (How-to-How)
                </h4>
                <div className="flex flex-wrap gap-2 text-xs">
                  {qfdData.correlations.map((corr, idx) => {
                    const how1 = qfdData.hows.find(h => h.id === corr.howId1);
                    const how2 = qfdData.hows.find(h => h.id === corr.howId2);

                    const getSymbol = (type: string) => {
                      if (type === 'strong-positive') return '++';
                      if (type === 'positive') return '+';
                      if (type === 'negative') return '-';
                      if (type === 'strong-negative') return '--';
                      return '';
                    };

                    const getColor = (type: string) => {
                      if (type === 'strong-positive') return 'bg-green-100 text-green-800 border-green-300';
                      if (type === 'positive') return 'bg-green-50 text-green-700 border-green-200';
                      if (type === 'negative') return 'bg-red-50 text-red-700 border-red-200';
                      if (type === 'strong-negative') return 'bg-red-100 text-red-800 border-red-300';
                      return '';
                    };

                    return (
                      <div
                        key={idx}
                        className={clsx('px-2 py-1 border rounded', getColor(corr.type))}
                      >
                        {how1?.characteristic} {getSymbol(corr.type)} {how2?.characteristic}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="overflow-x-auto">

            <table className="min-w-full border-collapse border border-gray-300">
              {/* Header Row - Hows */}
              <thead>
                <tr>
                  <th className="border border-gray-300 bg-gray-50 p-3 text-left text-sm font-semibold min-w-[250px]">
                    Customer Needs (Whats)
                  </th>
                  <th className="border border-gray-300 bg-gray-50 p-2 text-center text-xs font-semibold w-12">
                    Imp.
                  </th>
                  <th className="border border-gray-300 bg-gray-50 p-2 text-center text-xs font-semibold w-16">
                    Our Rating
                  </th>
                  {qfdData.hows.map(how => {
                    const DirectionIcon =
                      how.direction === 'increase' ? TrendingUp :
                      how.direction === 'decrease' ? TrendingDown :
                      Target;

                    return (
                      <th key={how.id} className="border border-gray-300 bg-blue-50 p-2 min-w-[80px]">
                        <div className="flex flex-col items-center text-center">
                          <div className="text-xs font-semibold text-gray-800 mb-1 break-words max-w-[100px]">
                            {how.characteristic}
                          </div>
                          <div className="text-xs text-gray-600">({how.unit})</div>
                          <DirectionIcon className="w-3 h-3 text-gray-500 mt-1" />
                        </div>
                      </th>
                    );
                  })}
                  <th className="border border-gray-300 bg-orange-50 p-2 text-xs font-semibold text-center min-w-[120px]">
                    Competitor Comparison
                  </th>
                </tr>
              </thead>

              {/* Body - Relationship Matrix */}
              <tbody>
                {qfdData.whats.map(what => (
                  <tr key={what.id}>
                    {/* What Statement */}
                    <td className="border border-gray-300 p-3 text-sm bg-white">
                      <div className="flex items-start gap-2">
                        <span className="text-xs text-gray-500 font-mono">{what.id}</span>
                        <span>{what.statement}</span>
                      </div>
                    </td>

                    {/* Importance */}
                    <td className="border border-gray-300 p-2 text-center text-sm font-bold bg-yellow-50">
                      {what.importance}
                    </td>

                    {/* Our Customer Rating */}
                    <td className="border border-gray-300 p-2 text-center text-sm bg-white">
                      <div className="flex items-center justify-center gap-1">
                        <span className="text-sm font-semibold">{what.customerRating}</span>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map(star => (
                            <div
                              key={star}
                              className={clsx(
                                'w-2 h-2 rounded-sm',
                                star <= what.customerRating ? 'bg-blue-500' : 'bg-gray-200'
                              )}
                            />
                          ))}
                        </div>
                      </div>
                    </td>

                    {/* Relationship Cells */}
                    {qfdData.hows.map(how => {
                      const strength = getRelationship(what.id, how.id);
                      const symbol =
                        strength === 'strong' ? '●' :
                        strength === 'moderate' ? '○' :
                        strength === 'weak' ? '△' :
                        '';
                      const bgColor =
                        strength === 'strong' ? 'bg-green-100 hover:bg-green-200' :
                        strength === 'moderate' ? 'bg-yellow-50 hover:bg-yellow-100' :
                        strength === 'weak' ? 'bg-blue-50 hover:bg-blue-100' :
                        'bg-white hover:bg-gray-50';

                      return (
                        <td
                          key={how.id}
                          onClick={() => toggleRelationship(what.id, how.id)}
                          className={clsx(
                            'border border-gray-300 p-2 text-center text-xl font-bold cursor-pointer transition-colors',
                            bgColor
                          )}
                          title={`Click to change relationship: ${strength || 'none'}`}
                        >
                          {symbol}
                        </td>
                      );
                    })}

                    {/* Competitor Comparison */}
                    <td className="border border-gray-300 p-2 bg-orange-50">
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">Us:</span>
                          <span className="font-bold text-blue-700">{what.customerRating}</span>
                        </div>
                        {what.competitorRatings.map((comp, idx) => (
                          <div key={idx} className="flex items-center justify-between text-gray-600">
                            <span>{comp.name}:</span>
                            <span className={clsx(
                              'font-semibold',
                              comp.rating > what.customerRating ? 'text-red-600' : 'text-green-600'
                            )}>
                              {comp.rating}
                            </span>
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}

                {/* Target Values Row */}
                <tr className="bg-blue-100">
                  <td colSpan={3} className="border border-gray-300 p-2 text-sm font-semibold">
                    Target Specifications
                  </td>
                  {qfdData.hows.map(how => (
                    <td key={how.id} className="border border-gray-300 p-2 text-center text-sm font-semibold">
                      {how.target}
                      {how.targetRange && (
                        <div className="text-xs text-gray-600 font-normal">({how.targetRange})</div>
                      )}
                    </td>
                  ))}
                  <td className="border border-gray-300"></td>
                </tr>

                {/* Relative Importance Row */}
                <tr className="bg-green-50">
                  <td colSpan={3} className="border border-gray-300 p-2 text-sm font-semibold">
                    Relative Importance (Auto-Calculated)
                  </td>
                  {qfdData.hows.map(how => {
                    const score = calculateRelativeImportance(how.id);
                    const percentage = maxImportance > 0 ? (score / maxImportance) * 100 : 0;

                    return (
                      <td key={how.id} className="border border-gray-300 p-2">
                        <div className="flex flex-col items-center">
                          <span className="text-sm font-bold">{score}</span>
                          <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                            <div
                              className="bg-green-600 h-1.5 rounded-full"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                    );
                  })}
                  <td className="border border-gray-300"></td>
                </tr>

                {/* Difficulty Row */}
                <tr className="bg-gray-50">
                  <td colSpan={3} className="border border-gray-300 p-2 text-sm font-semibold">
                    Technical Difficulty
                  </td>
                  {qfdData.hows.map(how => (
                    <td key={how.id} className="border border-gray-300 p-2 text-center text-xs">
                      <span className={clsx(
                        'px-2 py-0.5 rounded font-medium',
                        how.difficulty === 'high' ? 'bg-red-100 text-red-700' :
                        how.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      )}>
                        {how.difficulty}
                      </span>
                    </td>
                  ))}
                  <td className="border border-gray-300"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
        )}

        {/* Top Priorities */}
        {activeTab === 'priorities' && (
        <Card title="Top Priority Characteristics (Based on Importance)">
          <div className="space-y-2">
            {importanceScores
              .sort((a, b) => b.score - a.score)
              .slice(0, 5)
              .map((item, idx) => {
                const how = qfdData.hows.find(h => h.id === item.id);
                if (!how) return null;

                return (
                  <div key={how.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-sm">
                      #{idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{how.characteristic}</div>
                      <div className="text-xs text-gray-600">
                        Target: {how.target} {how.unit}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">{item.score}</div>
                      <div className="text-xs text-gray-500">importance</div>
                    </div>
                  </div>
                );
              })}
          </div>
        </Card>
        )}
      </div>
    </div>
  );
};

export default S1QFD;
