# PeakFPS - Software de Otimização de PC para Gamers

🎮 **Aumente seu FPS e reduza o input lag com apenas 1 clique!**

PeakFPS é uma solução premium de otimização de PC desenvolvida para gamers que buscam a glória. Nosso software analisa e otimiza seu sistema para oferecer o máximo de desempenho em jogos competitivos.

## ✨ Funcionalidades

- **📊 Análise de Sistema Completa** - Scanneia sua placa-mãe, CPU e gargalos de rede
- **🎯 Zero Input Lag** - Sincronização forçada de pacotes USB e contorno da fila do kernel do Windows
- **🚀 Estabilidade Frame a Frame** - Garante que os frames não caiam durante trocas de tiro pesadas
- **🌐 Network Tuning** - Otimização de registros TCP/IP para rotas diretas aos servidores
- **💻 OS Debloat Premium** - Desativação de serviços ocultos do Windows e telemetria
- **🔄 Otimização em 1 Clique** - Aplique todas as otimizações com um único clique

## 📈 Resultados Médios

- **+72% de aumento médio de FPS** relatado por nossos usuários
- **Redução de 14.8ms no input lag**
- **142+ processos desnecessários fechados**
- **Compatível com 26+ jogos** (VALORANT, CS2, Fortnite, League of Legends, etc.)

## 🛒 Plano

### PeakFPS PRO - R$ 97,00 (Pagamento Único)
- ✅ Licença Vitalícia
- ✅ Uso em 1 Máquina
- ✅ Atualizações Futuras Inclusas
- ✅ Suporte Dedicado no Discord
- ✅ 100% Seguro & Anti-Cheat Compliant

## 🚀 Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3 (Tailwind CSS), JavaScript (ES6+)
- **Backend**: Node.js, Express
- **Banco de Dados**: Mock (para demonstração)
- **Estilo**: Design moderno com Glassmorphism, Neon Effects, Animations

## 📁 Estrutura do Projeto

```
PeakFPS/
├── src/
│   ├── server/
│   │   └── index.js          # Servidor Express
│   └── public/
│       ├── index.html        # Landing Page
│       ├── css/              # Arquivos CSS (opcional)
│       ├── js/
│       │   ├── api.js        # Client API
│       │   └── app.js        # Aplicação Principal
│       └── images/           # Imagens
├── package.json
├── .env
├── .gitignore
└── README.md
```

## 🛠️ Instalação

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passos

1. **Clonar o repositório**
   ```bash
   git clone https://github.com/seu-usuario/PeakFPS.git
   cd PeakFPS
   ```

2. **Instalar dependências**
   ```bash
   npm install
   ```

3. **Configurar ambiente**
   ```bash
   # Copiar arquivo de exemplo
   cp .env.example .env
   
   # Editar o arquivo .env conforme necessário
   nano .env
   ```

4. **Iniciar o servidor**
   ```bash
   # Modo desenvolvimento
   npm run dev
   
   # Modo produção
   npm start
   ```

5. **Acessar a aplicação**
   - Abra o navegador em: http://localhost:3000

## 🎨 Personalização

### Variáveis de Ambiente

| Variável | Descrição | Valor Padrão |
|----------|-----------|--------------|
| PORT | Porta do servidor | 3000 |
| NODE_ENV | Ambiente de execução | development |
| APP_NAME | Nome da aplicação | PeakFPS |
| APP_VERSION | Versão da aplicação | 2.5.0 |

### Configuração do Servidor

Edite `src/server/index.js` para:
- Adicionar novos endpoints de API
- Configurar autenticação
- Adicionar middleware personalizado

## 🔌 API Endpoints

### GET /api/status
Verifica se a API está online

### GET /api/analysis
Retorna análise do sistema (mock)

### POST /api/optimize
Inicia otimização do sistema

### GET /api/optimize/:id
Verifica status da otimização

### POST /api/purchase
Simula compra e geração de licença

### POST /api/license/validate
Valida uma licença

### GET /api/download/optimizer
Retorna URL para download do otimizador

### GET /api/games
Lista todos os jogos suportados

### POST /api/feedback
Envia feedback do usuário

### POST /api/errors
Reporta erros

## 📱 Demo Interativa

A landing page inclui funcionalidades demo:
- **Botão "Injetar Otimização"** - Simula scan do sistema
- **Botão "Comprar e Baixar"** - Simula processo de compra
- **Modais interativos** - Mostram progresso e resultados
- **Efeitos visuais** - Animações, ripple effects, glassmorphism

## 🎯 Roadmap

- [x] Landing Page Completa
- [x] Servidor Backend Funcional
- [x] API Mock para Demonstração
- [x] Integração Frontend-Backend
- [ ] Sistema de Autenticação Real
- [ ] Pagamentos com Stripe
- [ ] Aplicativo Desktop (Electron)
- [ ] Dashboard do Usuário
- [ ] Sistema de Telemetria Real

## 🤝 Contribuição

1. Faça fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/amazing-feature`)
3. Commit suas changes (`git commit -m 'Add amazing feature'`)
4. Push para a branch (`git push origin feature/amazing-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📧 Contato

- **Website**: https://peakfps.com
- **Discord**: https://discord.gg/peakfps
- **Email**: suporte@peakfps.com

---

Feito com ❤️ por PeakFPS Software © 2024
