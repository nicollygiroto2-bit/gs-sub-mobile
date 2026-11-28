import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type BotaoProps = { texto: string; acao: () => void; desativado?: boolean; perigo?: boolean };
export function Botao({ texto, acao, desativado, perigo }: BotaoProps) {
  return <Pressable accessibilityRole="button" disabled={desativado} onPress={acao}
    style={[s.botao, perigo && s.perigo, desativado && s.inativo]}>
    <Text style={s.rotuloBotao}>{texto}</Text>
  </Pressable>;
}

type CampoProps = { titulo: string; valor: string; alterar: (valor: string) => void; dica?: string };
export function Campo({ titulo, valor, alterar, dica }: CampoProps) {
  return <View style={s.grupo}>
    <Text style={s.rotulo}>{titulo}</Text>
    <TextInput accessibilityLabel={titulo} value={valor} onChangeText={alterar}
      placeholder={dica} placeholderTextColor="#606965" style={s.campo} />
  </View>;
}

export const s = StyleSheet.create({
  pagina: { flex: 1, backgroundColor: '#faf9f4', padding: 20 },
  titulo: { fontSize: 25, fontWeight: '700', color: '#173f32', marginBottom: 12 },
  texto: { fontSize: 17, color: '#30463d', marginBottom: 12 },
  erro: { color: '#912b21', fontSize: 16, marginVertical: 10 },
  cartao: { backgroundColor: '#ffffff', borderColor: '#c6d2ca', borderWidth: 1,
    borderRadius: 10, padding: 16, marginVertical: 6 },
  rotulo: { fontSize: 17, fontWeight: '600', color: '#243e32', marginBottom: 5 },
  grupo: { marginBottom: 15 },
  campo: { backgroundColor: 'white', borderColor: '#82998b', borderWidth: 1,
    padding: 12, borderRadius: 8, fontSize: 17, color: '#20382c' },
  botao: { backgroundColor: '#215b44', minHeight: 48, padding: 12, alignItems: 'center',
    justifyContent: 'center', marginVertical: 6, borderRadius: 8 },
  rotuloBotao: { color: 'white', fontSize: 16, fontWeight: '600' },
  perigo: { backgroundColor: '#913c31' },
  inativo: { opacity: 0.55 }
});
