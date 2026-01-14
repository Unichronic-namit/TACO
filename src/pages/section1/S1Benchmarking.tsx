import PageHeader from '../../components/PageHeader';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { mockBenchmarkProducts } from '../../data/mockData';
import { Plus } from 'lucide-react';

const S1Benchmarking = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="S1-03 Benchmarking"
        description="Product and process benchmark analysis"
        badge={`${mockBenchmarkProducts.length} products`}
        badgeColor="blue"
        actions={
          <Button variant="primary" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Benchmark
          </Button>
        }
      />

      <div className="p-6 max-w-7xl mx-auto space-y-6">
        {mockBenchmarkProducts.map((product) => (
          <Card key={product.id} title={product.competitorName}>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Part/System</label>
                  <p className="text-sm text-gray-900">{product.partSystem}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-green-700">Pros</label>
                  <p className="text-sm text-gray-900">{product.pros}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-red-700">Cons</label>
                  <p className="text-sm text-gray-900">{product.cons}</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Benchmark Metrics</label>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Metric</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Value</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Unit</th>
                        <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Confidence</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {product.metrics.map((metric, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-2 text-sm text-gray-900">{metric.name}</td>
                          <td className="px-4 py-2 text-sm text-gray-900 font-medium">{metric.value}</td>
                          <td className="px-4 py-2 text-sm text-gray-600">{metric.unit}</td>
                          <td className="px-4 py-2 text-sm">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              metric.confidence === 'High' ? 'bg-green-100 text-green-700' :
                              metric.confidence === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {metric.confidence}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default S1Benchmarking;
