import { useEffect, useState } from 'react';
import { ScrollView, Text } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { Rotas } from '../models/Rotas';
import { dataParaExibir, dataParaSalvar } from '../models/Alimento';
import { buscar, salvar } from '../services/storage';
import { Botao, Campo, s } from '../components/Controles';

export function Formulario({ route, navigation }: NativeStackScreenProps<Rotas, 'Formulario'>) {
  const id = route.params?.id;
  const [nome, setNome] = useState('');
  const [validade, setValidade] = useState('');
  const [local, setLocal] = useState('');
  const [pronto, setPronto] = useState(!id);
  const [erro, setErro] = useState('');
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    if (!id) return;
    let ativa = true;
    buscar(id).then(item => {
      if (!ativa) return;
      setNome(item.nome);
      setValidade(dataParaExibir(item.validade));
      setLocal(item.local);
      setPronto(true);
    }).catch(() => { if (ativa) setErro('Não foi possível carregar. Volte à lista e tente novamente.'); });
    return () => { ativa = false; };
  }, [id]);

  async function gravar() {
    const data = dataParaSalvar(validade.trim());
    if (!nome.trim()) return setErro('Preencha o nome do alimento.');
    if (!data) return setErro('Informe uma data válida no formato DD/MM/AAAA.');
    if (!local.trim()) return setErro('Informe onde o alimento está guardado.');
    setErro('');
    setOcupado(true);
    try {
      await salvar({ nome: nome.trim(), validade: data, local: local.trim() }, id);
      navigation.goBack();
    } catch {
      setErro('Não foi possível salvar. Tente novamente.');
      setOcupado(false);
    }
  }

  return <ScrollView style={s.pagina} keyboardShouldPersistTaps="handled">
    <Text style={s.titulo}>{id ? 'Editar alimento' : 'Cadastrar alimento'}</Text>
    {pronto ? <>
      <Campo titulo="Nome do alimento" valor={nome} alterar={setNome} dica="Ex.: iogurte" />
      <Campo titulo="Validade (DD/MM/AAAA)" valor={validade} alterar={setValidade} dica="Ex.: 05/12/2026" />
      <Campo titulo="Onde está guardado?" valor={local} alterar={setLocal} dica="Ex.: geladeira" />
    </> : !erro && <Text style={s.texto}>Carregando formulário…</Text>}
    {erro ? <Text accessibilityLiveRegion="polite" style={s.erro}>{erro}</Text> : null}
    {pronto && <Botao texto={ocupado ? 'Salvando…' : 'Salvar alimento'} desativado={ocupado} acao={gravar} />}
  </ScrollView>;
}
