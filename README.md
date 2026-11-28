# Antes de Vencer

Nome completo: Nicolly Giroto
RM: 568204

O Antes de Vencer ajuda quem guarda alimentos em vários lugares da casa e perde de vista o que vence primeiro. A pessoa registra o nome do produto, a validade e o local onde ele está guardado. Ao abrir o aplicativo, encontra os itens em ordem crescente de validade e pode decidir qual usar primeiro.

# Funcionalidades

- Consultar os alimentos cadastrados, inclusive os já vencidos.
- Cadastrar um alimento informando uma data real no formato DD/MM/AAAA.
- Abrir os detalhes de um item, editar o cadastro ou confirmar sua exclusão.
- Conservar os registros no dispositivo entre sessões. Depois que o app carrega, cadastro, consulta, edição e exclusão funcionam sem internet.
- Buscar alimentos pelo nome.

# Tecnologias e estrutura

Projeto criado com o template Expo blank-typescript. Usa React Native, TypeScript, React Navigation (Native Stack) e AsyncStorage.


App.tsx  Configurar as três rotas do aplicativo. 
src/models/  Definir o alimento, as datas e os parâmetros das rotas. 
src/components/  Compartilhar botões, campos e estilos. 
src/screens/  Exibir a lista, os detalhes e o formulário de cadastro ou edição. 
src/services/storage.ts  Ler e gravar os registros no AsyncStorage. 

A lista e a tela de detalhes recarregam os dados ao receber foco. O formulário recebe o ID quando há um registro a editar. As datas aparecem como DD/MM/AAAA e são armazenadas como AAAA-MM-DD para que a ordenação funcione inclusive entre meses e anos.


## Como instalar e executar

Na pasta do projeto, execute:

```bash
npm install
npx expo start
```

