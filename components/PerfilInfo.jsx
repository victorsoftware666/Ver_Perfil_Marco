export default function PerfilInfo() {
  return (
    <section className="flex gap-8 mt-8">
      {/* FOTO */}
      <div>
        <img
         src="/image.png"
          alt="perfil"
          className="w-[220px] h-[220px] object-cover"
        />
      </div>

      {/* INFO */}
      <div className="bg-[#e9e9e9] p-6 rounded-sm w-[430px]">
        <div className="space-y-6 text-gray-600">
          <p>
            <span className="font-medium">Email:</span>
            <br />
            marco.matarazzo123@gmail.com
          </p>

          <p>
            <span className="font-medium">Telefone:</span>
            <br />
            +55 99999-9999
          </p>

          <p>
            <span className="font-medium">
              Cidade / Estado:
            </span>
            <br />
            Itapetininga, São Paulo
          </p>

          <p>
            <span className="font-medium">
              Data de cadastro:
            </span>
            <br />
            12/02/2025
          </p>

          <p>
            <span className="font-medium">Bio:</span>
            <br />
            sem biografia
          </p>
        </div>
      </div>
    </section>
  );
}