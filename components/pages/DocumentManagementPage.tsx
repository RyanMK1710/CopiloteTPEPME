import React from 'react';

const DocumentArrowUpIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
    </svg>
);


const DocumentManagementPage: React.FC = () => {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      // Here you would typically handle the file upload, e.g., to a server or state.
      alert(`Fichier "${file.name}" sélectionné. La logique de téléversement est à implémenter.`);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-semibold text-gray-800">Gestion des Documents</h1>
      <p className="mt-2 text-gray-600">
        Importez et gérez vos documents importants comme les Conditions Générales de Vente (CGV).
      </p>

      <div className="mt-8 bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Importer vos Conditions Générales de Vente</h2>
        
        <div className="border-2 border-dashed border-slate-300 rounded-lg p-12 text-center transition-colors hover:border-brand-500 hover:bg-brand-50/50">
            <label htmlFor="cgv-upload" className="cursor-pointer">
                <div className="flex flex-col items-center justify-center">
                    <DocumentArrowUpIcon className="w-12 h-12 text-slate-400" />
                    <p className="mt-2 text-sm text-slate-600">
                        <span className="font-semibold text-brand-600">Cliquez pour importer</span> ou glissez-déposez
                    </p>
                    <p className="text-xs text-slate-500">PDF, DOCX (MAX. 5MB)</p>
                </div>
                <input
                    id="cgv-upload"
                    type="file"
                    className="hidden"
                    onChange={handleFileUpload}
                    accept=".pdf,.doc,.docx"
                />
            </label>
        </div>

        <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-700">Document Actuel</h3>
            <div className="mt-4 p-4 border rounded-md bg-slate-50 flex items-center justify-between">
                <p className="text-sm text-slate-500">
                    Aucun document de CGV n'a encore été importé.
                </p>
                {/* Once a document is uploaded, display its name and a delete button here */}
            </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentManagementPage;
