import { useCallback, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { Rotas } from '../models/Rotas';
import { type Alimento, dataParaExibir } from '../models/Alimento';
import { listar } from '../services/storage';
import { Botao, s } from '../components/Controles';

export function Lista({ navigation }: NativeStackScreenProps<Rotas, 'Lista'>) {
  const [alimentos, setAlimentos] = useState<Alimento[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [tentativa, setTentativa] = useState(0);

  useFocusEffect(useCallback(() => {
    let ativa = true;
    setCarregando(true);
    setErro(false);
    listar().then(itens => { if (ativa) setAlimentos(itens); })
      .catch(() => { if (ativa) setErro(true); })
      .finally(() => { if (ativa) setCarregando(false); });
    return () => { ativa = false; };
  }, [tentativa]));

  return <View style={s.pagina}>
    <Text style={s.titulo}>Meus alimentos</Text>
    {carregando ? <Text style={s.texto}>Carregando alimentos…</Text> :
      erro ? <View>
        <Text style={s.erro}>Não foi possível ler os alimentos.</Text>
        <Botao texto="Tentar novamente" acao={() => setTentativa(tentativa + 1)} />
      </View> :
      <FlatList data={alimentos} keyExtractor={item => item.id}
        ListHeaderComponent={<>
          <Text style={s.texto}>{alimentos.length ? 'Em ordem de validade, do mais antigo ao mais recente.' : 'Você ainda não cadastrou alimentos.'}</Text>
          <Botao texto={alimentos.length ? 'Cadastrar alimento' : 'Cadastrar primeiro alimento'}
            acao={() => navigation.navigate('Formulario')} />
        </>}
        renderItem={({ item }) => <Pressable style={s.cartao} accessibilityRole="button"
          onPress={() => navigation.navigate('Detalhes', { id: item.id })}>
          <Text style={s.rotulo}>{item.nome}</Text>
          <Text style={s.texto}>Validade · {dataParaExibir(item.validade)}</Text>
          <Text>{item.local}</Text>
        </Pressable>} />}
  </View>;
}
