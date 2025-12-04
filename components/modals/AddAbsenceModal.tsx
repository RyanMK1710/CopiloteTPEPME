import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { AbsenceType } from '../../types';

interface AddAbsenceModalProps {
  onClose: () => void;
}

const CloseIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const CalendarUserIcon = (props: React.SVGProps<SVGSVGElement>) => (
     <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="4.33301" y="6" width="31.3333" height="30" rx="3" stroke="#A8B3C2" strokeWidth="2.5"/>
        <line x1="4.33301" y1="16" x2="35.6663" y2="16" stroke="#A8B3C2" strokeWidth="2.5"/>
        <line x1="12.333" y1="4" x2="12.333" y2="10" stroke="#A8B3C2" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="27.667" y1="4" x2="27.667" y2="10" stroke="#A8B3C2" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="20" cy="24" r="3.5" stroke="#3b82f6" strokeWidth="2"/>
        <path d="M26 32C26 28.6863 23.3137 26 20 26C16.6863 26 14 28.6863 14 32" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const InformationCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
    </svg>
);

const CalendarInputIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" />
    </svg>
);


const AddAbsenceModal: React.FC<AddAbsenceModalProps> = ({ onClose }) => {
    const { personnel, addAbsence } = useData();
    const [selectedPersonnelId, setSelectedPersonnelId] = useState<string>(personnel.length > 0 ? personnel[0].id : '');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [absenceType, setAbsenceType] = useState<AbsenceType>('Congés payés');
    const [days, setDays] = useState(1);

    const selectedPersonnel = personnel.find(p => p.id === selectedPersonnelId);

    useEffect(() => {
        if (startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            if (end >= start) {
                const diffTime = Math.abs(end.getTime() - start.getTime());
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
                setDays(diffDays);
            }
        }
    }, [startDate, endDate]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addAbsence({
            personnelId: selectedPersonnelId,
            startDate,
            endDate,
            type: absenceType,
            days,
            status: 'En attente'
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="p-6 relative">
                    <button onClick={onClose} className="absolute top-6 left-6 text-gray-400 hover:text-gray-600">
                        <CloseIcon className="w-7 h-7" />
                    </button>
                    <div className="flex items-center justify-center space-x-3">
                        <CalendarUserIcon />
                        <h2 className="text-2xl text-gray-800">Ajouter <span className="font-bold">une absence</span></h2>
                    </div>
                </div>
                <hr/>
                <form onSubmit={handleSubmit} className="p-8 pt-6 space-y-6">
                    <div className="text-center">
                        <p className="text-slate-500">Jours de congés restants :</p>
                        <div className="flex items-center justify-center space-x-2">
                            <p className="text-5xl font-bold text-slate-800">
                                {selectedPersonnel ? selectedPersonnel.remainingLeave.toFixed(2).replace('.', ',') : '0,00'}
                            </p>
                            <InformationCircleIcon className="w-6 h-6 text-slate-400" />
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-slate-500">Salarié *</label>
                            <select
                                value={selectedPersonnelId}
                                onChange={(e) => setSelectedPersonnelId(e.target.value)}
                                className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm bg-white focus:ring-brand-500 focus:border-brand-500"
                            >
                                {personnel.map(p => (
                                    <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>
                                ))}
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                                <label className="text-sm font-medium text-slate-500">Date de début *</label>
                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={e => setStartDate(e.target.value)}
                                    required
                                    className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm"
                                />
                            </div>
                            <div className="relative">
                                <label className="text-sm font-medium text-slate-500">Date de fin *</label>
                                <input
                                    type="date"
                                    value={endDate}
                                    onChange={e => setEndDate(e.target.value)}
                                    required
                                    className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-slate-500">Type d'absence *</label>
                            <select
                                value={absenceType}
                                onChange={(e) => setAbsenceType(e.target.value as AbsenceType)}
                                className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm bg-white focus:ring-brand-500 focus:border-brand-500"
                            >
                                <option>Congés payés</option>
                                <option>RTT</option>
                                <option>Maladie</option>
                                <option>Sans solde</option>
                                <option>Autre</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-slate-500">Nombre de jours *</label>
                            <input
                                type="number"
                                value={days}
                                onChange={(e) => setDays(Number(e.target.value))}
                                required
                                className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm"
                            />
                        </div>
                    </div>
                    
                    <div className="flex justify-center pt-4">
                        <button type="button" onClick={onClose} className="bg-white text-gray-700 font-semibold py-2 px-6 rounded-full border border-gray-300 hover:bg-gray-100 mr-4">Annuler</button>
                        <button type="submit" className="bg-lime-500 text-white font-semibold py-2 px-6 rounded-full hover:bg-lime-600">Valider</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddAbsenceModal;