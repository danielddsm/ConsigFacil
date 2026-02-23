import { useState, useEffect } from 'react';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';
import EmailSection from './components/EmailSection';
import ChecklistItem from './components/ChecklistItem';
import Footer from './components/Footer';

export default function App() {
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({
    1: false,
    2: false,
    3: false,
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const totalItems = Object.keys(checkedItems).length;
    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    const newProgress = Math.round((checkedCount / totalItems) * 100);
    setProgress(newProgress);
  }, [checkedItems]);

  const handleCheckedChange = (itemNumber: number, isChecked: boolean) => {
    setCheckedItems((prev) => ({
      ...prev,
      [itemNumber]: isChecked,
    }));
  };

  return (
    <div className="bg-slate-900 text-slate-100 min-h-screen relative overflow-x-hidden font-sans selection:bg-cyan-500 selection:text-white">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 container mx-auto px-4 py-12 max-w-4xl">
        <Header />
        <ProgressBar progress={progress} />
        <EmailSection />

        {/* Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <ChecklistItem
            itemNumber={1}
            title="Requerimento"
            description="Baixe o modelo oficial, preencha e assine."
            icon="file-pdf"
            downloadLink="https://drive.usercontent.google.com/u/0/uc?id=1SnzJsfs2O4rySurFdgP-euHSTED4czKA&export=download"
            onCheckedChange={handleCheckedChange}
            isChecked={checkedItems[1]}
          />
          <ChecklistItem
            itemNumber={2}
            title="RG Digitalizado"
            description="Digitalize frente e verso em um único arquivo PDF."
            icon="id-card"
            onCheckedChange={handleCheckedChange}
            isChecked={checkedItems[2]}
          />
          <ChecklistItem
            itemNumber={3}
            title="CPF Digitalizado"
            description="Digitalize frente e verso em um único arquivo PDF."
            icon="address-card"
            onCheckedChange={handleCheckedChange}
            isChecked={checkedItems[3]}
          />
        </div>

        <Footer />
      </div>
    </div>
  );
}
