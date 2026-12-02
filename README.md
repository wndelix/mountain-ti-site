# Mountain T.I. — Apresentação Web do Plano de Negócios

Apresentação web interativa (Web Presentation) desenvolvida para a exposição oral do **Plano de Negócios da Mountain T.I.** na disciplina de **Empreendedorismo** do **IFCE — Campus Maranguape** (Prof. Dijalma Freitas).

---

## Estrutura da Apresentação (10 Seções)

1. **01 — Capa**: Identidade da Mountain T.I., equipe, professor e instituição.
2. **02 — Identidade e Localização**: Endereço, natureza jurídica (LTDA.), Simples Nacional, público inicial e objetivo.
3. **03 — Modelo de Negócio**: Serviços técnicos e comercialização de peças e componentes em um único estabelecimento.
4. **04 — Mapeamento de Mercado**: Perfis de público-alvo, concorrentes diretos/indiretos e oportunidade identificada.
5. **05 — Diferenciais e Marketing**: Diferenciais competitivos conectados às redes sociais planejadas (Instagram, Facebook e TikTok).
6. **06 — Engenharia Operacional**: Estrutura física, equipamentos de bancada e capacidade operacional estimada (60 a 70 computadores/mês).
7. **07 — Equipe Societária**: Organograma e responsabilidades dos quatro sócios.
8. **08 — Dashboard de Viabilidade Financeira**: KPIs financeiros projetados e gráfico de composição do faturamento estimado.
9. **09 — Perspectivas e Crescimento**: Retorno estimado (44 meses) e etapas futuras de expansão gradual.
10. **10 — Encerramento Institucional**: Missão, Visão, Valores e mensagem final.

---

## Instalação e Execução Local

### Pré-requisitos
- **Node.js** (versão 18 ou superior) e **npm**.

### 1. Instalar dependências
```bash
npm install
```

### 2. Executar em modo de desenvolvimento
```bash
npm run dev
```
Acesse o endereço exibido no terminal (geralmente `http://localhost:5173`).

### 3. Gerar versão de produção e rodar localmente (100% offline)
```bash
npm run build
npm run preview
```
Todos os recursos essenciais (fontes locais `@fontsource/inter` e `@fontsource/space-grotesk`, ícones `lucide-react` e imagens em `public/images/`) são empacotados localmente na pasta `dist/`, garantindo funcionamento sem acesso à internet.

---

## Controles Durante a Apresentação

### Atalhos de Teclado
- **`→` (Seta Direita)**, **`Espaço`** ou **`PageDown`**: Avançar para a próxima seção.
- **`←` (Seta Esquerda)** ou **`PageUp`**: Voltar para a seção anterior.
- **`Home`**: Ir para a primeira seção (`01 / 10`).
- **`End`**: Ir para a última seção (`10 / 10`).
- **`F`**: Ativar ou desativar o modo de **Tela Cheia**.

### Ativar o Modo de Tela Cheia
- Pressione a tecla **`F`** no teclado, **ou**
- Clique no botão **`Tela Cheia`** no canto inferior direito da barra de controles, **ou**
- Pressione **`F11`** no navegador.

Para sair da tela cheia, pressione **`Esc`** ou **`F`** novamente.
