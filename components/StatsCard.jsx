export default function StatsCard({
  icon,
  number,
  text,
  button,
}) {
  return (
    <div className="border p-4 bg-[#fafafa]">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-full bg-gray-100">
          {icon}
        </div>

        <div>
          <h3 className="text-2xl font-bold text-[#24348a]">
            {number}
          </h3>

          <p className="text-xs text-gray-500">
            {text}
          </p>
        </div>
      </div>

      <button className="text-blue-600 text-sm mt-4 hover:underline">
        {button}
      </button>
    </div>
  );
}