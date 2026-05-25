export const MiniMetric = ({ title, value }) => {
  return (
    <div className="text-center">
      <p className="text-3xl font-black text-[#1F2433]">
        {value}
      </p>

      <span className="text-xs text-gray-500">
        {title}
      </span>
    </div>
  );
}
