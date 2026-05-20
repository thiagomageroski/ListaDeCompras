# Lista de Compras

## Nome do Aluno
[Coloque seu nome aqui]

## Nome da Atividade
Aplicativo Mobile - Lista de Compras

## Descrição
Aplicativo mobile desenvolvido em React Native que permite gerenciar uma lista de compras. O usuário pode adicionar itens com categoria, marcar como comprados, excluir itens individualmente ou limpar toda a lista. Os dados são salvos localmente no dispositivo usando AsyncStorage, então a lista continua disponível mesmo após fechar o aplicativo.

## Funcionalidades
- Adicionar novos itens à lista
- Adicionar categoria opcional para cada item (ex: fruta, limpeza, bebida)
- Marcar itens como comprados (toque no item)
- Excluir itens individualmente
- Botão para limpar toda a lista
- Contador de itens pendentes e comprados
- Itens comprados aparecem com texto riscado
- Armazenamento local com AsyncStorage

## Tecnologias Utilizadas
- React Native
- Expo
- AsyncStorage
- JavaScript

## Como Executar

### Pré-requisitos
- Node.js instalado
- Expo CLI (`npm install -g expo-cli`)
- App Expo Go no celular (Android ou iOS) OU emulador

### Passos
1. Clone o repositório:
   ```
   git clone [URL_DO_SEU_REPOSITORIO]
   ```

2. Entre na pasta do projeto:
   ```
   cd ListaDeCompras
   ```

3. Instale as dependências:
   ```
   npm install
   ```

4. Inicie o projeto:
   ```
   npx expo start
   ```

5. Escaneie o QR Code com o app Expo Go (Android) ou Câmera (iOS).

## Estrutura do Projeto
```
ListaDeCompras/
├── App.js              # Código principal do app
├── app.json            # Configuração do Expo
├── package.json        # Dependências do projeto
├── babel.config.js     # Configuração do Babel
└── README.md           # Este arquivo
```
