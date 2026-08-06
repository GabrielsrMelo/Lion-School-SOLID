// define as Rotas da API back-end

const BASE_URL = 'https://lion-school-phbo.onrender.com'

// ---------- Função genérica de requisição ----------
async function request(endpoint, options = {}) {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });
  
    if (!response.ok) {
      throw new Error(`Erro na API: ${response.status}`);
    }
  
    return response.json();
  }
  
  // ---------- Tela 1: Home (escolha de curso) ----------
  export function getCursos() {
    return request("/cursos");
  }
  
  // ---------- Tela 2: Turma (lista de alunos) ----------
  // Busca todos os alunos, sem filtro
  export function getAlunos() {
    return request("/alunos");
  }
  
  // Busca alunos de um curso específico (1 = DS, 2 = REDES)
  export function getAlunosByCurso(cursoId) {
    return request(`/alunos?curso_id=${cursoId}`);
  }
  
  // Busca alunos filtrando por status ("cursando" ou "finalizado")
  export function getAlunosByStatus(status) {
    return request(`/alunos?status=${status}`);
  }
  
  // Busca alunos de um curso E com um status (combina os dois filtros)
  export function getAlunosByCursoEStatus(cursoId, status) {
    const params = new URLSearchParams();
    if (cursoId) params.append("curso_id", cursoId);
    if (status && status !== "todos") params.append("status", status);
    return request(`/alunos?${params.toString()}`);
  }
  
  // ---------- Tela 3: StudentDetail (perfil + desempenho) ----------
  export function getAlunoById(alunoId) {
    return request(`/alunos/${alunoId}`);
  }