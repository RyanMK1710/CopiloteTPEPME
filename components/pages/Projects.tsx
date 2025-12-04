import React, { useState } from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import TaskForm from '../forms/TaskForm';
import ProjectForm from '../forms/ProjectForm';
import { Task, TaskStatus, TaskPriority } from '../../types';


const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>);
const TableauIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="6" y="8" width="16" height="5" rx="2.5" stroke={props.stroke || "#334155"} strokeWidth="2"/>
        <line x1="9" y1="10.5" x2="19" y2="10.5" stroke={props.stroke || "#334155"} strokeWidth="2" strokeLinecap="round"/>
        <rect x="6" y="15" width="16" height="5" rx="2.5" stroke={props.stroke || "#334155"} strokeWidth="2"/>
        <line x1="9" y1="17.5" x2="19" y2="17.5" stroke={props.stroke || "#334155"} strokeWidth="2" strokeLinecap="round"/>
    </svg>
);
const CalendrierIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect x="6" y="7" width="16" height="14" rx="2" stroke={props.stroke || "#A8B3C2"} strokeWidth="2"/>
        <line x1="6" y1="12" x2="22" y2="12" stroke={props.stroke || "#A8B3C2"} strokeWidth="2"/>
        <line x1="11" y1="7" x2="11" y2="5" stroke={props.stroke || "#A8B3C2"} strokeWidth="2" strokeLinecap="round"/>
        <line x1="17" y1="7" x2="17" y2="5" stroke={props.stroke || "#A8B3C2"} strokeWidth="2" strokeLinecap="round"/>
        <rect x="9" y="15" width="2" height="2" fill={props.stroke || "#A8B3C2"}/>
        <rect x="13" y="15" width="2" height="2" fill={props.stroke || "#A8B3C2"}/>
        <rect x="17" y="15" width="2" height="2" fill={props.stroke || "#A8B3C2"}/>
        <rect x="9" y="19" width="2" height="2" fill={props.stroke || "#A8B3C2"}/>
    </svg>
);
const BellIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg>);
const ChatBubbleLeftEllipsisIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.76 9.76 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.455.09-.934 0-1.391l-.09-1.293a7.46 7.46 0 01-1.66-2.986 7.46 7.46 0 01-1.66-2.986l-.09-1.293c0-.455.001-.936.09-1.391a4.48 4.48 0 00-.978-2.025 5.969 5.969 0 01.474-.065 9.76 9.76 0 01-2.555-.337A8.25 8.25 0 0121 12z" /></svg>);
const DocumentTextIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>);
const ClockIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>);
const ChevronDownIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>);
const ChevronLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>);
const ChevronRightIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>);
const ChevronDoubleLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L5.25 12l7.5-7.5" /></svg>);
const ChevronDoubleRightIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M5.25 4.5l7.5 7.5-7.5 7.5m6-15l7.5 7.5-7.5 7.5" /></svg>);


const TaskListPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('Tableau');
    const { tasks } = useData();
    const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    const getPriorityClasses = (priority: TaskPriority) => {
        switch(priority) {
            case TaskPriority.HIGH: return "bg-orange-500 text-white";
            case TaskPriority.URGENT: return "bg-red-500 text-white";
            case TaskPriority.MEDIUM: return "bg-yellow-400 text-yellow-900";
            case TaskPriority.LOW: return "bg-blue-400 text-white";
            default: return "bg-slate-400 text-white";
        }
    };
    
    const getStatusClasses = (status: TaskStatus) => {
        switch(status) {
            case TaskStatus.OPEN: return "bg-green-500 text-white";
            case TaskStatus.IN_PROGRESS: return "bg-blue-500 text-white";
            case TaskStatus.DONE: return "bg-slate-500 text-white";
            default: return "bg-slate-400 text-white";
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-slate-800">Tâches en cours</h2>
                <button 
                    onClick={() => { setEditingTask(null); setIsTaskFormOpen(true); }} 
                    className="bg-sky-500 text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-sky-600 flex items-center shadow-sm"
                >
                    <PlusIcon className="w-5 h-5 mr-2"/>
                    Ajouter une tâche
                </button>
            </div>
    
            <div className="flex items-end border-b border-slate-200">
                <button onClick={() => setActiveTab('Tableau')} className={`flex items-center space-x-2 px-4 py-2 transition-colors ${activeTab === 'Tableau' ? 'bg-white border-t border-l border-r border-slate-200 rounded-t-lg -mb-px' : 'bg-transparent text-slate-500'}`}>
                    <TableauIcon stroke={activeTab === 'Tableau' ? '#334155' : '#94A3B8'} />
                    <span className={activeTab === 'Tableau' ? 'font-semibold text-slate-800' : 'font-medium'}>Tableau</span>
                </button>
                <button onClick={() => setActiveTab('Calendrier')} className={`flex items-center space-x-2 px-4 py-2 transition-colors ${activeTab === 'Calendrier' ? 'bg-white border-t border-l border-r border-slate-200 rounded-t-lg -mb-px' : 'bg-slate-200/60 text-slate-500'}`}>
                    <CalendrierIcon stroke={activeTab === 'Calendrier' ? '#334155' : '#94A3B8'}/>
                    <span className={activeTab === 'Calendrier' ? 'font-semibold text-slate-800' : 'font-medium'}>Calendrier</span>
                </button>
            </div>
          
            <div className="bg-white rounded-b-lg rounded-tr-lg shadow-sm border border-slate-200 -mt-6">
              {activeTab === 'Tableau' && (
                <div className="p-6 space-y-4">
                  <div className="flex justify-start">
                      <a href="#" className="text-sm text-slate-600 hover:underline">Export</a>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-sm w-full">
                      <thead>
                        <tr className="bg-slate-50">
                            {['Titre', 'Priorité', 'Client', 'Projet', 'Début', 'Fin', 'Butoir', 'Charge', 'Statut', 'Affectation'].map(header => (
                                <th key={header} className="px-3 py-3 text-left font-medium text-slate-600 whitespace-nowrap">
                                    <div className="flex items-center">
                                        {header}
                                        {header === 'Titre' && <ChevronDownIcon className="w-4 h-4 ml-1 text-blue-600" />}
                                    </div>
                                </th>
                            ))}
                        </tr>
                        <tr className="border-t border-b">
                            <td className="p-1"><input type="text" className="w-full border-slate-300 rounded-md p-1.5 text-sm"/></td>
                            <td className="p-1"><select className="w-full border-slate-300 rounded-md p-1.5 text-sm bg-white"><option></option></select></td>
                            <td className="p-1"><input type="text" className="w-full border-slate-300 rounded-md p-1.5 text-sm"/></td>
                            <td className="p-1"><input type="text" className="w-full border-slate-300 rounded-md p-1.5 text-sm"/></td>
                            <td className="p-1"><input type="text" className="w-full border-slate-300 rounded-md p-1.5 text-sm"/></td>
                            <td className="p-1"><input type="text" className="w-full border-slate-300 rounded-md p-1.5 text-sm"/></td>
                            <td className="p-1"><input type="text" className="w-full border-slate-300 rounded-md p-1.5 text-sm"/></td>
                            <td className="p-1"><input type="text" className="w-full border-slate-300 rounded-md p-1.5 text-sm"/></td>
                            <td className="p-1"><select className="w-full border-slate-300 rounded-md p-1.5 text-sm bg-white"><option></option></select></td>
                            <td className="p-1"><input type="text" className="w-full border-slate-300 rounded-md p-1.5 text-sm"/></td>
                        </tr>
                      </thead>
                      <tbody>
                        {tasks.map(task => (
                            <tr key={task.id} className="border-t">
                                <td className="px-3 py-3 align-top">
                                    <div className="font-semibold text-blue-600">#{task.number} {task.title}</div>
                                    <div className="flex items-center space-x-2 mt-1">
                                        <BellIcon className="w-4 h-4 text-slate-400" />
                                        <ChatBubbleLeftEllipsisIcon className="w-4 h-4 text-slate-400" />
                                        <DocumentTextIcon className="w-4 h-4 text-slate-400" />
                                        <ClockIcon className="w-4 h-4 text-slate-400" />
                                    </div>
                                </td>
                                <td className="px-3 py-3 align-top"><span className={`px-2 py-0.5 rounded-md text-xs font-semibold ${getPriorityClasses(task.priority)}`}>{task.priority}</span></td>
                                <td className="px-3 py-3 align-top"><a href="#" className="text-blue-600 hover:underline">{task.clientName}</a></td>
                                <td className="px-3 py-3 align-top"><a href="#" className="text-blue-600 hover:underline">{task.projectName}</a></td>
                                <td className="px-3 py-3 align-top text-slate-600 whitespace-nowrap">{new Date(task.startDate).toLocaleDateString('fr-FR')}</td>
                                <td className="px-3 py-3 align-top text-slate-600 whitespace-nowrap">{new Date(task.endDate).toLocaleDateString('fr-FR')}</td>
                                <td className="px-3 py-3 align-top text-slate-500 whitespace-nowrap">{task.deadline ? new Date(task.deadline).toLocaleDateString('fr-FR') : '__/__/____'}</td>
                                <td className="px-3 py-3 align-top"><span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-sky-500 text-white">{task.load}</span></td>
                                <td className="px-3 py-3 align-top"><span className={`px-2 py-0.5 rounded-md text-xs font-semibold ${getStatusClasses(task.status)}`}>0. {task.status}</span></td>
                                <td className="px-3 py-3 align-top">
                                    <div className="border rounded-md px-2 py-1 flex items-center justify-between bg-white">
                                        <span className="text-slate-700">{task.assignedTo}</span>
                                        <ChevronDownIcon className="w-4 h-4 text-slate-400" />
                                    </div>
                                </td>
                            </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex justify-between items-center text-sm text-slate-600 pt-2">
                    <span>Ligne 1-{tasks.length} sur {tasks.length}</span>
                    <div className="flex items-center space-x-2">
                        <button className="p-1 disabled:opacity-50" disabled><ChevronDoubleLeftIcon className="w-5 h-5"/></button>
                        <button className="p-1 disabled:opacity-50" disabled><ChevronLeftIcon className="w-5 h-5"/></button>
                        <div className="flex items-center space-x-1">
                            <span>Page</span>
                            <select className="border border-slate-300 rounded-md p-1.5">
                                <option>1</option>
                            </select>
                            <span>sur 1</span>
                        </div>
                        <button className="p-1 disabled:opacity-50" disabled><ChevronRightIcon className="w-5 h-5"/></button>
                        <button className="p-1 disabled:opacity-50" disabled><ChevronDoubleRightIcon className="w-5 h-5"/></button>
                    </div>
                </div>
                </div>
              )}
              {activeTab === 'Calendrier' && (
                <div className="p-6 text-center text-slate-500 min-h-[300px] flex items-center justify-center">
                    <p>La vue Calendrier est en cours de développement.</p>
                </div>
              )}
            </div>
    
            {isTaskFormOpen && <TaskForm task={editingTask} onClose={() => setIsTaskFormOpen(false)} />}
        </div>
    );
};


const ProjectListPage: React.FC = () => {
    // This is a placeholder as MOCK_PROJECTS is missing from data.ts
    const [projects, setProjects] = useState<Project[]>([]);
    const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    
    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-slate-700">Liste des projets</h2>
                <button onClick={() => { setEditingProject(null); setIsProjectFormOpen(true); }} className="bg-brand-600 text-white font-semibold py-2 px-4 rounded-lg">Nouveau Projet</button>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
                {projects.length === 0 ? (
                     <p className="text-slate-500 text-center py-8">Aucun projet pour le moment.</p>
                ) : (
                    <p>{projects.length} projets</p>
                )}
            </div>
            {isProjectFormOpen && <ProjectForm project={editingProject} onClose={() => setIsProjectFormOpen(false)} />}
        </div>
    );
};

// Placeholder Project type if not defined elsewhere
interface Project { id: string; name: string; clientName: string; status: string; }

const Projects: React.FC = () => {
    const location = useLocation();

    // Redirect to tasks page by default as it's the implemented one.
    if (location.pathname === '/projets' || location.pathname === '/projets/') {
        return <Navigate to="/projets/taches" replace />;
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-slate-800">Projets</h1>
            <div className="flex border-b">
                <Link to="/projets/liste" className={`py-2 px-4 text-sm font-medium ${location.pathname.includes('/liste') ? 'border-b-2 border-brand-500 text-brand-600' : 'text-slate-500 hover:text-slate-700'}`}>
                    Liste des projets
                </Link>
                <Link to="/projets/taches" className={`py-2 px-4 text-sm font-medium ${location.pathname.includes('/taches') ? 'border-b-2 border-brand-500 text-brand-600' : 'text-slate-500 hover:text-slate-700'}`}>
                    Tâches
                </Link>
            </div>
            
            <Routes>
                <Route path="liste" element={<ProjectListPage />} />
                <Route path="taches" element={<TaskListPage />} />
                <Route index element={<Navigate to="taches" replace />} />
            </Routes>
        </div>
    );
};

export default Projects;