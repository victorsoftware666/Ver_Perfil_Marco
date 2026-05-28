import { Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full h-[70px] bg-white border-b flex items-center justify-between px-8">
      {/* LOGO */}
      <div className="flex items-center gap-2">
        <div className="text-blue-600 font-bold text-2xl">
          📘
        </div>

        <div>
          <h1 className="font-bold text-[20px] text-[#2d4cff]">
            SmartClass
          </h1>

          <p className="text-[11px] text-gray-500">
            Aprenda hoje, conquiste amanhã.
          </p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="w-[420px]">
        <input
          type="text"
          placeholder="Buscar cursos, habilidades ou áreas..."
          className="w-full border rounded-md px-4 py-2 outline-none text-sm"
        />
      </div>

      {/* USER */}
      <div className="flex items-center gap-6">
        <Bell className="text-blue-600 cursor-pointer" />

        <div className="flex items-center gap-3">
          <img
            src="/image.png"
            alt="perfil"
            className="w-12 h-12 rounded-full object-cover"
          />

          <div className="text-right">
            <h2 className="font-semibold text-sm">
              Olá, Marco!
            </h2>

            <button className="text-[13px] text-[#1f3cff] font-semibold hover:underline">
              Sair da conta
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}