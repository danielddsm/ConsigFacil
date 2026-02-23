import { Copy, Paperclip, TriangleAlert } from 'lucide-react';
import { useState } from 'react';

export default function EmailSection() {
  const emailAddress = 'camardela@educacao.am.gov.br';
  const [copyText, setCopyText] = useState('Copiar E-mail');
  const [showTooltip, setShowTooltip] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAddress).then(() => {
      setCopyText('Copiado!');
      setShowTooltip(true);
      setTimeout(() => {
        setCopyText('Copiar E-mail');
        setShowTooltip(false);
      }, 2000);
    }).catch(err => {
      console.error('Erro ao copiar: ', err);
      alert("Não foi possível copiar automaticamente. Por favor, copie manualmente.");
    });
  };

  return (
    <div className="glass-card rounded-2xl p-8 mb-6 border-l-4 border-cyan-500 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
            <Paperclip className="text-cyan-400" /> Destino dos Documentos
          </h2>
          <p className="text-slate-400 text-sm mb-4">Envie todos os arquivos reunidos para o e-mail abaixo:</p>
          <div className="bg-slate-900/80 rounded-lg px-6 py-3 border border-slate-700 inline-flex items-center gap-3">
            <span id="email-text" className="text-lg font-mono text-cyan-300">{emailAddress}</span>
          </div>
        </div>
        <button onClick={copyEmail} className="group relative px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-cyan-500/20 active:scale-95 flex items-center gap-2">
          <Copy />
          <span id="copy-btn-text">{copyText}</span>
          {showTooltip && (
            <span id="copy-tooltip" className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs py-1 px-2 rounded opacity-100 transition-opacity duration-300 pointer-events-none">
              Copiado!
            </span>
          )}
        </button>
      </div>
      <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg flex items-start gap-3">
        <TriangleAlert className="text-yellow-500 mt-1" />
        <p className="text-sm text-yellow-200/80">
          <strong>Importante:</strong> O envio deve ser realizado exclusivamente pelo seu <strong>e-mail institucional</strong> para garantir a segurança dos dados.
        </p>
      </div>
    </div>
  );
}
