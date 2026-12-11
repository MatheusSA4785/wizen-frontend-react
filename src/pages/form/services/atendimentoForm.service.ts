/**
 * Encapsula a consulta da sessão e a criação multipart de atendimento usada pelo formulário de abertura.
 *
 * @remarks
 * Contratos principais: `AtendimentoApiError`, `criarAtendimento`, `obterPerfilSessao`. Efeitos observáveis: requisições HTTP, processamento de arquivos/FormData.
 */
import { apiRequest, ApiHttpError } from "../../../services/apiClient";
import type { AtendimentoCriado, FormularioAtendimento, PerfilSessao } from "../types/formPage.types";

export class AtendimentoApiError extends Error { readonly status:number; constructor(status:number,message:string){super(message);this.name="AtendimentoApiError";this.status=status;} }
function translate(error:unknown):never{if(error instanceof ApiHttpError)throw new AtendimentoApiError(error.status,error.message);throw error;}
export async function obterPerfilSessao():Promise<PerfilSessao>{try{return await apiRequest<PerfilSessao>("/auth/me")}catch(e){translate(e)}}
export async function criarAtendimento(formulario:FormularioAtendimento,arquivos:File[]):Promise<AtendimentoCriado>{
 const body=new FormData();body.append("atendimento",new Blob([JSON.stringify({nomeCompleto:formulario.nomeCompleto.trim(),cpf:formulario.cpf,tipoAparelho:formulario.tipoAparelho.trim(),numeroDeSerie:formulario.numeroDeSerie.trim()||null,tituloProblema:formulario.tituloProblema.trim(),descricaoProblema:formulario.descricaoProblema.trim()})],{type:"application/json"}));for(const arquivo of arquivos)body.append("arquivos",arquivo);
 try{return await apiRequest<AtendimentoCriado>("/atendimento",{method:"POST",body})}catch(e){translate(e)}
}
