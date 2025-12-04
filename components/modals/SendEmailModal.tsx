import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import { sendEmail } from '../../services/emailService';

// Icons
const PaperAirplaneIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>);
const DocumentTextIcon = (props: React.SVGProps<SVGSVGElement>) => (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m.75 12l3 3m0 0l3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>);


interface EmailData {
    to: string;
    subject: string;
    body: string;
    attachmentName: string;
}

interface SendEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialEmailData: EmailData;
}

const SendEmailModal: React.FC<SendEmailModalProps> = ({ isOpen, onClose, initialEmailData }) => {
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (initialEmailData) {
      setSubject(initialEmailData.subject);
      setBody(initialEmailData.body);
    }
  }, [initialEmailData]);

  const handleSend = () => {
    sendEmail(initialEmailData.to, subject, body);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Envoyer un e-mail">
      <div className="space-y-4">
        <div className="flex items-center p-2 bg-slate-100 rounded-md">
            <label className="text-sm font-medium text-slate-500 w-20">À :</label>
            <span className="text-sm text-slate-800">{initialEmailData.to}</span>
        </div>
        <div>
            <label htmlFor="subject" className="text-sm font-medium text-slate-500">Objet :</label>
            <input
                id="subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm"
            />
        </div>
        <div>
            <label htmlFor="body" className="text-sm font-medium text-slate-500">Message :</label>
            <textarea
                id="body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={12}
                className="mt-1 block w-full p-2 border border-slate-300 rounded-md shadow-sm"
            />
        </div>
        <div>
             <label className="text-sm font-medium text-slate-500">Pièce jointe :</label>
             <div className="mt-2 flex items-center p-2 bg-slate-100 rounded-md border border-slate-200">
                <DocumentTextIcon className="w-6 h-6 text-red-500 mr-3" />
                <span className="text-sm font-medium text-slate-700">{initialEmailData.attachmentName}</span>
                <span className="text-sm text-slate-500 ml-2">(PDF)</span>
             </div>
        </div>
      </div>
       <div className="flex justify-end pt-6 mt-4 border-t">
          <button type="button" onClick={onClose} className="bg-slate-200 text-slate-800 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-slate-300">
            Annuler
          </button>
          <button type="button" onClick={handleSend} className="bg-brand-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-brand-700 flex items-center">
            <PaperAirplaneIcon className="w-5 h-5 mr-2"/>
            Envoyer
          </button>
        </div>
    </Modal>
  );
};

export default SendEmailModal;
