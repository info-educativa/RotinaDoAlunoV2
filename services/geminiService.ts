
import { GoogleGenAI } from "@google/genai";
import { RoutineData } from "../types";

export const generateProfessionalSummary = async (data: RoutineData): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const needsReplacement = [];
  if (data.supplies.needsDiapers) needsReplacement.push("fraldas");
  if (data.supplies.needsOintment) needsReplacement.push("pomada");
  if (data.supplies.needsWipes) needsReplacement.push("lenço umedecido");
  
  const prompt = `
    Com base nos seguintes dados de rotina escolar de um aluno da educação infantil do Colégio Santa Rosa de Lima, 
    escreva um parágrafo curto, acolhedor e profissional para os pais.
    
    Aluno: ${data.studentName}
    Turma: ${data.className}
    Data: ${data.date}
    Participação nas Atividades: ${data.participation}
    Estado Emocional: ${data.emotionalState}
    Saúde: ${data.health}
    Sono: ${data.sleep.didSleep ? `Dormiu das ${data.sleep.startTime} às ${data.sleep.endTime}` : 'Não dormiu'}
    Refeições: ${data.meals.map(m => `${m.name}: ${m.status}`).join(', ')}
    Banheiro: Xixi (${data.hygiene.peeCount}x), Cocô (${data.hygiene.pooCount}x)
    Solicitação de Reposição: ${needsReplacement.length > 0 ? `Solicitar ${needsReplacement.join(', ')}` : 'Nenhum item necessário'}
    
    A observação deve ser em português, manter um tom positivo (mesmo ao relatar desafios, use um tom construtivo) e focar no desenvolvimento e bem-estar da criança. 
    Se houver itens de reposição, mencione-os de forma gentil ao final.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "O aluno teve um dia tranquilo e participou das atividades propostas.";
  } catch (error) {
    console.error("Error generating summary:", error);
    return "O aluno teve um dia produtivo e participou bem de todas as atividades do dia.";
  }
};
