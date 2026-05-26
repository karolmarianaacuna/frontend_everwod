import { useEffect, useState } from "react";
import { api } from "../api/api";

import logo2 from "../assets/logo2.svg";
import bot2 from "../assets/bot2.svg";
import AnalyzingOverlay from "../components/AnalyzingOverlay";
import { MiniMetric } from "../components/MiniMetric";
import { PipelineStep } from "../components/PipelineStep";

export default function AdminDashboard() {
  const [workspaces, setworkspaces] = useState([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [analysis, setAnalysis] = useState(null);
  const [faqs, setFaqs] = useState([]);

  const stats = analysis?.analysis_stats || {};
  const suggestedFaqs = analysis?.suggested_faqs || [];

  const currentTime = new Date().toLocaleTimeString("es-CO", {
    hour: "2-digit",
    minute: "2-digit",
  });



  const loadWorkspaces = async () => {
    setIsLoading(true);

    try {
      const response = await api.get("/api/v1/workspaces");

      console.log("Workspaces loaded", response.data);

      setworkspaces(response.data.workspaces);
    } catch (error) {
      console.log("Error loading workspaces", error);
    } finally {
      setIsLoading(false);
    }
  };

 

  const analyzeWorkspace = async () => {
    if (!selectedWorkspace) return;

    setIsLoading(true);

    try {
      const response = await api.post(
        `/api/v1/workspaces/${selectedWorkspace.id}/analyze`
      );

      console.log("Analysis result", response.data);

      setAnalysis(response.data);
    } catch (error) {
      console.log("Error analyzing workspace", error);
    } finally {
      setIsLoading(false);
    }
  };

  

  const loadFaqs = async (workspaceId) => {
    console.log("Cargando FAQs del workspace:", workspaceId);

    try {
      const response = await api.get(
        `/api/v1/workspaces/${workspaceId}/faqs`
      );

      console.log("FAQs recibidas:", response.data);

      setFaqs(response.data.faqs);
    } catch (error) {
      console.log("Error cargando FAQs:", error);
    }
  };



  useEffect(() => {
    loadWorkspaces();
  }, []);

  return (
    <div className={`min-h-screen bg-[#F4F7FB] flex ${isLoading ? 'overlay-active' : ''}`}>
    

      <aside className="w-[380px] h-screen bg-[#1F2433] text-white flex flex-col">
        <div className="p-2">
          <img
            className="mx-auto w-50 h-40 object-contain"
            src={logo2}
            alt="Logo"
          />
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3 scroll-custom ">
          <h2 className="text-sm text-gray-400 uppercase">
            Workspaces
          </h2>

          {workspaces.map((workspace) => (
            <div
              key={workspace.id}
              className={`rounded-2xl p-4 cursor-pointer border transition-all duration-300 ${
                selectedWorkspace?.id === workspace.id
                  ? "bg-[#F2D16D] text-[#1F2433] border-[#F2D16D]"
                  : "bg-[#2B3145] border-[#3B435C] hover:bg-[#343D57]"
              }`}
              onClick={() => {
                setSelectedWorkspace(workspace);
                loadFaqs(workspace.id);
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1F2433] font-bold">
                  {workspace.name
                    ? workspace.name.charAt(0).toUpperCase()
                    : "?"}
                </div>

                <div>
                  <p className="font-semibold">
                    {workspace.name}
                  </p>

                  <span className="text-xs capitalize">
                    {workspace.category || "Sin categoría"}
                  </span>

                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        workspace.active
                          ? "bg-green-400"
                          : "bg-red-400"
                      }`}
                    />

                    <span className="text-xs">
                      {workspace.active
                        ? "Activo"
                        : "Inactivo"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </aside>


      <main className="flex-1 h-screen overflow-y-auto p-8">

   

        <header className="flex items-center justify-between mb-8 bg-[#2C3140] rounded-3xl p-6 shadow-sm">
          <div className="flex items-center">
            <img
              src={bot2}
              alt="Robot"
              className={`w-40 h-40 object-contain hero-robot ${isLoading ? 'loading-tint' : ''}`}
            />

            <div className="relative z-10 max-w-[720px] bg-[#DDF8C8] text-[#162033] rounded-2xl px-8 py-6 shadow-xl">
              <div
                className="absolute left-[-12px] bottom-4 w-0 h-0 
                border-t-[12px] border-t-transparent 
                border-r-[14px] border-r-[#DDF8C8] 
                border-b-[12px] border-b-transparent"
              />

              <p className="text-xl leading-snug">
                ¡Hola, analista IA!
                <br />
                <span className="font-black">
                  Acá está el rendimiento de los agentes
                </span>
              </p>

              <div className="flex justify-end items-center gap-2 mt-4">
                <span className="text-sm text-gray-500">
                  {currentTime}
                </span>

                <span className="text-blue-500 text-lg">
                  ✓✓
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={analyzeWorkspace}
            disabled={!selectedWorkspace || isLoading}
            className="bg-[#6393F2] text-white px-6 py-4 rounded-2xl font-bold shadow-lg disabled:opacity-50 hover:scale-[1.02] transition-all"
          >
            {isLoading
              ? "Analizando..."
              : "Analizar conversaciones"}
          </button>
        </header>

        {/* HERO */}

        <section className="bg-[#DFEAF7] rounded-3xl p-6 flex items-center justify-between mb-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-[#1F2433] font-black text-3xl shadow-sm">
              {selectedWorkspace?.name
                ? selectedWorkspace.name.charAt(0).toUpperCase()
                : "?"}
            </div>

            <div>
              <h2 className="text-3xl font-black text-[#1F2433]">
                {selectedWorkspace?.name || "Workspace"}
              </h2>

              <p className="capitalize text-gray-600">
                {selectedWorkspace?.category || "Sin categoría"}
              </p>

              <p className="text-sm text-gray-600 mt-2 max-w-md">
                Tu agente analiza conversaciones para detectar patrones y sugerir FAQs automáticamente.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            <MiniMetric
              title="Mensajes"
              value={stats.messages_processed || 0}
            />

            <MiniMetric
              title="FAQs"
              value={faqs.length || 0}
            />

            <MiniMetric
              title="Clusters"
              value={stats.clusters_found || 0}
            />

            <MiniMetric
              title="FAQs IA"
              value={stats.faqs_generated || 0}
            />
          </div>
        </section>

        {/* DASHBOARD */}

<section className="grid grid-cols-1 xl:grid-cols-12 gap-5 mt-6">

  {/* CLUSTERS */}
  <DashboardCard className="xl:col-span-5">
    <CardTitle
      title="Visualización de clusters"
      badge={`${stats.clusters_found || 0} clusters`}
    />

    <GraphPlaceholder
      title="Aquí irá el diagrama de clusters"
      text="Usa suggestedFaqs para agrupar por cluster_id"
    />
  </DashboardCard>

  {/* HEATMAP */}
  <DashboardCard className="xl:col-span-4">
    <CardTitle
      title="Heatmap de similitud semántica"
      badge="NLP"
    />

    <GraphPlaceholder
      title="Aquí irá el heatmap"
      text="Espacio reservado para matriz de similitud"
    />
  </DashboardCard>

  {/* PIPELINE */}
  <DashboardCard className="xl:col-span-3">
    <CardTitle
      title="Pipeline NLP"
      badge={analysis ? "Completo" : "Pendiente"}
    />

    <div className="space-y-4">
      <PipelineStep text="Limpieza de datos" active={!!analysis} />
      <PipelineStep text="Generación de embeddings" active={!!analysis} />
      <PipelineStep text="Clustering" active={!!analysis} />
      <PipelineStep text="Generación de FAQs" active={!!analysis} />
      <PipelineStep text="Almacenamiento" active={!!analysis} />
    </div>
  </DashboardCard>

  {/* TOP FAQS IA */}
  <DashboardCard className="xl:col-span-6">
    <CardTitle
      title="Top FAQs generadas"
      badge={`${suggestedFaqs.length} preguntas`}
    />

    <FaqTable data={suggestedFaqs} type="suggested" />
  </DashboardCard>

  {/* FAQS GUARDADAS */}
  <DashboardCard className="xl:col-span-6">
    <CardTitle
      title="FAQs guardadas"
      badge={`${faqs.length} FAQs`}
    />

    <FaqTable data={faqs} type="saved" />
  </DashboardCard>

</section>

        
        
      </main>
      <AnalyzingOverlay visible={isLoading} message={isLoading ? 'Analizando conversaciones — espera, no tarda mucho…' : ''} />
    </div>
  );
}




function DashboardCard({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-3xl p-6 border border-gray-100 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function CardTitle({ title, badge }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h3 className="text-[#1F2433] font-black text-lg">
        {title}
      </h3>

      <span className="bg-[#DDF8C8] text-green-700 text-xs font-bold px-3 py-1 rounded-full">
        {badge}
      </span>
    </div>
  );
}

function MiniDarkMetric({ title, value }) {
  return (
    <div className="bg-[#2B3145] rounded-2xl p-4 border border-[#3B435C]">
      <p className="text-3xl font-black text-white">
        {value}
      </p>

      <span className="text-xs text-gray-400">
        {title}
      </span>
    </div>
  );
}

function GraphPlaceholder({ title, text }) {
  return (
    <div className="h-64 bg-[#F4F7FB] rounded-3xl border border-gray-100 flex flex-col items-center justify-center text-center px-6">
      <p className="font-bold text-[#1F2433]">{title}</p>
      <span className="text-sm text-gray-400 mt-2">{text}</span>
    </div>
  );
}

function FaqTable({ data, type }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100">
      <div className="grid grid-cols-4 bg-[#F4F7FB] px-5 py-3 text-xs font-bold text-gray-500 uppercase">
        <span className="col-span-2">Pregunta</span>
        <span>Workspace</span>
        <span>{type === "suggested" ? "Cluster" : "Estado"}</span>
      </div>

      <div className="divide-y divide-gray-100 max-h-[320px] overflow-y-auto">
        {data.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-400">
            No hay información para mostrar.
          </div>
        ) : (
          data.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-4 items-center px-5 py-4 hover:bg-[#F8FAFF] transition"
            >
              <p className="col-span-2 font-bold text-[#1F2433] text-sm pr-4">
                {item.question}
              </p>

              <span className="text-sm text-gray-500">
                {item.workspace_name || "Workspace"}
              </span>

              <span className="text-sm text-gray-500">
                {type === "suggested"
                  ? `#${item.cluster_id}`
                  : "Guardada"}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
