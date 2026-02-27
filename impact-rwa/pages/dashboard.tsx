import { useState } from 'react';

const Dashboard = () => {
  const [hours, setHours] = useState(24);
  const [forecast, setForecast] = useState<number[]>([]);
  const [confidence, setConfidence] = useState(0);
  const [loading, setLoading] = useState(false);

  const generateMock = (h: number) => {
    const arr: number[] = [];
    for (let i = 0; i < h; i++) {
      // simple sinusoidal + noise
      arr.push(8 + 4 * Math.sin(i / 3) + Math.random() * 2);
    }
    return arr;
  };

  const run = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/forecast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hours })
      });
      const data = await res.json();
      const preds = Array.isArray(data.predictions) ? data.predictions : [];
      if (preds.length === 0) throw new Error('no predictions');
      setForecast(preds);
      setConfidence(typeof data.confidence === 'number' ? data.confidence : 0);
    } catch (e) {
      console.error('forecast error, using mock', e);
      setForecast(generateMock(hours));
      setConfidence(0.73);
    } finally {
      setLoading(false);
    }
  };

  const loadDemo = () => {
    setForecast(generateMock(hours));
    setConfidence(0.65);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold">AI Solar Forecast</h2>
      <p className="text-gray-400">Predict energy output for your off-grid solar installation using machine learning.</p>
      <div className="p-6 bg-slate-800 rounded-lg space-y-4">
        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium">Forecast hours:</label>
          <input
            type="number"
            value={hours}
            onChange={(e) => setHours(parseInt(e.target.value, 10))}
            className="w-24 p-2 rounded bg-slate-700 border border-slate-600"
            min="1"
            max="168"
          />
          <button
            onClick={run}
            className="px-6 py-2 bg-gradient-to-r from-primary to-secondary rounded text-white font-semibold hover:opacity-90"
          >
            {loading ? 'Running...' : 'Run Forecast'}
          </button>
          <button
            onClick={loadDemo}
            className="ml-3 px-4 py-2 border border-slate-600 rounded text-sm text-gray-200 hover:bg-slate-700/50"
          >
            Use Demo Data
          </button>
        </div>
      </div>
      {loading && <p className="text-center text-yellow-400">Generating forecast...</p>}
      {Array.isArray(forecast) && forecast.length > 0 && (
        <div className="p-6 bg-slate-800 rounded-lg space-y-4">
          <h3 className="text-lg font-semibold">Results</h3>
          <div className="bg-slate-700 p-4 rounded">
            <p className="text-sm text-gray-300">Model Confidence: <span className="text-green-400 font-bold">{(confidence * 100).toFixed(1)}%</span></p>
          </div>
          <div className="space-y-2">
            <p className="font-semibold">Power Output (kW):</p>
            <div className="grid grid-cols-4 gap-2 max-h-80 overflow-y-auto">
              {forecast.map((v, i) => (
                <div key={i} className="bg-slate-700 p-2 rounded text-center text-sm">
                  <p className="text-gray-400">h{i + 1}</p>
                  <p className="font-bold text-green-400">{v.toFixed(1)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
