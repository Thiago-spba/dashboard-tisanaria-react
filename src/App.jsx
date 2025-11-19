import React, { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Users,
  ShoppingCart,
  DollarSign,
  Search,
  Bell,
  Filter,
  Download,
  Calendar,
  Target,
  Leaf,
  Heart,
  Zap,
  Moon,
  Shield,
  BarChart3,
  Activity, // Ícone adicionado corretamente
} from "lucide-react";

const DashboardTisanaria = () => {
  const [viewMode, setViewMode] = useState("estrategico");
  const [selectedPeriod, setSelectedPeriod] = useState("mes");
  const [selectedCategory, setSelectedCategory] = useState("todas");
  const [clientSearch, setClientSearch] = useState("");
  const [geminiQuery, setGeminiQuery] = useState("");
  const [geminiOutput, setGeminiOutput] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // --- DADOS DO DASHBOARD ---
  const kpiData = {
    vendas: { valor: 24200, variacao: 12, status: "up" },
    margem: { valor: 45, variacao: 3, status: "up" },
    ticket: { valor: 68, variacao: -2, status: "down" },
    clientes: { valor: 356, variacao: 8, status: "up" },
  };

  const vendasPorBeneficio = [
    { categoria: "Digestão", valor: 8500, percentual: 35 },
    { categoria: "Energia", valor: 6200, percentual: 26 },
    { categoria: "Sono", valor: 5100, percentual: 21 },
    { categoria: "Imunidade", valor: 4400, percentual: 18 },
  ];

  const CORES_BENEFICIO = ["#10b981", "#f59e0b", "#6366f1", "#ec4899"];

  const tendenciaSazonal = [
    { mes: "Jan", vendas: 18500, meta: 20000 },
    { mes: "Fev", vendas: 19200, meta: 20000 },
    { mes: "Mar", vendas: 22100, meta: 21000 },
    { mes: "Abr", vendas: 20800, meta: 21000 },
    { mes: "Mai", vendas: 19500, meta: 20000 },
    { mes: "Jun", vendas: 23400, meta: 23000 },
    { mes: "Jul", vendas: 26800, meta: 25000 },
    { mes: "Ago", vendas: 25200, meta: 25000 },
    { mes: "Set", vendas: 21900, meta: 22000 },
    { mes: "Out", vendas: 23600, meta: 23000 },
    { mes: "Nov", vendas: 24200, meta: 24000 },
    { mes: "Dez", vendas: 27500, meta: 26000 },
  ];

  const alertasEstoque = [
    {
      produto: "Erva-doce",
      quantidade: "200g",
      status: "critico",
      dias: 3,
      acao: "PROMOVER URGENTE",
    },
    {
      produto: "Hibisco",
      quantidade: "150g",
      status: "atencao",
      dias: 0,
      acao: "Acionar fornecedor",
    },
    {
      produto: "Matcha Premium",
      quantidade: "80g",
      status: "atencao",
      dias: 10,
      acao: "Criar combo",
    },
  ];

  const margemPorProduto = [
    { nome: "Matcha", margem: 57 },
    { nome: "Chá Branco", margem: 52 },
    { nome: "Blend Detox", margem: 48 },
    { nome: "Camomila", margem: 42 },
    { nome: "Hortelã", margem: 33 },
  ];

  const clienteExemplo = {
    nome: "João Santos",
    objetivo: "Melhorar qualidade do sono",
    ultimaCompra: "Camomila 100g (15/out/2025)",
    frequencia: "28-32 dias",
    totalGasto: 420,
    preferencia: "Sabores suaves, sem cafeína",
    diasDesdeCompra: 33,
  };

  const sugestoesVenda = [
    {
      produto: "Melissa Orgânica 100g",
      preco: 18,
      razao: "Potencializa efeito da camomila",
      taxa: 78,
    },
    {
      produto: "Valeriana Premium 50g",
      preco: 28,
      razao: "85% clientes com mesmo objetivo",
      taxa: 85,
    },
    {
      produto: "Travesseiro Aromático",
      preco: 35,
      razao: "Produto complementar",
      taxa: 62,
    },
  ];

  // --- COMPONENTES AUXILIARES ---
  const IconeBeneficio = ({ categoria }) => {
    const icones = {
      Digestão: <Leaf className="w-5 h-5 text-green-700" />,
      Energia: <Zap className="w-5 h-5 text-yellow-500" />,
      Sono: <Moon className="w-5 h-5 text-indigo-500" />,
      Imunidade: <Shield className="w-5 h-5 text-pink-500" />,
    };
    return icones[categoria] || <Heart className="w-5 h-5 text-gray-500" />;
  };

  const KPICard = ({
    title,
    value,
    variation,
    status,
    icon: Icon,
    prefix = "",
    suffix = "",
  }) => (
    <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
          {title}
        </span>
        <div className="bg-green-100 p-2 rounded-lg">
          <Icon className="w-5 h-5 text-green-700" />
        </div>
      </div>
      <div className="text-3xl font-black text-slate-800 mb-2">
        {prefix}
        {typeof value === "number" ? value.toLocaleString("pt-BR") : value}
        {suffix}
      </div>
      <div
        className={`flex items-center text-sm font-semibold ${
          status === "up" ? "text-green-600" : "text-red-600"
        }`}
      >
        {status === "up" ? (
          <TrendingUp className="w-4 h-4 mr-1" />
        ) : (
          <TrendingDown className="w-4 h-4 mr-1" />
        )}
        {variation > 0 ? "+" : ""}
        {variation}% vs. período anterior
      </div>
    </div>
  );

  const AlertCard = ({ alert }) => (
    <div
      className={`flex items-start gap-3 p-4 rounded-xl border-2 shadow-md transition-all hover:scale-102 ${
        alert.status === "critico"
          ? "bg-red-50 border-red-300 hover:border-red-500"
          : "bg-amber-50 border-amber-300 hover:border-amber-500"
      }`}
    >
      <AlertTriangle
        className={`w-6 h-6 flex-shrink-0 mt-0.5 ${
          alert.status === "critico" ? "text-red-600" : "text-yellow-600"
        }`}
      />
      <div className="flex-1">
        <div className="font-bold text-gray-900 text-base">
          {alert.produto} ({alert.quantidade})
        </div>
        <div className="text-gray-700 mt-1 font-medium">
          {alert.dias > 0
            ? `Vence em ${alert.dias} dias`
            : "Nível mínimo de estoque"}
        </div>
        <div
          className={`mt-2 font-bold ${
            alert.status === "critico" ? "text-red-700" : "text-amber-700"
          }`}
        >
          → {alert.acao}
        </div>
      </div>
    </div>
  );

  // --- INTEGRAÇÃO COM GEMINI ---
  const handleGeminiQuery = async () => {
    const userQuery = geminiQuery.trim();
    if (!userQuery) {
      setGeminiOutput(
        "Por favor, insira a dúvida ou o objetivo de saúde do cliente."
      );
      return;
    }

    setGeminiOutput(null);
    setIsLoading(true);

    // AVISO: Em produção, chame a API via backend para proteger sua chave.
    const apiKey = "SUA_CHAVE_API_AQUI";
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

    const systemPrompt =
      "Você é um especialista em ervas e nutrição para a Tisanaria 'Ervas & Saúde'. Sua tarefa é analisar o objetivo de saúde do cliente e, com base em conhecimento herbal, sugerir um produto ou blend de chás de forma profissional e persuasiva. Mantenha a resposta concisa em um único parágrafo e sempre comece com a frase: 'Com base no seu objetivo, recomendamos...'.";

    const payload = {
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `${systemPrompt}\n\nCliente: ${clienteExemplo.nome}. Objetivo: ${clienteExemplo.objetivo}. Pergunta do vendedor: ${userQuery}`,
            },
          ],
        },
      ],
    };

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      const text =
        result.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Desculpe, não foi possível gerar uma recomendação no momento.";

      setGeminiOutput(text);
    } catch (error) {
      setGeminiOutput(
        "Erro de conexão ou chave API inválida. Sugestão demonstrativa: Com base no objetivo de melhorar o sono, recomendamos o blend Melissa + Camomila."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // --- RENDERIZAÇÃO DO LAYOUT ---
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* CABEÇALHO */}
      <header className="bg-gradient-to-r from-green-800 to-green-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-white">
              <div className="bg-white bg-opacity-20 p-3 rounded-xl backdrop-blur">
                <Leaf className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
                  Tisanaria Ervas & Saúde
                </h1>
                <p className="text-green-100 text-sm mt-1 font-semibold hidden sm:block">
                  Painel de Controle Estratégico • Atualizado em tempo real
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="px-6 py-3 bg-white text-green-800 rounded-xl hover:bg-green-50 transition-all font-bold shadow-md flex items-center gap-2 transform hover:scale-105">
                <Download className="w-5 h-5" />
                <span className="hidden sm:inline">Exportar</span>
              </button>
              <div className="relative">
                <div className="bg-white bg-opacity-20 p-3 rounded-xl cursor-pointer hover:bg-opacity-30 transition text-white backdrop-blur">
                  <Bell className="w-6 h-6" />
                </div>
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs w-6 h-6 flex items-center justify-center rounded-full font-bold shadow-lg animate-pulse">
                  3
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* NAVEGAÇÃO HARMONIOSA (BOTÕES CLAROS) */}
      <div className="bg-slate-50 border-b border-slate-200 shadow-inner sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <div className="flex gap-4 overflow-x-auto">
            <button
              onClick={() => setViewMode("estrategico")}
              className={`py-3 px-6 rounded-t-xl font-bold text-lg transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === "estrategico"
                  ? "bg-white text-green-800 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] border-t-4 border-green-600" // Ativo: Branco com topo verde
                  : "bg-slate-200 text-slate-500 hover:bg-green-50 hover:text-green-700" // Inativo: Cinza claro
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Visão Estratégica
            </button>
            <button
              onClick={() => setViewMode("operacional")}
              className={`py-3 px-6 rounded-t-xl font-bold text-lg transition-all flex items-center gap-2 whitespace-nowrap ${
                viewMode === "operacional"
                  ? "bg-white text-green-800 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] border-t-4 border-green-600"
                  : "bg-slate-200 text-slate-500 hover:bg-green-50 hover:text-green-700"
              }`}
            >
              <Users className="w-5 h-5" />
              Atendimento ao Cliente
            </button>
          </div>
        </div>
      </div>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* MODO ESTRATÉGICO */}
        {viewMode === "estrategico" && (
          <div className="space-y-8 animate-fade-in">
            {/* FILTROS */}
            <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-5 flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <Filter className="w-6 h-6 text-green-600" />
                <span className="font-bold text-slate-800 text-lg">
                  Filtros:
                </span>
              </div>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-4 py-3 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-green-300 focus:border-green-500 font-semibold text-slate-700 bg-white flex-grow md:flex-grow-0"
              >
                <option value="semana">Última Semana</option>
                <option value="mes">Mês Atual</option>
                <option value="trimestre">Trimestre</option>
                <option value="ano">Ano</option>
              </select>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-green-300 focus:border-green-500 font-semibold text-slate-700 bg-white flex-grow md:flex-grow-0"
              >
                <option value="todas">Todas Categorias</option>
                <option value="digestao">Digestão</option>
                <option value="energia">Energia</option>
                <option value="sono">Sono</option>
                <option value="imunidade">Imunidade</option>
              </select>
              <div className="flex items-center gap-2 ml-auto bg-slate-100 px-4 py-2 rounded-xl w-full md:w-auto justify-center md:justify-start">
                <Calendar className="w-5 h-5 text-green-600" />
                <span className="text-sm font-semibold text-green-700">
                  Atualizado: {new Date().toLocaleDateString()} 14:32
                </span>
              </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <KPICard
                title="Vendas Totais"
                value={kpiData.vendas.valor}
                variation={kpiData.vendas.variacao}
                status={kpiData.vendas.status}
                icon={ShoppingCart}
                prefix="R$ "
              />
              <KPICard
                title="Margem de Lucro"
                value={kpiData.margem.valor}
                variation={kpiData.margem.variacao}
                status={kpiData.margem.status}
                icon={DollarSign}
                suffix="%"
              />
              <KPICard
                title="Ticket Médio"
                value={kpiData.ticket.valor}
                variation={kpiData.ticket.variacao}
                status={kpiData.ticket.status}
                icon={TrendingUp}
                prefix="R$ "
              />
              <KPICard
                title="Clientes Ativos"
                value={kpiData.clientes.valor}
                variation={kpiData.clientes.variacao}
                status={kpiData.clientes.status}
                icon={Users}
              />
            </div>

            {/* ALERTAS DE ESTOQUE */}
            <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                  <div className="bg-red-100 p-2 rounded-xl">
                    <AlertTriangle className="w-7 h-7 text-red-600" />
                  </div>
                  Alertas de Estoque Críticos
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {alertasEstoque.map((alert, idx) => (
                  <AlertCard key={idx} alert={alert} />
                ))}
              </div>
              <div className="mt-5 p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
                <p className="text-sm text-blue-900 font-bold">
                  💡 Sistema de alerta automático integrado ao estoque -
                  Economia estimada: R$ 1.200/mês
                </p>
              </div>
            </div>

            {/* GRÁFICOS - LINHA 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* VENDAS POR BENEFÍCIO */}
              <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-6">
                <h2 className="text-xl font-black text-slate-900 mb-5 flex items-center gap-2">
                  <Target className="w-6 h-6 text-green-600" />
                  Vendas por Benefício de Saúde
                </h2>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={vendasPorBeneficio}
                      margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis
                        dataKey="categoria"
                        style={{ fontSize: "12px", fontWeight: "bold" }}
                      />
                      <YAxis style={{ fontSize: "12px", fontWeight: "bold" }} />
                      <Tooltip
                        formatter={(value) => [
                          `R$ ${value.toLocaleString("pt-BR")}`,
                          "Vendas",
                        ]}
                        contentStyle={{
                          borderRadius: "12px",
                          border: "2px solid #e2e8f0",
                          fontWeight: "bold",
                        }}
                      />
                      <Bar dataKey="valor" radius={[8, 8, 0, 0]}>
                        {vendasPorBeneficio.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={CORES_BENEFICIO[index]}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  {vendasPorBeneficio.map((cat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200"
                    >
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: CORES_BENEFICIO[idx] }}
                      ></div>
                      <IconeBeneficio categoria={cat.categoria} />
                      <span className="text-sm font-bold text-slate-800">
                        {cat.categoria}: {cat.percentual}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* MARGEM POR PRODUTO */}
              <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-6">
                <h2 className="text-xl font-black text-slate-900 mb-5 flex items-center gap-2">
                  <DollarSign className="w-6 h-6 text-blue-600" />
                  Margem de Lucro por Produto
                </h2>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={margemPorProduto}
                      layout="vertical"
                      margin={{ top: 10, right: 30, left: 0, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis
                        type="number"
                        style={{ fontSize: "12px", fontWeight: "bold" }}
                        unit="%"
                      />
                      <YAxis
                        dataKey="nome"
                        type="category"
                        width={100}
                        style={{ fontSize: "12px", fontWeight: "bold" }}
                      />
                      <Tooltip
                        formatter={(value) => [`${value}%`, "Margem"]}
                        contentStyle={{
                          borderRadius: "12px",
                          border: "2px solid #e2e8f0",
                          fontWeight: "bold",
                        }}
                      />
                      <Bar
                        dataKey="margem"
                        fill="#f59e0b"
                        radius={[0, 8, 8, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-5 p-4 bg-amber-50 rounded-xl border-2 border-amber-200">
                  <div className="text-sm text-amber-900 font-bold flex items-start gap-2">
                    <span className="text-xl">💡</span>
                    <div>
                      <strong className="text-base">
                        Insight Estratégico:
                      </strong>
                      <p className="mt-1">
                        Produtos premium (Matcha, Chá Branco) têm margens 40%
                        superiores. Intensificar marketing desses itens.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* TENDÊNCIA SAZONAL */}
            <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-6">
              <h2 className="text-xl font-black text-slate-900 mb-5 flex items-center gap-2">
                <Activity className="w-6 h-6 text-purple-600" />
                Análise de Tendência Sazonal (12 meses)
              </h2>
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={tendenciaSazonal}
                    margin={{ top: 10, right: 30, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="mes"
                      style={{ fontSize: "12px", fontWeight: "bold" }}
                    />
                    <YAxis style={{ fontSize: "12px", fontWeight: "bold" }} />
                    <Tooltip
                      formatter={(value) => [
                        `R$ ${value.toLocaleString("pt-BR")}`,
                      ]}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "2px solid #e2e8f0",
                        fontWeight: "bold",
                      }}
                    />
                    <Legend wrapperStyle={{ fontWeight: "bold" }} />
                    <Line
                      type="monotone"
                      dataKey="vendas"
                      stroke="#10b981"
                      strokeWidth={3}
                      name="Vendas Reais"
                      dot={{ r: 5, fill: "#10b981" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="meta"
                      stroke="#6b7280"
                      strokeWidth={3}
                      strokeDasharray="5 5"
                      name="Meta"
                      dot={{ r: 4, fill: "#6b7280" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
                  <div className="font-black text-blue-900 text-base">
                    🔥 Pico de Vendas
                  </div>
                  <div className="text-blue-700 font-semibold mt-1">
                    Jul/Ago - Inverno (Imunidade e Sono)
                  </div>
                </div>
                <div className="p-4 bg-purple-50 rounded-xl border-2 border-purple-200">
                  <div className="font-black text-purple-900 text-base">
                    ☀️ Pico Secundário
                  </div>
                  <div className="text-purple-700 font-semibold mt-1">
                    Dez/Jan - Verão (Detox e Energia)
                  </div>
                </div>
                <div className="p-4 bg-green-50 rounded-xl border-2 border-green-200">
                  <div className="font-black text-green-900 text-base">
                    📊 Ação Recomendada
                  </div>
                  <div className="text-green-700 font-semibold mt-1">
                    Antecipar compras de Inverno em Mai/Jun
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MODO OPERACIONAL */}
        {viewMode === "operacional" && (
          <div className="space-y-6 animate-fade-in">
            {/* BUSCA DE CLIENTE */}
            <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-green-600" />
                  <input
                    type="text"
                    placeholder="Buscar cliente por nome ou telefone..."
                    value={clientSearch}
                    onChange={(e) => setClientSearch(e.target.value)}
                    className="w-full pl-14 pr-4 py-4 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-green-300 focus:border-green-500 font-semibold text-lg"
                  />
                </div>
                <button className="px-8 py-4 bg-green-700 text-white rounded-xl hover:bg-green-800 transition-all font-bold text-lg shadow-md transform hover:scale-105">
                  Buscar
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* PERFIL DO CLIENTE */}
              <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-6">
                <h2 className="text-2xl font-black text-slate-900 mb-5 flex items-center gap-3">
                  <div className="bg-blue-100 p-2 rounded-xl">
                    <Users className="w-7 h-7 text-blue-600" />
                  </div>
                  Perfil: {clienteExemplo.nome}
                </h2>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                    <span className="text-xs font-bold text-blue-600 uppercase">
                      Objetivo de Saúde
                    </span>
                    <div className="text-lg font-bold text-blue-900 mt-1">
                      {clienteExemplo.objetivo}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <span className="text-xs font-bold text-slate-500 uppercase">
                        Total Gasto (6m)
                      </span>
                      <div className="text-lg font-bold text-slate-800">
                        R$ {clienteExemplo.totalGasto}
                      </div>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <span className="text-xs font-bold text-slate-500 uppercase">
                        Frequência
                      </span>
                      <div className="text-lg font-bold text-slate-800">
                        {clienteExemplo.frequencia}
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-xs font-bold text-slate-500 uppercase">
                      Última Compra
                    </span>
                    <div className="text-base font-bold text-slate-800">
                      {clienteExemplo.ultimaCompra}
                    </div>
                    <div className="text-sm font-semibold text-red-600 mt-1 flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4" />
                      Atraso: {clienteExemplo.diasDesdeCompra} dias
                    </div>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-xs font-bold text-slate-500 uppercase">
                      Preferência
                    </span>
                    <div className="text-sm font-bold text-slate-700 mt-1">
                      {clienteExemplo.preferencia}
                    </div>
                  </div>
                </div>
              </div>

              {/* SUGESTÕES INTELIGENTES */}
              <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-6 flex flex-col">
                <h2 className="text-2xl font-black text-slate-900 mb-5 flex items-center gap-3">
                  <div className="bg-purple-100 p-2 rounded-xl">
                    <Zap className="w-7 h-7 text-purple-600" />
                  </div>
                  Sugestões Inteligentes
                </h2>
                <div className="space-y-4 flex-1">
                  {sugestoesVenda.map((sugestao, idx) => (
                    <div
                      key={idx}
                      className="bg-purple-50 p-4 rounded-xl border-2 border-purple-200 hover:border-purple-400 transition-colors cursor-pointer"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-bold text-purple-900 text-lg">
                            {sugestao.produto}
                          </div>
                          <div className="text-sm font-semibold text-purple-700 mt-1">
                            {sugestao.razao}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-black text-slate-800 text-lg">
                            R$ {sugestao.preco}
                          </div>
                          <div className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-lg mt-1 inline-block">
                            {sugestao.taxa}% conversão
                          </div>
                        </div>
                      </div>
                      <button className="w-full mt-3 py-2 bg-purple-600 text-white rounded-lg font-bold text-sm hover:bg-purple-700 transition">
                        Adicionar ao Pedido
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* CONSULTORIA COM GEMINI */}
              <div className="bg-white rounded-2xl shadow-lg border-2 border-slate-200 p-6 flex flex-col">
                <h2 className="text-2xl font-black text-slate-900 mb-5 flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-xl">
                    <Leaf className="w-7 h-7 text-green-600" />
                  </div>
                  Consultoria Herbal (IA)
                </h2>
                <div className="flex-1 flex flex-col gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex-1 min-h-[200px]">
                    {geminiOutput ? (
                      <p className="text-slate-800 font-medium leading-relaxed">
                        {geminiOutput}
                      </p>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-slate-400">
                        <Leaf className="w-12 h-12 mb-2 opacity-20" />
                        <p className="font-semibold text-center">
                          Aguardando consulta...
                          <br />
                          <span className="text-sm font-normal">
                            Ex: "Cliente com insônia e ansiedade"
                          </span>
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="mt-auto">
                    <textarea
                      value={geminiQuery}
                      onChange={(e) => setGeminiQuery(e.target.value)}
                      placeholder="Digite o objetivo ou dúvida do cliente..."
                      className="w-full p-4 border-2 border-slate-300 rounded-xl focus:ring-2 focus:ring-green-300 focus:border-green-500 font-medium resize-none h-24 mb-3"
                    />
                    <button
                      onClick={handleGeminiQuery}
                      disabled={isLoading}
                      className={`w-full py-4 rounded-xl font-bold text-lg text-white shadow-md transition-all transform hover:scale-102 flex items-center justify-center gap-2 ${
                        isLoading
                          ? "bg-slate-400 cursor-not-allowed"
                          : "bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600"
                      }`}
                    >
                      {isLoading ? (
                        "Analisando..."
                      ) : (
                        <>
                          <Target className="w-5 h-5" />
                          Gerar Recomendação
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default DashboardTisanaria;
