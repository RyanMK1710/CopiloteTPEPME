import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Task, TaskPriority, TaskStatus } from '../../types';

interface TaskFormProps {
  task: Task | Omit<Task, 'id' | 'number'> | null;
  onClose: () => void;
}

// Icons
const CloseIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const CheckboxIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="7" y="7" width="26" height="26" rx="4" fill="white" stroke="#38BDF8" strokeWidth="2"/>
        <path d="M14 20.5L18 24.5L26.5 16" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const CalendarIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18" />
    </svg>
);

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);


const TaskForm: React.FC<TaskFormProps> = ({ task, onClose }) => {
    const { clients, personnel, addTask, updateTask } = useData();

    const [formData, setFormData] = useState<Omit<Task, 'id' | 'number' | 'status'>>(() => {
        if (task && 'title' in task) {
            return {
                title: task.title,
                assignedTo: task.assignedTo,
                clientName: task.clientName,
                projectName: task.projectName,
                description: task.description || '',
                priority: task.priority,
                startDate: task.startDate,
                endDate: task.endDate,
                deadline: task.deadline,
                load: task.load
            };
        }
        return {
            title: '',
            assignedTo: personnel.length > 0 ? `${personnel[0].firstName} ${personnel[0].lastName}` : '',
            clientName: '',
            projectName: '',
            description: '',
            priority: TaskPriority.MEDIUM,
            startDate: '',
            endDate: '',
            deadline: '',
            load: '00 h 00'
        };
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePriorityChange = (priority: TaskPriority) => {
        setFormData(prev => ({ ...prev, priority }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (task && 'id' in task) {
             // updateTask({ ...formData, id: task.id, number: task.number, status: task.status });
             console.log("Update logic not fully implemented yet.");
        } else {
            addTask({ ...formData, status: TaskStatus.OPEN });
        }
        onClose();
    };
    
    const priorityOptions = [
        { label: 'Basse', value: TaskPriority.LOW, color: 'border-slate-300' },
        { label: 'Normale', value: TaskPriority.MEDIUM, color: 'border-sky-500' },
        { label: 'Haute', value: TaskPriority.HIGH, color: 'border-orange-400' },
        { label: 'Urgente', value: TaskPriority.URGENT, color: 'border-red-400' }
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40" onClick={onClose}>
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                {/* Header */}
                <div className="flex items-center p-4 border-b">
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 mr-4">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                    <CheckboxIcon className="w-8 h-8 mr-3" />
                    <h2 className="text-2xl font-semibold text-gray-800">Création d'une <span className="font-bold">nouvelle tâche</span></h2>
                </div>
                
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
                    <div className="p-8 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <input type="text" name="title" placeholder="Titre de la tâche *" value={formData.title} onChange={handleInputChange} required className="col-span-1 p-2 border border-gray-300 rounded-md shadow-sm" />
                            <select name="assignedTo" value={formData.assignedTo} onChange={handleInputChange} className="col-span-1 p-2 border border-gray-300 rounded-md shadow-sm bg-white">
                                {personnel.map(p => <option key={p.id} value={`${p.firstName} ${p.lastName}`}>{p.firstName} {p.lastName}</option>)}
                            </select>
                            <input type="text" name="clientName" placeholder="Client" value={formData.clientName} onChange={handleInputChange} className="col-span-1 p-2 border border-gray-300 rounded-md shadow-sm" />
                            <select name="projectName" value={formData.projectName} onChange={handleInputChange} className="col-span-1 p-2 border border-gray-300 rounded-md shadow-sm bg-white">
                                <option value="" disabled>Projet parent</option>
                                {/* Add project options here if available */}
                            </select>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700">Description</label>
                            <textarea name="description" value={formData.description} onChange={handleInputChange} rows={4} className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm relative">
                            </textarea>
                             <span className="text-xs text-gray-400 float-right -mt-6 mr-2">Style</span>
                        </div>

                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">Priorité</label>
                            <div className="flex space-x-2">
                                {priorityOptions.map(opt => (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => handlePriorityChange(opt.value)}
                                        className={`px-4 py-2 rounded-md font-semibold text-sm border-2 transition-colors ${formData.priority === opt.value ? `bg-sky-400 text-white ${opt.color}` : `bg-white text-slate-700 ${opt.color}`}`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="p-4 border border-sky-200 rounded-lg bg-sky-50/30 space-y-4">
                             <h4 className="font-semibold text-slate-700">Quand prévoyez-vous de travailler sur cette tâche ?</h4>
                             <div className="grid grid-cols-2 gap-4">
                                 <div className="relative">
                                     <label className="text-xs font-medium text-gray-500">Du</label>
                                     <input type="date" name="startDate" value={formData.startDate} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded-md pr-10" placeholder="jj/mm/aaaa" />
                                     <CalendarIcon className="w-5 h-5 text-gray-400 absolute right-3 top-7" />
                                 </div>
                                  <div className="relative">
                                     <label className="text-xs font-medium text-gray-500">au</label>
                                     <input type="date" name="endDate" value={formData.endDate} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded-md pr-10" placeholder="jj/mm/aaaa"/>
                                     <CalendarIcon className="w-5 h-5 text-gray-400 absolute right-3 top-7" />
                                 </div>
                                   <div className="relative">
                                     <label className="text-xs font-medium text-gray-500">Date butoir</label>
                                     <input type="date" name="deadline" value={formData.deadline} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded-md pr-10" />
                                     <CalendarIcon className="w-5 h-5 text-gray-400 absolute right-3 top-7" />
                                 </div>
                                 <div>
                                     <label className="text-xs font-medium text-gray-500">Durée estimée</label>
                                     <input type="text" name="load" value={formData.load} onChange={handleInputChange} className="w-full p-2 border border-gray-300 rounded-md" placeholder="00 h 00" />
                                 </div>
                             </div>
                        </div>

                         <div>
                            <button type="button" className="text-sm text-blue-600 hover:underline flex items-center">
                                <PlusIcon className="w-4 h-4 mr-1" />
                                Ajouter un document
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-end p-6 border-t bg-slate-50 rounded-b-lg">
                      <button type="button" onClick={onClose} className="bg-white text-gray-700 font-semibold py-2 px-6 rounded-lg border border-gray-300 hover:bg-gray-100 mr-2">Annuler</button>
                      <button type="submit" className="bg-lime-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-lime-600">Valider</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TaskForm;