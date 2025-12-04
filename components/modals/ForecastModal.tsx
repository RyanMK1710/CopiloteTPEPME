import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Modal from '../ui/Modal';
import { useData } from '../../context/DataContext';
import { generateForecast } from '../../services/geminiService';

interface ForecastModalProps {
  isOpen: boolean;
  onClose: () => void;
  forecastType: 'ca' | 'tresorerie';
}

interface ForecastData {
  summary: string;
  forecastData: { month: string, amount: number }[];
}

const formatCurrencyForChart = (value: number) => new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  notation: 'compact',
  compactDisplay: 'short'
}).format(value);


const ForecastModal: React.FC<ForecastModalProps> = ({ isOpen, onClose, forecastType }) => {
  const { invoices, quotes, expenses } = useData();
  const [forecastData, setForecastData] = useState<ForecastData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchForecast = async () => {
      if (!isOpen) return;
      
      setIsLoading(true);
      setError(null);
      setForecastData(null);

      try {
        const data = await generateForecast(forecastType, { invoices, quotes, expenses });
        setForecastData(data);
      } catch (err) {
        setError("Désolé, une erreur est survenue lors de la génération de la prévision. Veuillez réessayer.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchForecast();
  }, [isOpen, forecastType, invoices, quotes, expenses]);

  const title = forecastType === 'ca' ? 'Prévisionnel de Chiffre d\'Affaires' : 'Prévisionnel de Trésorerie';
  const lineColor = forecastType === 'ca' ? '#22c55e' : '#3b82f6';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div>
        {isLoading && (
          <div className="flex flex-col items-center justify-center h-64">
             <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
             <p className="mt-4 text-slate-600">Analyse de vos données en cours...</p>
          </div>
        )}
        {error && <p className="text-center text-red-600">{error}</p>}
        {forecastData && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-800">Analyse de l'IA</h3>
              <p className="mt-2 text-slate-600 bg-slate-50 p-4 rounded-md border border-slate-200">
                {forecastData.summary}
              </p>
            </div>
             <div>
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Prévisions sur 3 mois</h3>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <LineChart
                            data={forecastData.forecastData}
                            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis tickFormatter={formatCurrencyForChart} />
                            <Tooltip formatter={(value: number) => [new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value), 'Montant']} />
                            <Legend />
                            <Line type="monotone" dataKey="amount" name={forecastType === 'ca' ? "CA Prévisionnel" : "Trésorerie Prévisionnelle"} stroke={lineColor} strokeWidth={2} activeDot={{ r: 8 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <p className="text-xs text-slate-500 text-center pt-4 border-t">
                Avertissement : Cette prévision est générée par une IA et est basée sur les données actuelles. Elle ne constitue pas un conseil financier et doit être utilisée à titre indicatif.
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default ForecastModal;