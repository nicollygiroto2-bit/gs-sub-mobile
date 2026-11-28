import { useCallback, useState } from 'react';
import { ScrollView, Text } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { type Alimento, dataParaExibir } from '../models/Alimento';
import type { Rotas } from '../models/Rotas';
import { buscar, excluir } from '../services/storage';
import { Botao, s } from '../components/Controles';

export function Detalhes({ navigation, route }: NativeStackScreenProps<Rotas, 'Detalhes'>) {
  const { id } = route.params;
  const [item, setItem] = useState<Alimento | null>(null);
  const [erro, setErro] = useState('');
  const [confirmar, setConfirmar] = useState(false);
  const [ocupado, setOcupado] = useState(false);

  useFocusEffect(useCallback(() => {
    let ativa = true;
    setItem(null);
    setErro('');
    setConfirmar(false);
    buscar(id).then(dados => { if (ativa) setItem(dados); })
      .catch(() => { if (ativa) setErro('Não foi possível abrir o alimento. Volte à lista e tente novamente.'); });
    return () => { ativa = false; };
  }, [id]));

  async function remover() {
    setOcupado(true);
    try {
      await excluir(id);
      navigation.popToTop();
    } catch {
      setErro('Não foi possível excluir. Tente novamente.');
      setOcupado(false);
    }
  }

  return <ScrollView style={s.pagina}>
    {erro ? <Text style={s.erro}>{erro}</Text> : null}
    {item ? <>
      <Text style={s.titulo}>{item.nome}</Text>
      <Text style={s.rotulo}>Data de validade</Text>
      <Text style={s.texto}>{dataParaExibir(item.validade)}</Text>
      <Text style={s.rotulo}>Onde está guardado</Text>
      <Text style={s.texto}>{item.local}</Text>
      {confirmar ? <>
        <Text style={s.rotulo}>Excluir este alimento da lista?</Text>
        <Botao texto="Sim, excluir" perigo desativado={ocupado} acao={remover} />
        <Botao texto="Cancelar" desativado={ocupado} acao={() => setConfirmar(false)} />
      </> : <>
        <Botao texto="Editar alimento" acao={() => navigation.navigate('Formulario', { id })} />
        <Botao texto="Excluir alimento" perigo acao={() => setConfirmar(true)} />
      </>}
    </> : !erro && <Text style={s.texto}>Carregando alimento…</Text>}
  </ScrollView>;
}
