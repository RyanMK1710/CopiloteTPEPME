import React, { useState, useEffect, useRef } from 'react';
import Modal from '../ui/Modal';
import { useData } from '../../context/DataContext';
import { ExpenseReport, ExpenseReportItem, ExpenseReportStatus, ExpenseCategory } from '../../types';

interface ExpenseReportFormProps {
  report: ExpenseReport | null;
  onClose: () => void;
}

// Icons
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.067-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
);

const PaperClipIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3.375 3.375 0 1112.81 8.42l-7.693 7.693a1.125 1.125 0 01-1.591-1.591l7.693-7.693a3.375 3.375 0 014.774 4.774l-10.94 10.94a4.5 4.5 0 11-6.364-6.364l.808-.808" />
    </svg>
);

const CameraIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.776 48.776 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
    </svg>
);

const XMarkIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);


interface CameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (imageDataUrl: string) => void;
}

const CameraModal: React.FC<CameraModalProps> = ({ isOpen, onClose, onCapture }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopCamera();
    }
    
    return () => {
      stopCamera();
    };
  }, [isOpen]);

  const startCamera = async () => {
    setCapturedImage(null);
    setError(null);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError("Impossible d'accéder à la caméra. Veuillez vérifier les permissions dans votre navigateur.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      const context = canvas.getContext('2d');
      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        stopCamera();
      }
    }
  };

  const handleRetake = () => {
    startCamera();
  };

  const handleUsePhoto = () => {
    if (capturedImage) {
      onCapture(capturedImage);
    }
  };
  
  const handleClose = () => {
      stopCamera();
      onClose();
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-75" onClick={handleClose}>
        <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center p-4 border-b">
                <h2 className="text-xl font-semibold text-gray-800">Prendre une photo du reçu</h2>
                <button onClick={handleClose} className="text-gray-500 hover:text-gray-800">
                    <XMarkIcon className="w-6 h-6" />
                </button>
            </div>
            <div className="p-6">
                <div className="flex flex-col items-center">
                    {error && <p className="text-red-500 mb-4">{error}</p>}
                    <div className="relative w-full max-w-lg bg-black rounded-md overflow-hidden">
                    {!capturedImage ? (
                        <video ref={videoRef} autoPlay playsInline className="w-full h-auto" />
                    ) : (
                        <img src={capturedImage} alt="Reçu capturé" className="w-full h-auto" />
                    )}
                    <canvas ref={canvasRef} className="hidden" />
                    </div>
                    <div className="mt-6 flex space-x-4">
                    {!capturedImage ? (
                        <>
                        <button onClick={handleClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300">Annuler</button>
                        <button onClick={handleCapture} disabled={!!error || !stream} className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700 disabled:bg-brand-300">
                            Capturer
                        </button>
                        </>
                    ) : (
                        <>
                        <button onClick={handleRetake} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300">Reprendre</button>
                        <button onClick={handleUsePhoto} className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700">
                            Utiliser cette photo
                        </button>
                        </>
                    )}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};


const ExpenseReportForm: React.FC<ExpenseReportFormProps> = ({ report, onClose }) => {
  const { addExpenseReport, updateExpenseReport, expenseReports } = useData();
  const [formData, setFormData] = useState<Omit<ExpenseReport, 'id'>>(() => {
    if (report) return { ...report };
    const nextReportNumber = expenseReports.length + 1;
    const today = new Date().toISOString().split('T')[0];
    return {
      reportNumber: `NDF-${today.substring(0, 4)}-${String(nextReportNumber).padStart(3, '0')}`,
      submissionDate: today,
      status: ExpenseReportStatus.DRAFT,
      items: [],
    };
  });

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [currentItemIndexForCamera, setCurrentItemIndexForCamera] = useState<number | null>(null);

  const handleItemChange = (index: number, field: keyof Omit<ExpenseReportItem, 'id'>, value: string | number) => {
    const newItems = [...formData.items];
    (newItems[index] as any)[field] = value;
    setFormData({ ...formData, items: newItems });
  };

  const handleReceiptUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
            const newItems = [...formData.items];
            newItems[index].receiptImage = reader.result as string;
            setFormData({ ...formData, items: newItems });
        };
        reader.readAsDataURL(file);
    }
  };
  
  const handleTakePhotoClick = (index: number) => {
    setCurrentItemIndexForCamera(index);
    setIsCameraOpen(true);
  };

  const handleCapturePhoto = (imageDataUrl: string) => {
    if (currentItemIndexForCamera !== null) {
        const newItems = [...formData.items];
        newItems[currentItemIndexForCamera].receiptImage = imageDataUrl;
        setFormData({ ...formData, items: newItems });
    }
    setIsCameraOpen(false);
    setCurrentItemIndexForCamera(null);
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { 
        id: `new-${Date.now()}`, 
        date: new Date().toISOString().split('T')[0],
        description: '', 
        amount: 0,
        category: ExpenseCategory.OTHER,
      }],
    });
  };

  const removeItem = (index: number) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  const handleSubmit = (newStatus: ExpenseReportStatus) => {
    const finalData = { ...formData, status: newStatus };
    if (report) {
      updateExpenseReport({ ...finalData, id: report.id });
    } else {
      addExpenseReport({ ...finalData, id: `ndf-${Date.now()}` });
    }
    onClose();
  };

  const totalAmount = formData.items.reduce((acc, item) => acc + (Number(item.amount) || 0), 0);
  const formatCurrency = (amount: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);

  return (
    <>
      <Modal isOpen={true} onClose={onClose} title={report ? 'Modifier la note de frais' : 'Créer une note de frais'}>
        <div className="space-y-6">
          <div className="flex justify-between items-center pb-4 border-b">
              <h3 className="text-lg font-medium text-gray-900">{formData.reportNumber}</h3>
              <span className="text-lg font-bold text-gray-800">{formatCurrency(totalAmount)}</span>
          </div>

          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {formData.items.map((item, index) => (
              <div key={item.id} className="p-4 border rounded-md grid grid-cols-12 gap-x-4 gap-y-2 relative bg-gray-50">
                  <div className="col-span-12 md:col-span-6">
                      <label className="text-xs font-medium text-gray-600">Description</label>
                      <input type="text" placeholder="Description" value={item.description} onChange={e => handleItemChange(index, 'description', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" />
                  </div>
                  <div className="col-span-6 md:col-span-3">
                      <label className="text-xs font-medium text-gray-600">Montant (€)</label>
                      <input type="number" step="0.01" placeholder="0.00" value={item.amount} onChange={e => handleItemChange(index, 'amount', parseFloat(e.target.value))} className="w-full p-2 border border-gray-300 rounded-md" />
                  </div>
                   <div className="col-span-6 md:col-span-3">
                      <label className="text-xs font-medium text-gray-600">Date</label>
                      <input type="date" value={item.date} onChange={e => handleItemChange(index, 'date', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md" />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                      <label className="text-xs font-medium text-gray-600">Catégorie</label>
                      <select value={item.category} onChange={e => handleItemChange(index, 'category', e.target.value)} className="w-full p-2 border border-gray-300 rounded-md">
                          {Object.values(ExpenseCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                      </select>
                  </div>
                  <div className="col-span-12 md:col-span-6 flex items-end space-x-2">
                      <div className="flex-grow">
                            <label className="text-xs font-medium text-gray-600">Justificatif</label>
                            <div className="flex items-center space-x-2 mt-1">
                                <label className="flex-1 flex items-center justify-center px-2 py-1.5 border border-gray-300 rounded-md cursor-pointer bg-white hover:bg-gray-100">
                                    <PaperClipIcon className="w-5 h-5 mr-2 text-gray-500" />
                                    <span className="text-sm text-gray-600 truncate">
                                        {item.receiptImage ? 'Image chargée' : 'Choisir...'}
                                    </span>
                                    <input type='file' className="hidden" accept="image/*,.pdf" onChange={(e) => handleReceiptUpload(index, e)} />
                                </label>
                                <button type="button" onClick={() => handleTakePhotoClick(index)} className="flex-shrink-0 p-2 border border-gray-300 rounded-md bg-white hover:bg-gray-100" title="Prendre une photo">
                                    <CameraIcon className="w-5 h-5 text-gray-500" />
                                </button>
                            </div>
                        </div>
                        {item.receiptImage && <img src={item.receiptImage} alt="Aperçu du reçu" className="h-10 w-10 object-cover rounded-md border self-end" />}
                  </div>

                  <button type="button" onClick={() => removeItem(index)} className="absolute top-2 right-2 text-red-500 hover:text-red-700">
                      <TrashIcon className="w-5 h-5"/>
                  </button>
              </div>
            ))}
            <button type="button" onClick={addItem} className="mt-2 w-full py-2 text-sm font-medium text-brand-600 border-2 border-dashed border-brand-400 rounded-md hover:bg-brand-50">
              + Ajouter une dépense
            </button>
          </div>
          
          <div className="flex justify-end pt-4 border-t gap-2">
            <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300">Annuler</button>
            <button type="button" onClick={() => handleSubmit(ExpenseReportStatus.DRAFT)} className="bg-white text-brand-600 border border-brand-600 font-bold py-2 px-4 rounded-lg hover:bg-brand-50">Enregistrer en brouillon</button>
            <button type="button" onClick={() => handleSubmit(ExpenseReportStatus.SUBMITTED)} className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700">Soumettre</button>
          </div>
        </div>
      </Modal>

      {isCameraOpen && (
        <CameraModal 
            isOpen={isCameraOpen}
            onClose={() => setIsCameraOpen(false)}
            onCapture={handleCapturePhoto}
        />
      )}
    </>
  );
};

export default ExpenseReportForm;