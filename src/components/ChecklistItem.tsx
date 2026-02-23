import { Check, FileText, CreditCard, Wallet, Download, Upload } from 'lucide-react';

interface ChecklistItemProps {
  itemNumber: number;
  title: string;
  description: string;
  icon: 'file-pdf' | 'id-card' | 'address-card'; // Using string to map to Lucide icons
  downloadLink?: string;
  onCheckedChange: (itemNumber: number, isChecked: boolean) => void;
  isChecked: boolean;
}

export default function ChecklistItem({
  itemNumber,
  title,
  description,
  icon,
  downloadLink,
  onCheckedChange,
  isChecked,
}: ChecklistItemProps) {
  const IconComponent = () => {
    switch (icon) {
      case 'file-pdf':
        return <FileText className="text-6xl text-red-500" />;
      case 'id-card':
        return <CreditCard className="text-6xl text-purple-500" />;
      case 'address-card':
        return <Wallet className="text-6xl text-orange-500" />;
      default:
        return null;
    }
  };

  const iconBgColor = () => {
    switch (icon) {
      case 'file-pdf':
        return 'bg-red-500/20 text-red-400';
      case 'id-card':
        return 'bg-purple-500/20 text-purple-400';
      case 'address-card':
        return 'bg-orange-500/20 text-orange-400';
      default:
        return '';
    }
  };

  const hoverBorderColor = () => {
    switch (icon) {
      case 'file-pdf':
        return 'hover:border-red-500 hover:bg-red-600';
      case 'id-card':
        return 'hover:border-purple-500 hover:bg-purple-600';
      case 'address-card':
        return 'hover:border-orange-500 hover:bg-orange-600';
      default:
        return '';
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 relative overflow-hidden group animate-fade-in-up" style={{ animationDelay: `${0.2 + itemNumber * 0.1}s` }}>
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <IconComponent />
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${iconBgColor()}`}>
          <span>{itemNumber}</span>
        </div>
        <label className="checkbox-wrapper cursor-pointer relative w-6 h-6">
          <input
            type="checkbox"
            className="peer appearance-none w-full h-full border-2 border-slate-500 rounded bg-transparent checked:bg-green-500 checked:border-green-500 transition-colors"
            checked={isChecked}
            onChange={(e) => onCheckedChange(itemNumber, e.target.checked)}
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 peer-checked:opacity-100 text-white transition-opacity">
            <Check className="text-xs" />
          </div>
        </label>
      </div>

      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400 text-sm mb-4">{description}</p>

      {downloadLink ? (
        <a href={downloadLink} target="_blank" rel="noopener noreferrer" className="block w-full">
          <button className={`w-full py-2 px-4 bg-slate-700 ${hoverBorderColor()} hover:text-white text-slate-300 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-medium border border-slate-600`}>
            <Download /> Baixar PDF
          </button>
        </a>
      ) : (
        <div className="w-full py-2 px-4 bg-slate-800/50 rounded-lg border border-slate-700 border-dashed flex items-center justify-center gap-2 text-xs text-slate-500">
          <Upload /> Anexar ao e-mail
        </div>
      )}
    </div>
  );
}
