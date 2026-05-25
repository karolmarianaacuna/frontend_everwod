import {
  User,
  Briefcase,
  ArrowRight,
  Zap,
  MessageCircle,
  BarChart3,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import logo from "../assets/logo.svg";
import robot from "../assets/bot.svg";
import faqs from "../assets/faqs.svg";
import folder from "../assets/folder.svg";

import { Feature } from "../components/Feature";

export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#020611] text-white font-[Poppins] relative">
      {/* BACKGROUND */}
      <div
        className="
          absolute inset-0 
          bg-[radial-gradient(circle_at_70%_35%,rgba(79,125,243,0.35),transparent_32%),
          radial-gradient(circle_at_78%_70%,rgba(255,210,31,0.16),transparent_18%),
          radial-gradient(circle_at_20%_90%,rgba(255,210,31,0.08),transparent_22%)]
        "
      />

      <section className="relative z-10 max-w-[1540px] mx-auto px-14 py-8">
        {/* NAVBAR */}
        <nav className="flex items-center justify-between">
          <img
            src={logo}
            alt="Logo"
            className="w-24 h-24 object-contain"
          />
        </nav>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-[48%_52%] items-center mt-8">
          {/* LEFT */}
          <div>
            <h1 className="text-[64px] leading-[0.95] font-black tracking-[-2px]">
              Plataforma inteligente <br />
              para gestión y <br />

              <span className="text-[#FFD21F]">
                automatización IA
              </span>

              <br />

              <span className="text-[#4F7DF3]">
                empresarial
              </span>
            </h1>

            <p className="mt-6 text-gray-300 text-[19px] leading-relaxed max-w-[650px]">
              Accede al portal inteligente de Everwod para
              administrar agentes IA, automatizar procesos
              empresariales y gestionar información estratégica
              desde un solo lugar.
            </p>

            {/* FEATURES */}
            <div className="flex gap-8 mt-8">
              <Feature
                icon={<Zap size={20} />}
                title="Detección inteligente FAQs"
                text="Preguntas recurrentes"
              />

              <Feature
                blue
                icon={<MessageCircle size={40} />}
                title="Análisis de conversaciones"
                text="Procesa mensajes históricos de WhatsApp"
              />

              <Feature
                icon={<BarChart3 size={26} />}
                title="Insights apoyados de IA"
                text="Embeddings y clusters semánticos"
              />
            </div>

            {/* BUTTONS */}
            <div className="flex gap-6 mt-9">
              <button
                onClick={() => navigate("/client-dashboard")}
                className="
                  bg-[#FFD21F] 
                  text-black 
                  px-9 py-4 
                  rounded-xl 
                  font-black 
                  flex items-center gap-3 
                  hover:scale-105 
                  transition
                "
              >
                <User size={22} />
                Cliente
                <ArrowRight size={20} />
              </button>

              <button
                onClick={() => navigate("/admin-dashboard")}
                className="
                  border border-blue-500 
                  bg-blue-500/10 
                  text-blue-400 
                  px-9 py-4 
                  rounded-xl 
                  font-black 
                  flex items-center gap-3 
                  hover:bg-blue-500/20 
                  hover:scale-105 
                  transition
                "
              >
                <Briefcase size={22} />
                Administrador
                <ArrowRight size={20} />
              </button>
            </div>

            <p className="text-gray-400 text-sm mt-4">
              ↪ Elige tu tipo de acceso para continuar.
            </p>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center items-center">
            {/* GLOW */}
            <div className="absolute w-[760px] h-[760px] rounded-full bg-blue-600/25 blur-[120px]" />

            {/* RING */}
            <div className="absolute w-[520px] h-[580px] rounded-full border border-blue-500/20" />

            {/* FAQ ICON */}
            <div className="absolute right-16 top-10 w-40 h-40 flex items-center justify-center">
              <img src={faqs} alt="Faqs" />
            </div>

            {/* FOLDER ICON */}
            <div className="absolute left-10 bottom-36 w-40 h-40">
              <img src={folder} alt="Folder" />
            </div>

            {/* ROBOT */}
            <img
              src={robot}
              alt="Robot"
              className="
                relative z-10 right-8 
                w-[600px] max-h-[640px] 
                object-contain 
                drop-shadow-[0_0_55px_rgba(79,125,243,0.65)]
              "
            />
          </div>
        </div>
      </section>
    </main>
  );
}