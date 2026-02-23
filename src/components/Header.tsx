import { MailOpen } from 'lucide-react';

export default function Header() {
  return (
    <header className="text-center mb-12 animate-fade-in-up">
      <div className="inline-block p-3 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-4">
        <MailOpen className="text-3xl text-cyan-400" />
      </div>
      <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 mb-4">
        Atualização do E-mail Institucional
      </h1>
      <p className="text-slate-400 text-lg max-w-2xl mx-auto">
        Siga o passo a passo abaixo para atualizar seus dados no Portal ConsigFacil.
      </p>
    </header>
  );
}
