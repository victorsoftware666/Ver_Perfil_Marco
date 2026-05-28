import {
  Medal,
  Clock3,
  Share2,
  BookOpen,
} from "lucide-react";

import StatsCard from "./StatsCard";

export default function Certificados() {
  return (
    <section className="mt-8 bg-white border p-4">
      <div>
        <h2 className="font-bold text-[#24348a] text-[22px]">
          Certificados
        </h2>

        <p className="text-sm text-gray-500">
          Acompanhe suas conquistas
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-4 gap-4 mt-6">
        <StatsCard
          icon={<Medal className="text-blue-600" />}
          number="12"
          text="Certificados concluídos"
          button="Ver todos"
        />

        <StatsCard
          icon={<BookOpen className="text-green-600" />}
          number="8"
          text="Cursos concluídos"
          button="Ver cursos"
        />

        <StatsCard
          icon={<Clock3 className="text-yellow-600" />}
          number="320h"
          text="Horas de estudo"
          button="Ver progresso"
        />

        <StatsCard
          icon={<Share2 className="text-purple-600" />}
          number="5"
          text="Certificados compartilhados"
          button="Ver compartilhados"
        />
      </div>

      {/* INPUT */}
      <div className="flex justify-end mt-6">
        <input
          type="text"
          className="border rounded-sm h-[30px] w-[180px]"
        />
      </div>
    </section>
  );
}