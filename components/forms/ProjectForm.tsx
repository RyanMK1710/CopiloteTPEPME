import React, { useState } from 'react';
import Modal from '../ui/Modal';
import { useData } from '../../context/DataContext';

// This is a placeholder as Project type is not fully defined in types.ts
export interface Project {
  id: string;
  name: string;
  clientName: string;
  status: string;
}


interface ProjectFormProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ project, onClose }) => {
  const { clients } = useData();
  const [formData, setFormData] = useState(() => {
    if (project) return { ...project };
    return {
      name: '',
      clientName: clients[0]?.name || '',
      status: 'En cours',
    };
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic to add/update project would go here
    console.log('Saving project:', formData);
    onClose();
  };

  return (
    <Modal isOpen={true} onClose={onClose} title={project ? 'Modifier le projet' : 'Créer un projet'}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nom du projet</label>
          <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Client</label>
          <select name="clientName" value={formData.clientName} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm">
            {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Statut</label>
           <select name="status" value={formData.status} onChange={handleInputChange} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm">
            <option>En cours</option>
            <option>Terminé</option>
            <option>En attente</option>
          </select>
        </div>
        <div className="flex justify-end pt-4 border-t">
          <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-gray-300">Annuler</button>
          <button type="submit" className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700">Enregistrer</button>
        </div>
      </form>
    </Modal>
  );
};

export default ProjectForm;
