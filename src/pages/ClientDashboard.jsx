import { useEffect, useState } from "react";
import { api } from "../api/api";

import logo2 from "../assets/logo2.svg";
import bot2 from "../assets/bot2.svg";
import { MiniMetric } from "../components/MiniMetric";
import { PipelineStep } from "../components/PipelineStep";
import AnalyzingOverlay from "../components/AnalyzingOverlay";

export default function ClientDashboard() {
  const workspaceId = 36; // cambia por 36 si ese es tu workspace

  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const [faqsExisting, setFaqsExisting] = useState([]);
  const [faqsNew, setFaqsNew] = useState([]);
  const [faqsRejected, setFaqsRejected] = useState([]);

  const [activeTab, setActiveTab] = useState("new");

  const stats = analysis?.analysis_stats || {};

  const currentTime = new Date().toLocaleTimeString("es-CO", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const loadExistingFaqs = async () => {
    try {
      const response = await api.get(`/api/v1/workspaces/${workspaceId}/faqs`);
      setFaqsExisting(response.data.faqs || []);
    } catch (error) {
      console.log("Error cargando FAQs existentes", error);
    }
  };

  const analyzeWorkspace = async () => {
    setIsLoading(true);

    try {
      const response = await api.post(
        `/api/v1/workspaces/${workspaceId}/analyze`
      );

      setAnalysis(response.data);
      setFaqsNew(response.data.suggested_faqs || []);
      setActiveTab("new");
    } catch (error) {
      console.log("Error analizando workspace", error);
    } finally {
      setIsLoading(false);
    }
  };

  const acceptFaq = async (faq) => {
    try {
      await api.post("/api/v1/faqs/review", {
        action: "accept",
        workspace_id: workspaceId,
        agent_id: faq.agent_id || null,
        question: faq.question,
        answer: faq.answer,
        cluster_id: faq.cluster_id || null,
        cluster_size: faq.cluster_size || null,
        confidence: faq.confidence || null,
      });

      setFaqsNew((prev) =>
        prev.filter((item) => item.question !== faq.question)
      );

      setFaqsExisting((prev) => [
        ...prev,
        {
          ...faq,
          status: "accepted",
        },
      ]);
    } catch (error) {
      console.log("Error aceptando FAQ", error);
    }
  };

  const rejectFaq = async (faq) => {
    try {
      await api.post("/api/v1/faqs/review", {
        action: "reject",
        workspace_id: workspaceId,
        agent_id: faq.agent_id || null,
        question: faq.question,
        answer: faq.answer,
        cluster_id: faq.cluster_id || null,
        cluster_size: faq.cluster_size || null,
        confidence: faq.confidence || null,
      });

      setFaqsNew((prev) =>
        prev.filter((item) => item.question !== faq.question)
      );

      setFaqsRejected((prev) => [
        ...prev,
        {
          ...faq,
          status: "rejected",
        },
      ]);
    } catch (error) {
      console.log("Error rechazando FAQ", error);
    }
  };

  useEffect(() => {
    loadExistingFaqs();
  }, []);

  return (
    <div className={`min-h-screen bg-[#F4F7FB] ${isLoading ? 'overlay-active' : ''}`}>
      <main className="h-screen overflow-y-auto p-8">
        <header className="flex items-center justify-between mb-8 bg-[#2C3140] rounded-3xl p-6 shadow-sm">
          <div className="flex items-center">
            <img src={bot2} alt="Robot" className={`w-40 h-40 object-contain hero-robot hero-robot-large ${isLoading ? 'loading-tint' : ''}`} />

            <div className="relative z-10 max-w-[720px] bg-[#DDF8C8] text-[#162033] rounded-2xl px-8 py-6 shadow-xl">
              <div
                className="absolute left-[-12px] bottom-4 w-0 h-0 
                border-t-[12px] border-t-transparent 
                border-r-[14px] border-r-[#DDF8C8] 
                border-b-[12px] border-b-transparent"
              />

              <p className="text-xl leading-snug">
                ¡Hola!
                <br />
                <span className="font-black">
                  Este es el portal inteligente del cliente
                </span>
              </p>

              <div className="flex justify-end items-center gap-2 mt-4">
                <span className="text-sm text-gray-500">{currentTime}</span>
                <span className="text-blue-500 text-lg">✓✓</span>
              </div>
            </div>
          </div>

        </header>

        <section className="bg-[#DFEAF7] rounded-3xl p-6 flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-black text-[#1F2433]">
              Workspace #{workspaceId}
            </h2>

            <p className="text-sm text-gray-600 mt-2 max-w-md">
              Revisa las FAQs sugeridas por IA, acepta las útiles y rechaza las
              que no aplican para este cliente.
            </p>
          </div>

          <button
            onClick={analyzeWorkspace}
            disabled={isLoading}
            className="bg-[#6393F2] text-white px-6 py-4 rounded-2xl font-bold shadow-lg disabled:opacity-50 hover:scale-[1.02] transition-all"
          >
            {isLoading ? "Analizando..." : "Analizar conversaciones"}
          </button>
        </section>

        <section className="grid grid-cols-4 gap-4 mb-6">
          <MiniMetric title="FAQs existentes" value={faqsExisting.length} />
          <MiniMetric title="Nuevas FAQs IA" value={faqsNew.length} />
          <MiniMetric title="Rechazadas" value={faqsRejected.length} />
          <MiniMetric title="Clusters" value={stats.clusters_found || 0} />
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
          <DashboardCard className="xl:col-span-8">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-[#1F2433] font-black text-xl">
                  Gestión de FAQs
                </h3>
                <p className="text-sm text-gray-500">
                  Las FAQs nuevas salen después de ejecutar el análisis.
                </p>
              </div>

              <div className="flex bg-[#F4F7FB] rounded-2xl p-1">
                <TabButton
                  text="Nuevas"
                  active={activeTab === "new"}
                  onClick={() => setActiveTab("new")}
                />

                <TabButton
                  text="Existentes"
                  active={activeTab === "existing"}
                  onClick={() => setActiveTab("existing")}
                />

                <TabButton
                  text="Rechazadas"
                  active={activeTab === "rejected"}
                  onClick={() => setActiveTab("rejected")}
                />
              </div>
            </div>

            {activeTab === "new" && (
              <FaqTable
                data={faqsNew}
                type="new"
                onAccept={acceptFaq}
                onReject={rejectFaq}
              />
            )}

            {activeTab === "existing" && (
              <FaqTable data={faqsExisting} type="existing" />
            )}

            {activeTab === "rejected" && (
              <FaqTable data={faqsRejected} type="rejected" />
            )}
          </DashboardCard>

          <DashboardCard className="xl:col-span-4">
            <CardTitle
              title="Actividad del asistente"
              badge={analysis ? "Completo" : "Pendiente"}
            />

            <div className="space-y-4">
              <div className="space-y-4">
                <PipelineStep text="Revisión de conversaciones" active={!!analysis} />
                <PipelineStep text="Detección de preguntas repetidas" active={!!analysis} />
                <PipelineStep text="Agrupación de dudas similares" active={!!analysis} />
                <PipelineStep text="Creación de sugerencias" active={!!analysis} />
                <PipelineStep text="Listo para revisión del cliente" active={!!analysis} />
              </div>
            </div>
          </DashboardCard>

          <DashboardCard className="xl:col-span-12">
            <CardTitle title="Resumen del análisis" badge="Workspace" />

            <div className="grid grid-cols-4 gap-4">
              <DarkMetric
                title="Mensajes procesados"
                value={stats.messages_processed || 0}
              />

              <DarkMetric
                title="Grupos de dudas similaress"
                value={stats.clusters_found || 0}
              />

              <DarkMetric
                title="FAQs generadas"
                value={stats.faqs_generated || 0}
              />

              <DarkMetric title="Pendientes" value={faqsNew.length} />
            </div>
          </DashboardCard>
        </section>
      </main>
      <AnalyzingOverlay visible={isLoading} large={true} message={isLoading ? 'Analizando conversaciones para tu workspace — un momento, no tarda mucho…' : ''} />
    </div>
  );
}

function DashboardCard({ children, className = "" }) {
  return (
    <div
      className={`bg-white rounded-3xl p-6 border border-gray-100 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

function CardTitle({ title, badge }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h3 className="text-[#1F2433] font-black text-lg">{title}</h3>

      <span className="bg-[#DDF8C8] text-green-700 text-xs font-bold px-3 py-1 rounded-full">
        {badge}
      </span>
    </div>
  );
}

function TabButton({ text, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
        active
          ? "bg-[#1F2433] text-white shadow-sm"
          : "text-gray-500 hover:text-[#1F2433]"
      }`}
    >
      {text}
    </button>
  );
}

function FaqTable({ data, type, onAccept, onReject }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100">
      <div className="grid grid-cols-12 bg-[#F4F7FB] px-5 py-3 text-xs font-bold text-gray-500 uppercase">
        <span className="col-span-5">Pregunta</span>
        <span className="col-span-4">Respuesta</span>
        <span className="col-span-1">Estado</span>
        <span className="col-span-2 text-right">Acciones</span>
      </div>

      <div className="divide-y divide-gray-100 max-h-[420px] overflow-y-auto">
        {data.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-400">
            No hay información para mostrar.
          </div>
        ) : (
          data.map((item, index) => (
            <div
              key={item.id || `${item.question}-${index}`}
              className="grid grid-cols-12 items-center px-5 py-4 hover:bg-[#F8FAFF] transition"
            >
              <p className="col-span-5 font-bold text-[#1F2433] text-sm pr-4">
                {item.question}
              </p>

              <p className="col-span-4 text-sm text-gray-500 pr-4 line-clamp-2">
                {item.answer || "Sin respuesta todavía"}
              </p>

              <span className="col-span-1 text-xs font-bold">
                {type === "new" && <span className="text-blue-600">Nueva</span>}
                {type === "existing" && (
                  <span className="text-green-600">Aceptada</span>
                )}
                {type === "rejected" && (
                  <span className="text-red-600">Rechazada</span>
                )}
              </span>

              <div className="col-span-2 flex justify-end gap-2">
                {type === "new" ? (
                  <>
                    <button
                      onClick={() => onAccept(item)}
                      className="bg-[#DDF8C8] text-green-700 px-3 py-2 rounded-xl text-xs font-black hover:scale-[1.03] transition"
                    >
                      Aceptar
                    </button>

                    <button
                      onClick={() => onReject(item)}
                      className="bg-red-50 text-red-600 px-3 py-2 rounded-xl text-xs font-black hover:scale-[1.03] transition"
                    >
                      Rechazar
                    </button>
                  </>
                ) : (
                  <span className="text-xs text-gray-400">Sin acciones</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function DarkMetric({ title, value }) {
  return (
    <div className="bg-[#2B3145] rounded-2xl p-4 border border-[#3B435C]">
      <p className="text-3xl font-black text-white">{value}</p>
      <span className="text-xs text-gray-400">{title}</span>
    </div>
  );
}