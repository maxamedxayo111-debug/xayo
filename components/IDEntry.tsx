
import React, { useState, useRef } from 'react';

interface PendingRequest {
  id: string;
  name: string;
  dept: string;
  date: string;
  photo?: string;
}

const IDEntry: React.FC = () => {
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [pendingRequests, setPendingRequests] = useState<PendingRequest[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    idNumber: '',
    dept: 'Degmada Ibraahim-Koodbuur',
    role: ''
  });
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const startCamera = async () => {
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: 640, height: 480 }, 
        audio: false 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access denied:", err);
      alert("Fadlan oggolow kamaradda si aad sawir u qaaddo.");
      setIsCameraOpen(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Mirror effect for natural capture
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedPhoto(dataUrl);
        stopCamera();
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    setIsCameraOpen(false);
  };

  const handleSave = () => {
    if (!formData.name) return alert("Fadlan gali magaca!");
    
    const newReq: PendingRequest = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      dept: formData.dept,
      date: new Date().toLocaleDateString(),
      photo: capturedPhoto || `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.name}`
    };
    
    setPendingRequests([newReq, ...pendingRequests]);
    setFormData({ name: '', idNumber: '', dept: formData.dept, role: '' });
    setCapturedPhoto(null);
    alert("Shaqaalaha " + newReq.name + " waxaa lagu daray Sugitaanka.");
  };

  const departments = [
    'Degmada Ibraahim-Koodbuur', 
    'Degmada Gacma-dheere', 
    'Degmada 26-June',
    'Degmada A-dhagax',
    'Degmada M-Haaruun',
    'Degmada M-Mooge',
    'Degmada G-Libaax',
    'Degmada 31-MAY',
    'Degmada M/Haybe'
  ];

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 md:mb-12 gap-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tighter">Diiwaangelinta <span className="text-primary">HR Office</span></h2>
          <p className="text-slate-500 mt-2 font-medium">Halkan ku dar shaqaalaha cusub ee degmooyinka.</p>
        </div>
        <div className="size-14 md:size-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-3xl md:text-4xl">person_add</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-slate-100 dark:border-slate-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase text-slate-400 ml-1 tracking-widest">Magaca Oo Dhamaystiran</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Maxamed Cali ..." 
                  className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 dark:text-white transition-all font-bold" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase text-slate-400 ml-1 tracking-widest">Degmada rasmiga ah</label>
                <select 
                  value={formData.dept}
                  onChange={(e) => setFormData({...formData, dept: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 dark:text-white transition-all font-bold"
                >
                  {departments.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase text-slate-400 ml-1 tracking-widest">Nambarka Tel</label>
                <input 
                  type="text" 
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  placeholder="063-XXXXXXX" 
                  className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-2xl px-5 py-4 focus:ring-2 focus:ring-primary/20 dark:text-white transition-all font-bold" 
                />
              </div>
              
              {/* Photo Preview Box */}
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase text-slate-400 ml-1 tracking-widest">Sawirka</label>
                <div className="size-24 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center overflow-hidden">
                   {capturedPhoto ? (
                     <img src={capturedPhoto} className="w-full h-full object-cover" />
                   ) : (
                     <span className="material-symbols-outlined text-slate-300 text-3xl">image</span>
                   )}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <button 
                onClick={handleSave}
                className="flex-[2] py-4 md:py-5 bg-primary text-white rounded-2xl font-black shadow-2xl shadow-primary/30 hover:bg-blue-600 hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                <span className="material-symbols-outlined">save</span>
                Kaydi & Geli Sugitaan
              </button>
              <button 
                onClick={startCamera}
                className="flex-1 py-4 md:py-5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-white rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-slate-200 transition-all"
              >
                <span className="material-symbols-outlined">photo_camera</span>
                Qaad Sawirka
              </button>
            </div>
          </div>
        </div>

        {/* Pending Requests Sidebar */}
        <div className="lg:col-span-4">
          <div className="bg-white dark:bg-slate-800 rounded-[2.5rem] p-6 md:p-8 border border-slate-100 dark:border-slate-700 shadow-xl min-h-[500px]">
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-6 flex items-center justify-between border-b border-slate-50 dark:border-slate-700 pb-4">
              <span>Sugitaanka (Cards)</span>
              <span className="size-7 bg-primary text-white text-xs rounded-full flex items-center justify-center shadow-lg">{pendingRequests.length}</span>
            </h3>
            
            <div className="space-y-4 max-h-[550px] overflow-y-auto pr-2 custom-scrollbar">
              {pendingRequests.length === 0 ? (
                <div className="text-center py-20">
                  <div className="size-20 bg-slate-50 dark:bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                    <span className="material-symbols-outlined text-4xl">pending_actions</span>
                  </div>
                  <p className="text-xs font-black uppercase text-slate-400 tracking-widest px-4">Ma jiraan shaqaale hadda sugaya in loo daabaco kaararka.</p>
                </div>
              ) : (
                pendingRequests.map((req) => (
                  <div key={req.id} className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center gap-4 animate-in slide-in-from-right-4 group">
                    <div className="size-12 rounded-xl bg-slate-200 dark:bg-slate-700 overflow-hidden shrink-0 shadow-sm border border-white dark:border-slate-600">
                      <img src={req.photo} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <p className="text-sm font-black text-slate-900 dark:text-white leading-tight truncate">{req.name}</p>
                      <p className="text-[10px] text-primary font-black uppercase mt-1">{req.dept.split('Degmada ')[1]}</p>
                    </div>
                    <button 
                      onClick={() => setPendingRequests(pendingRequests.filter(p => p.id !== req.id))}
                      className="size-8 rounded-lg bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center text-slate-300 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <span className="material-symbols-outlined text-lg">delete</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Hidden canvas for capture */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Camera Modal */}
      {isCameraOpen && (
        <div className="fixed inset-0 z-[70] bg-slate-900/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden max-w-2xl w-full p-6 md:p-10 shadow-2xl animate-in zoom-in">
             <div className="aspect-video bg-black rounded-[2rem] mb-8 overflow-hidden border-4 border-slate-100 dark:border-slate-800 relative shadow-2xl">
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  className="w-full h-full object-cover mirror"
                />
                <div className="absolute inset-0 border-[20px] border-white/5 pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-48 border-2 border-primary/50 rounded-full border-dashed animate-pulse"></div>
             </div>
             
             <div className="flex flex-col md:flex-row gap-4">
               <button onClick={stopCamera} className="flex-1 py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-2xl font-black">Jooji</button>
               <button 
                 onClick={capturePhoto}
                 className="flex-[2] py-4 bg-primary text-white rounded-2xl font-black shadow-xl shadow-primary/30 flex items-center justify-center gap-3 active:scale-95 transition-all"
               >
                 <span className="material-symbols-outlined">photo_camera</span>
                 Qaad Sawirka Hadda
               </button>
             </div>
             
             <p className="mt-6 text-center text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">Fadlan Hubi In Wejiga Qofku uu Dhexda Ku Jiro</p>
          </div>
        </div>
      )}
      
      <style>{`
        .mirror { transform: scaleX(-1); }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; }
      `}</style>
    </div>
  );
};

export default IDEntry;
