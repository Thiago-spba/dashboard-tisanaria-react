# 🌿 Painel de Controle Estratégico - Tisanaria Ervas & Saúde

> **Gestão Inteligente de Produtos Naturais baseada em Dados e IA.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=white)
![Status](https://img.shields.io/badge/Status-Concluído-success?style=for-the-badge)

## 📋 Sobre o Projeto

Este projeto consiste no desenvolvimento de um **Painel de Controle (Dashboard)** completo para a *Tisanaria Ervas & Saúde*.

Diferente de relatórios tradicionais (estáticos e textuais), este sistema foi projetado para ser uma **ferramenta visual de ação imediata**, centralizando indicadores estratégicos (KPIs) e operacionais em uma única tela interativa. O objetivo é transformar a gestão de uma loja de produtos naturais, saindo da intuição para a decisão baseada em dados.

---

## 🧠 Fundamentação Teórica & Estratégia

O desenvolvimento seguiu o conceito de **Inovação Radical (Estratégia do Oceano Azul)**. Ao conectar dados de vendas com os **objetivos de saúde** dos clientes (ex: insônia, ansiedade), o sistema transforma a Tisanaria de uma simples loja em uma **Consultoria de Saúde**, criando um diferencial competitivo único.

### Dashboard vs. Relatório Tradicional
O sistema foi construído focando nas seguintes premissas de BI (Business Intelligence):
* **Dinâmica:** Monitoramento contínuo vs. Foto do passado.
* **Foco:** Tomada de decisão rápida vs. Registro histórico.
* **Leitura:** Visualização instantânea ("bater o olho") vs. Leitura de tabelas extensas.

---

## 📸 Visualização do Projeto

### 1. Visão Estratégica (Gerência)
Focada em rentabilidade, sazonalidade e planejamento de compras.
![Visão Estratégica]

### 2. Atendimento ao Cliente (Operacional)
Focada em histórico do cliente, alertas de validade e recomendações com IA.
![Visão Operacional]

---

## 🚀 Funcionalidades e Componentes Visuais

O painel foi estruturado com base em justificativas técnicas de visualização de dados:

### 📊 KPIs e Métricas (Cartões)
* **Função:** Leitura instantânea da saúde do negócio.
* **Indicadores:** Vendas Totais, Margem de Lucro, Ticket Médio e Clientes Ativos (com indicadores visuais de tendência de alta/baixa).

### 📈 Análise de Tendências (Gráficos)
* **Sazonalidade (Linha):** Histórico de 12 meses para prever picos de demanda (ex: aumento de chás para imunidade no inverno).
* **Categorias (Barras Verticais):** Comparação de volume de vendas por benefício de saúde.
* **Ranking (Barras Horizontais):** Identificação clara dos produtos com maior margem de lucro (Curva ABC).

### ⚠️ Gestão de Risco (Alertas)
* **Semáforo de Estoque:** Cards com cores pré-atentivas (Vermelho/Amarelo) para produtos próximos ao vencimento ou com estoque baixo, prevenindo desperdícios.

### 🤖 Inteligência Artificial (Consultoria Herbal)
* Integração simulada com **Google Gemini API** para fornecer recomendações personalizadas de blends baseadas nos sintomas relatados pelo cliente.

---

## 🛠️ Tecnologias Utilizadas

* **Linguagem:** JavaScript (ES6+)
* **Framework:** React.js (com Vite para performance)
* **Estilização:** Tailwind CSS (Design System moderno e responsivo)
* **Gráficos:** Recharts (Biblioteca de visualização de dados composta)
* **Ícones:** Lucide React
* **Integração IA:** Google Generative AI (Gemini)

---

## 📉 Impacto Esperado

A implementação deste sistema visa atingir os seguintes resultados práticos:
1.  **Redução de Desperdício (-35%):** Através do monitoramento ativo de validades.
2.  **Aumento de Margem:** Foco estratégico na venda de produtos premium identificados pelo sistema.
3.  **Fidelização:** Atendimento personalizado baseado no histórico de saúde do cliente.

Desenvolvido para a disciplina de Gestão de Sistemas de Informação - Fase 3.

---

## 💻 Como Rodar o Projeto

```bash
# 1. Clone o repositório
git clone git@github.com:Thiago-spba/dashboard-tisanaria-react.git

# 2. Entre na pasta
cd painel-tisanaria

# 3. Instale as dependências
npm install

# 4. Execute o servidor de desenvolvimento
npm run dev