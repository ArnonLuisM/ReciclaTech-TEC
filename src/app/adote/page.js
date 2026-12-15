import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getAvailableDevices } from "@/services/devices";
import styles from "./adote.module.css";

const demoDevices = [
  {
    id: "demo-1",
    device_type: "Celular",
    brand: "Samsung",
    model: "Galaxy A12",
    device_condition: "bom",
    description: "Tela intacta, bateria com boa duração e carregador incluso.",
    photo: "/img/celulares.webp",
  },
  {
    id: "demo-2",
    device_type: "Notebook",
    brand: "Lenovo",
    model: "IdeaPad",
    device_condition: "com_defeito",
    description: "Notebook para conserto ou retirada de peças.",
    photo: "/img/notebooks.webp",
  },
  {
    id: "demo-3",
    device_type: "Monitor",
    brand: "LG",
    model: "LED 24",
    device_condition: "funcional",
    description: "Monitor funcional, sem manchas, com cabo HDMI.",
    photo: "/img/equipamentosQuebrados.webp",
  },
];

const conditionLabels = {
  novo: "Novo",
  bom: "Bom estado",
  funcional: "Funcional",
  com_defeito: "Com defeito",
  para_pecas: "Para peças",
};

export default async function AdotePage({ searchParams }) {
  let devices = [];

  try {
    devices = await getAvailableDevices();
  } catch {
    devices = [];
  }

  const sourceDevices = devices.length ? devices : demoDevices;
  const params = await searchParams;
  const search = typeof params?.busca === "string" ? params.busca.trim().toLowerCase() : "";
  const condition = typeof params?.condicao === "string" ? params.condicao : "";
  const filteredDevices = sourceDevices.filter((device) => {
    const text = [device.device_type, device.brand, device.model, device.description]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return (!search || text.includes(search)) &&
      (!condition || device.device_condition === condition);
  });

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Header />
      </header>

      <main className={styles.main}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Lista de equipamentos</p>
          <h1>Encontre um dispositivo para adotar</h1>
          <p>Veja os aparelhos disponíveis para doação em nossa comunidade.</p>
        </div>

        <form className={styles.filters} action="/adote" method="get">
          <label>
            <span>Buscar</span>
            <input
              name="busca"
              type="search"
              defaultValue={params?.busca || ""}
              placeholder="Celular, notebook..."
            />
          </label>
          <label>
            <span>Condição</span>
            <select name="condicao" defaultValue={condition}>
              <option value="">Todas</option>
              {Object.entries(conditionLabels).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <button type="submit">Filtrar</button>
        </form>

        {filteredDevices.length ? (
          <section className={styles.grid} aria-label="Equipamentos disponíveis">
            {filteredDevices.map((device) => {
              const location = [device.address_city, device.address_state]
                .filter(Boolean)
                .join(" - ");
              const name = [device.brand, device.model].filter(Boolean).join(" ");

              return (
                <article className={styles.card} key={device.id}>
                  <div className={styles.imageWrap}>
                    <img
                      src={device.photo || "/img/equipamentosQuebrados.webp"}
                      alt={`${device.device_type}${name ? ` ${name}` : ""}`}
                    />
                    <span className={styles.status}>Disponível</span>
                  </div>
                  <div className={styles.cardBody}>
                    <p className={styles.type}>{device.device_type}</p>
                    <h2>{name || device.device_type}</h2>
                    <p className={styles.description}>
                      {device.description || "Equipamento disponível para doação."}
                    </p>
                    <div className={styles.meta}>
                      <span>{conditionLabels[device.device_condition] || "Não informado"}</span>
                      {location && <span>{location}</span>}
                    </div>
                    <a className={styles.interestButton} href="/login">
                      Eu quero
                    </a>
                  </div>
                </article>
              );
            })}
          </section>
        ) : (
          <section className={styles.empty}>
            <h2>Nenhum equipamento encontrado</h2>
            <p>Tente outra busca ou selecione uma condição diferente.</p>
            <a href="/adote">Limpar filtros</a>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}