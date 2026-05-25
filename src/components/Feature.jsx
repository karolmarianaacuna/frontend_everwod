
export const Feature = ({ icon, title, text, blue }) => {
  return (
    <div className="flex items-center gap-4">
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center border p-4 ${
          blue
            ? "border-blue-500 text-blue-400 bg-blue-500/10"
            : "border-yellow-400 text-yellow-400 bg-yellow-400/10"
        }`}
      >
        {icon}
      </div>

      <div>
        <h3 className="font-black leading-tight">{title}</h3>
        <p className="text-gray-400 text-sm mt-1">{text}</p>
      </div>
    </div>
  );
}