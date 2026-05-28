export default function LinkedinBox() {
  return (
    <section className="bg-[#eef1f7] mt-8 p-5 flex items-center justify-between border">
      <div>
        <h3 className="font-semibold text-[#24348a]">
          Compartilhe suas conquistas
        </h3>

        <p className="text-sm text-gray-500">
          Adicione seus certificados ao LinkedIn e
          mostre suas habilidades para o mercado.
        </p>
      </div>

      <button className="border bg-white px-4 py-2 text-sm font-medium hover:bg-gray-100">
        Adicionar ao LinkedIn
      </button>
    </section>
  );
}