export const PipelineStep = ({ text, active }) => {
  return (
    <div className="flex items-center justify-between border-b border-gray-100 pb-3">
      <span className="text-sm text-[#1F2433]">{text}</span>

      <span
        className={`text-xs px-3 py-1 rounded-full font-bold ${
          active
            ? "bg-green-100 text-green-700"
            : "bg-gray-100 text-gray-400"
        }`}
      >
        {active ? "Completo" : "Pendiente"}
      </span>
    </div>
  );
}