interface ProgressBarProps {
  progress: number;
}

export default function ProgressBar({ progress }: ProgressBarProps) {
  const progressBarColor = progress === 100 ? 'from-green-400 to-green-600' : 'from-cyan-500 to-purple-500';
  const progressTextColor = progress === 100 ? 'text-green-400' : 'text-white';
  const progressText = progress === 100 ? 'Pronto para enviar!' : `${progress}% Completo`;

  return (
    <div className="glass-panel rounded-2xl p-6 mb-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">Progresso da Solicitação</span>
        <span id="progress-text" className={`text-sm font-bold ${progressTextColor}`}>{progressText}</span>
      </div>
      <div className="w-full bg-slate-700/50 rounded-full h-2.5">
        <div
          id="progress-bar"
          className={`h-2.5 rounded-full transition-all duration-500 ${progressBarColor}`}
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </div>
  );
}
