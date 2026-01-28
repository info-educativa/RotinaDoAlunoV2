
import React from 'react';
import { RoutineData, MealStatus, ParticipationLevel, EmotionalState, HealthStatus } from '../types';

interface RoutineFormProps {
  data: RoutineData;
  onChange: (data: RoutineData) => void;
  onGenerateAI: () => Promise<void>;
  isGeneratingAI: boolean;
}

const RoutineForm: React.FC<RoutineFormProps> = ({ data, onChange, onGenerateAI, isGeneratingAI }) => {
  const updateField = (path: string, value: any) => {
    const newData = JSON.parse(JSON.stringify(data));
    const keys = path.split('.');
    let current: any = newData;
    
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    onChange(newData);
  };

  const handleMealStatusChange = (id: string, status: MealStatus) => {
    const newMeals = data.meals.map(meal => 
      meal.id === id ? { ...meal, status } : meal
    );
    updateField('meals', newMeals);
  };

  const mealOptions: MealStatus[] = ['não_comeu', 'parcial', 'tudo', 'não_se_aplica'];
  const participationOptions: ParticipationLevel[] = ['excelente', 'ativo', 'observador', 'recusou'];
  const emotionalOptions: EmotionalState[] = ['alegre', 'tranquilo', 'agitado', 'choroso', 'cansado'];
  const healthOptions: HealthStatus[] = ['saudável', 'medicado', 'indisposto', 'febre'];

  const SupplyToggle = ({ label, field, value }: { label: string, field: string, value: boolean }) => (
    <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <div className="flex bg-gray-50 rounded-lg p-1 border border-gray-100">
        <button 
          onClick={() => updateField(`supplies.${field}`, true)}
          className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${value ? 'bg-orange-500 text-white shadow-sm' : 'text-gray-400'}`}
        >SIM</button>
        <button 
          onClick={() => updateField(`supplies.${field}`, false)}
          className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${!value ? 'bg-gray-300 text-white shadow-sm' : 'text-gray-400'}`}
        >NÃO</button>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-blue-50">
      {/* Header Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">Nome do Aluno</label>
          <input 
            type="text" 
            value={data.studentName}
            onChange={(e) => updateField('studentName', e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#800000] outline-none transition-all"
            placeholder="Ex: João Silva"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">Turma</label>
          <input 
            type="text" 
            value={data.className}
            onChange={(e) => updateField('className', e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#800000] outline-none transition-all"
            placeholder="Ex: Maternal II-A"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">Data</label>
          <input 
            type="date" 
            value={data.date}
            onChange={(e) => updateField('date', e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#800000] outline-none transition-all"
          />
        </div>
      </div>

      <hr className="border-gray-100" />

      {/* Participação e Estado Emocional */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-red-50 rounded-lg">
              <svg className="w-5 h-5 text-[#800000]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Participação</h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {participationOptions.map(opt => (
              <button
                key={opt}
                onClick={() => updateField('participation', opt)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                  data.participation === opt ? 'bg-[#800000] text-white shadow-md' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-red-50 rounded-lg">
              <svg className="w-5 h-5 text-[#800000]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Estado Emocional</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {emotionalOptions.map(opt => (
              <button
                key={opt}
                onClick={() => updateField('emotionalState', opt)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                  data.emotionalState === opt ? 'bg-[#800000] text-white shadow-md' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Saúde Section */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-red-100 rounded-lg">
              <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Saúde</h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {healthOptions.map(opt => (
              <button
                key={opt}
                onClick={() => updateField('health', opt)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all capitalize border ${
                  data.health === opt 
                  ? opt === 'saudável' ? 'bg-green-600 text-white border-green-700' : 'bg-[#800000] text-white border-[#600000]'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </section>

        {/* Solicitação de Itens Section */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-orange-100 rounded-lg">
              <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Solicitação de Itens</h3>
          </div>
          <div className="space-y-2">
            <SupplyToggle label="Levar Fralda" field="needsDiapers" value={data.supplies.needsDiapers} />
            <SupplyToggle label="Levar Pomada" field="needsOintment" value={data.supplies.needsOintment} />
            <SupplyToggle label="Levar Lenço Umedecido" field="needsWipes" value={data.supplies.needsWipes} />
          </div>
        </section>
      </div>

      <hr className="border-gray-100" />

      {/* Sleep Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-100 rounded-lg">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
          </div>
          <h3 className="text-lg font-bold text-gray-800">Sono</h3>
        </div>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 p-4 bg-gray-50 rounded-xl">
          <label className="flex items-center gap-3 cursor-pointer">
            <input 
              type="checkbox" 
              checked={data.sleep.didSleep}
              onChange={(e) => updateField('sleep.didSleep', e.target.checked)}
              className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
            />
            <span className="text-gray-700 font-medium">O aluno dormiu?</span>
          </label>
          
          {data.sleep.didSleep && (
            <div className="flex items-center gap-4 animate-fadeIn">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 uppercase font-bold">Início</span>
                <input 
                  type="time" 
                  value={data.sleep.startTime}
                  onChange={(e) => updateField('sleep.startTime', e.target.value)}
                  className="px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 uppercase font-bold">Fim</span>
                <input 
                  type="time" 
                  value={data.sleep.endTime}
                  onChange={(e) => updateField('sleep.endTime', e.target.value)}
                  className="px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Meals Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-red-50 rounded-lg">
            <svg className="w-5 h-5 text-[#800000]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.703 2.703 0 00-3 0 2.704 2.704 0 01-3 0 2.703 2.703 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18z" /></svg>
          </div>
          <h3 className="text-lg font-bold text-gray-800">Alimentação</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.meals.map((meal) => (
            <div key={meal.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-3">
              <span className="block font-semibold text-gray-700">{meal.name}</span>
              <div className="flex flex-col gap-2">
                {mealOptions.map((status) => (
                  <button
                    key={status}
                    onClick={() => handleMealStatusChange(meal.id, status)}
                    className={`text-sm px-3 py-2 rounded-md transition-all text-left flex items-center justify-between ${
                      meal.status === status 
                      ? status === 'não_se_aplica' ? 'bg-gray-400 text-white shadow-md' : 'bg-[#800000] text-white shadow-md' 
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <span className="capitalize">{status.replace(/_/g, ' ')}</span>
                    {meal.status === status && <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hygiene Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-yellow-100 rounded-lg">
            <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <h3 className="text-lg font-bold text-gray-800">Higiene</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Xixi Card */}
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-700 uppercase tracking-wider text-xs">Fez Xixi?</span>
              <div className="flex bg-white rounded-lg p-1 border border-gray-200">
                <button 
                  onClick={() => {
                    updateField('hygiene.hasPee', true);
                    if(data.hygiene.peeCount === 0) updateField('hygiene.peeCount', 1);
                  }}
                  className={`px-4 py-1 text-xs font-bold rounded-md transition-all ${data.hygiene.hasPee ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-400'}`}
                >SIM</button>
                <button 
                  onClick={() => {
                    updateField('hygiene.hasPee', false);
                    updateField('hygiene.peeCount', 0);
                  }}
                  className={`px-4 py-1 text-xs font-bold rounded-md transition-all ${!data.hygiene.hasPee ? 'bg-red-500 text-white shadow-sm' : 'text-gray-400'}`}
                >NÃO</button>
              </div>
            </div>
            
            {data.hygiene.hasPee && (
              <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-blue-50 animate-fadeIn">
                <span className="text-sm font-medium text-gray-600">Quantas vezes?</span>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => updateField('hygiene.peeCount', Math.max(1, data.hygiene.peeCount - 1))}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors text-xl font-bold text-gray-600"
                  >-</button>
                  <span className="w-6 text-center font-black text-xl text-blue-700">{data.hygiene.peeCount}</span>
                  <button 
                    onClick={() => updateField('hygiene.peeCount', data.hygiene.peeCount + 1)}
                    className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center hover:bg-blue-200 transition-colors text-xl font-bold"
                  >+</button>
                </div>
              </div>
            )}
          </div>

          {/* Cocô Card */}
          <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-700 uppercase tracking-wider text-xs">Fez Cocô?</span>
              <div className="flex bg-white rounded-lg p-1 border border-gray-200">
                <button 
                  onClick={() => {
                    updateField('hygiene.hasPoo', true);
                    if(data.hygiene.pooCount === 0) updateField('hygiene.pooCount', 1);
                  }}
                  className={`px-4 py-1 text-xs font-bold rounded-md transition-all ${data.hygiene.hasPoo ? 'bg-yellow-600 text-white shadow-sm' : 'text-gray-400'}`}
                >SIM</button>
                <button 
                  onClick={() => {
                    updateField('hygiene.hasPoo', false);
                    updateField('hygiene.pooCount', 0);
                  }}
                  className={`px-4 py-1 text-xs font-bold rounded-md transition-all ${!data.hygiene.hasPoo ? 'bg-red-500 text-white shadow-sm' : 'text-gray-400'}`}
                >NÃO</button>
              </div>
            </div>
            
            {data.hygiene.hasPoo && (
              <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-yellow-50 animate-fadeIn">
                <span className="text-sm font-medium text-gray-600">Quantas vezes?</span>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => updateField('hygiene.pooCount', Math.max(1, data.hygiene.pooCount - 1))}
                    className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors text-xl font-bold text-gray-600"
                  >-</button>
                  <span className="w-6 text-center font-black text-xl text-yellow-700">{data.hygiene.pooCount}</span>
                  <button 
                    onClick={() => updateField('hygiene.pooCount', data.hygiene.pooCount + 1)}
                    className="w-10 h-10 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center hover:bg-yellow-200 transition-colors text-xl font-bold"
                  >+</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Observations Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Observações Pedagógicas</h3>
          </div>
          <button 
            type="button"
            onClick={onGenerateAI}
            disabled={isGeneratingAI}
            className="text-xs flex items-center gap-1 bg-purple-50 text-purple-700 px-3 py-1.5 rounded-full hover:bg-purple-100 transition-all disabled:opacity-50 border border-purple-200"
          >
            {isGeneratingAI ? 'Gerando...' : '✨ Sugestão da IA'}
          </button>
        </div>
        <textarea 
          value={data.observations}
          onChange={(e) => updateField('observations', e.target.value)}
          rows={4}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none transition-all resize-none"
          placeholder="Descreva o desenvolvimento e eventos do dia..."
        />
      </section>
    </div>
  );
};

export default RoutineForm;
