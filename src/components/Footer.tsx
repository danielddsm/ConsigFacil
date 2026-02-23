import { Code } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="text-center text-slate-500 text-sm animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
      <div className="flex items-center justify-center gap-2 mb-2">
        <Code className="text-cyan-600" />
        <span>Web Designer: Daniel Martins</span>
      </div>
      <p className="opacity-60">&copy; 2026 ConsigFacil - Todos os direitos reservados.</p>
    </footer>
  );
}
