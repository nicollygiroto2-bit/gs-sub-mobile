export interface Alimento {
  id: string;
  nome: string;
  validade: string; // AAAA-MM-DD, para ordenar pela data
  local: string;
}

export type DadosAlimento = Omit<Alimento, 'id'>;

export function dataParaExibir(data: string) {
  return data.split('-').reverse().join('/');
}

export function dataParaSalvar(texto: string): string | null {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(texto)) return null;
  const [dia, mes, ano] = texto.split('/').map(Number);
  const data = new Date(ano, mes - 1, dia);
  if (ano < 1000 || data.getMonth() !== mes - 1 || data.getDate() !== dia) return null;
  return texto.split('/').reverse().join('-');
}
