
import React, { useState, useRef } from 'react';
import RoutineForm from './components/RoutineForm';
import { RoutineData, INITIAL_ROUTINE } from './types';
import { generateProfessionalSummary } from './services/geminiService';

// Componente de Relatório para Visualização Digital
const ReportContent = React.forwardRef<HTMLDivElement, { routine: RoutineData }>(({ routine }, ref) => {
  const hasSuppliesRequest = routine.supplies.needsDiapers || routine.supplies.needsOintment || routine.supplies.needsWipes;

  return (
    <div ref={ref} className="bg-white text-gray-800 border-0 pdf-content">
      <div className="border-b-4 border-[#800000] pb-6 mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-[#800000]">Relatório de Rotina</h1>
          <p className="text-gray-500 font-medium">Colégio Santa Rosa de Lima - Educação Infantil</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold">{routine.date.split('-').reverse().join('/')}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-red-50 p-4 rounded-lg">
          <p className="text-xs text-[#800000] uppercase font-bold mb-1">Aluno</p>
          <p className="text-xl font-bold text-gray-900">{routine.studentName || '---'}</p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg">
          <p className="text-xs text-[#800000] uppercase font-bold mb-1">Turma</p>
          <p className="text-xl font-bold text-gray-900">{routine.className || '---'}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-red-50 p-3 rounded-lg text-center">
          <p className="text-[10px] text-[#800000] uppercase font-bold mb-1">Participação</p>
          <p className="text-sm font-bold text-gray-800 capitalize">{routine.participation}</p>
        </div>
        <div className="bg-red-50 p-3 rounded-lg text-center">
          <p className="text-[10px] text-[#800000] uppercase font-bold mb-1">Estado Emocional</p>
          <p className="text-sm font-bold text-gray-800 capitalize">{routine.emotionalState}</p>
        </div>
        <div className={`p-3 rounded-lg text-center ${routine.health === 'saudável' ? 'bg-green-50' : 'bg-red-50'}`}>
          <p className={`text-[10px] uppercase font-bold mb-1 ${routine.health === 'saudável' ? 'text-green-600' : 'text-[#800000]'}`}>Saúde</p>
          <p className="text-sm font-bold text-gray-800 capitalize">{routine.health}</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border rounded-xl p-6">
            <h3 className="text-lg font-bold border-b mb-3 pb-2 text-[#800000]">Sono</h3>
            <p className="text-gray-700">
              {routine.sleep.didSleep 
                ? `Dormiu das ${routine.sleep.startTime || '??:??'} às ${routine.sleep.endTime || '??:??'}.`
                : 'Não dormiu no período.'}
            </p>
          </div>

          <div className="border rounded-xl p-6 bg-orange-50 border-orange-100">
            <h3 className="text-lg font-bold border-b border-orange-200 mb-3 pb-2 text-orange-800">Solicitação de Itens</h3>
            {!hasSuppliesRequest ? (
              <p className="text-sm text-green-700 font-medium">Estoque em dia. Obrigado!</p>
            ) : (
              <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                {routine.supplies.needsDiapers && <li className="font-bold text-orange-700 underline">Favor enviar Fraldas</li>}
                {routine.supplies.needsOintment && <li className="font-bold text-orange-700 underline">Favor enviar Pomada</li>}
                {routine.supplies.needsWipes && <li className="font-bold text-orange-700 underline">Favor enviar Lenço Umedecido</li>}
              </ul>
            )}
          </div>
        </div>

        <div className="border rounded-xl p-6">
          <h3 className="text-lg font-bold border-b mb-3 pb-2 text-[#800000]">Alimentação</h3>
          <div className="grid grid-cols-3 gap-4">
            {routine.meals.map(meal => (
              <div key={meal.id} className="text-center p-2 bg-gray-50 rounded-lg">
                <p className="font-bold text-xs text-gray-500 uppercase mb-1">{meal.name}</p>
                <p className={`capitalize font-bold text-sm ${
                  meal.status === 'tudo' ? 'text-[#800000]' :
                  meal.status === 'parcial' ? 'text-yellow-600' :
                  meal.status === 'não_se_aplica' ? 'text-gray-400' :
                  'text-[#800000]'
                }`}>
                  {meal.status.replace(/_/g, ' ')}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="border rounded-xl p-6">
          <h3 className="text-lg font-bold border-b mb-3 pb-2 text-[#800000]">Higiene</h3>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <span className="text-gray-500 font-medium block text-xs uppercase mb-1">Xixi</span>
              <p className="text-gray-800 font-bold">
                {routine.hygiene.hasPee 
                  ? `${routine.hygiene.peeCount} troca(s)` 
                  : 'Não realizou'}
              </p>
            </div>
            <div>
              <span className="text-gray-500 font-medium block text-xs uppercase mb-1">Cocô</span>
              <p className="text-gray-800 font-bold">
                {routine.hygiene.hasPoo 
                  ? `${routine.hygiene.pooCount} troca(s)` 
                  : 'Não realizou'}
              </p>
            </div>
          </div>
        </div>

        <div className="border rounded-xl p-6 bg-purple-50 border-purple-100">
          <h3 className="text-lg font-bold border-b border-purple-200 mb-3 pb-2 text-purple-800">Observações</h3>
          <p className="text-gray-700 leading-relaxed italic">
            "{routine.observations || 'O aluno teve um dia produtivo e participou bem das atividades propostas.'}"
          </p>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t flex justify-between items-center text-gray-400 text-xs italic">
        <p>Gerado via Sistema Escolar - Colégio Santa Rosa de Lima em {new Date().toLocaleDateString('pt-BR')}</p>
        <div className="w-48 border-t border-gray-300 text-center pt-1 text-gray-500">
          Assinatura do Educador
        </div>
      </div>
    </div>
  );
});

const App: React.FC = () => {
  const [routine, setRoutine] = useState<RoutineData>(INITIAL_ROUTINE);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const handleRoutineChange = (newData: RoutineData) => {
    setRoutine(newData);
  };

  const handleGenerateAI = async () => {
    if (!routine.studentName.trim()) {
      alert("Informe o nome do aluno primeiro.");
      return;
    }
    setIsGeneratingAI(true);
    try {
      const summary = await generateProfessionalSummary(routine);
      setRoutine(prev => ({ ...prev, observations: summary }));
    } catch (error) {
      console.error(error);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!routine.studentName.trim()) {
      alert("Informe o nome do aluno antes de baixar o relatório.");
      return;
    }

    if (!reportRef.current) return;

    setIsDownloading(true);
    const element = reportRef.current;
    
    const studentCleanName = routine.studentName.trim().replace(/\s+/g, '_');
    const [year, month, day] = routine.date.split('-');
    const formattedDate = `${day}-${month}-${year}`;
    const fileName = `${studentCleanName}_${formattedDate}.pdf`;

    const opt = {
      margin: 0,
      filename: fileName,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true, 
        letterRendering: true,
        width: 794,
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    try {
      // @ts-ignore - html2pdf is loaded via CDN
      await window.html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      alert("Ocorreu um erro ao gerar o PDF. Tente novamente.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-white shadow-md border-b px-6 py-4 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-[#800000] p-2 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900 hidden sm:block">Rotina Escolar - Colégio Santa Rosa de Lima</h1>
            <h1 className="text-xl font-bold text-gray-900 sm:hidden">Santa Rosa de Lima</h1>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => setShowPreview(!showPreview)}
              className={`px-4 md:px-6 py-2 rounded-full font-bold transition-all flex items-center gap-2 border shadow-sm ${
                showPreview 
                ? 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50' 
                : 'bg-white text-[#800000] border-red-100 hover:bg-red-50'
              }`}
            >
              {showPreview ? (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  <span className="hidden sm:inline">Voltar para Edição</span>
                  <span className="sm:hidden">Editar</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  <span className="hidden sm:inline">Visualizar Relatório</span>
                  <span className="sm:hidden">Visualizar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-8 px-4 flex-1">
        {showPreview ? (
          <div className="animate-fadeIn space-y-6">
            <div className="flex justify-between items-center bg-red-50 p-4 rounded-xl border border-red-100">
              <span className="text-[#800000] text-sm font-medium">Visualização (Arraste para o lado se necessário)</span>
              <button onClick={() => setShowPreview(false)} className="text-[#800000] text-xs font-bold underline">Editar Dados</button>
            </div>
            
            {/* Scroll Container para telas pequenas */}
            <div className="preview-scroll-container">
               <ReportContent ref={reportRef} routine={routine} />
            </div>

            <div className="flex justify-center pt-4">
              <button 
                onClick={handleDownloadPDF}
                disabled={isDownloading}
                className="bg-[#800000] hover:bg-[#600000] text-white px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-3 shadow-xl disabled:opacity-50"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" /></svg>
                {isDownloading ? 'Gerando PDF...' : 'Download do Relatório'}
              </button>
            </div>
          </div>
        ) : (
          <div className="animate-fadeIn">
            <div className="mb-8">
              <h2 className="text-3xl font-extrabold text-gray-900">Rotina do Aluno</h2>
              <p className="text-gray-500">Documente as atividades diárias de forma prática.</p>
            </div>
            <RoutineForm 
              data={routine} 
              onChange={handleRoutineChange} 
              onGenerateAI={handleGenerateAI}
              isGeneratingAI={isGeneratingAI}
            />
          </div>
        )}
      </main>

      <footer className="py-12 text-center text-gray-400 text-xs">
        <p>© 2024 Colégio Santa Rosa de Lima - Ferramenta Pedagógica Digital</p>
      </footer>
    </div>
  );
};

export default App;
