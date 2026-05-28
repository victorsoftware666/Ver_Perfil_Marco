import Header from "@/components/Header";
import PerfilInfo from "@/components/PerfilInfo";
import Certificados from "@/components/Certificados";
import LinkedinBox from "@/components/LinkedinBox";

export default function Perfil() {
  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Header />

      <main className="px-10 py-8">
        <h1 className="text-[65px] font-bold text-gray-400 leading-none">
          Seu Perfil:
        </h1>

        <h2 className="text-[70px] font-extrabold text-black leading-none mt-2">
          Marco Matarazzo
        </h2>

        <PerfilInfo />

        <Certificados />

        <LinkedinBox />
      </main>
    </div>
  );
}