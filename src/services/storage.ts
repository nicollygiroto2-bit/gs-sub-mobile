import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Alimento, DadosAlimento } from '../models/Alimento';

const CHAVE = '@antes-de-vencer:alimentos';

export async function listar(): Promise<Alimento[]> {
  const texto = await AsyncStorage.getItem(CHAVE);
  if (texto === null) return [];
  const alimentos: Alimento[] = JSON.parse(texto);
  return alimentos.sort((a, b) => a.validade.localeCompare(b.validade));
}

export async function buscar(id: string): Promise<Alimento> {
  const alimentos = await listar();
  const alimento = alimentos.find(item => item.id === id);
  if (!alimento) throw new Error('Alimento não encontrado.');
  return alimento;
}

export async function salvar(dados: DadosAlimento, id?: string) {
  const alimentos = await listar();
  if (id === undefined) {
    let novoId = String(Date.now());
    while (alimentos.some(item => item.id === novoId)) novoId += '1';
    alimentos.push({ ...dados, id: novoId });
  } else {
    const indice = alimentos.findIndex(item => item.id === id);
    if (indice < 0) throw new Error('Alimento não encontrado.');
    alimentos[indice] = { ...dados, id };
  }
  await AsyncStorage.setItem(CHAVE, JSON.stringify(alimentos));
}

export async function excluir(id: string) {
  const alimentos = await listar();
  await AsyncStorage.setItem(CHAVE, JSON.stringify(alimentos.filter(item => item.id !== id)));
}
