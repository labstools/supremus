export const storeConfig = {
  name: "Supremus Açaí",

  // Horário de funcionamento (formato HH:mm)
  hours: {
    open: "18:00",
    close: "23:00",
  },

  // Dias de funcionamento (0 = domingo, 6 = sábado)
  workingDays: [0, 1, 2, 3, 4, 5, 6], // Todos os dias

  // Localização
  location: {
    address: "Av. Principal, 151",
    city: "Itaitinga - CE",
    cep: "61880-000",

    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248.78976479457353!2d-38.53681750126409!3d-3.8878993822904975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c751255b6912d3%3A0x94102c75b2311bdf!2sAv.%20Principal%2C%20151%2C%20Itaitinga%20-%20CE%2C%2061880-000!5e0!3m2!1spt-PT!2sbr!4v1765489481660!5m2!1spt-PT!2sbr",
  },

  // Contatos
  contact: {
    whatsapp: "5585986078964",
    instagram: "@supremusacaioficial",
    googleReview: "https://share.google/VUPOy7tscOyhKmsiQ",
  },

  // Direitos autorais
  copyright:
    "©Supremus Açaí Oficial | Todos os direitos reservados.",
};


/* ===============================
      FUNÇÕES DE HORÁRIO
   =============================== */

function timeToMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function isStoreOpen(): boolean {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const currentDay = now.getDay();

  const { hours, workingDays } = storeConfig;

  const openMinutes = timeToMinutes(hours.open);
  const closeMinutes = timeToMinutes(hours.close);

  const isDayOpen = workingDays.includes(currentDay);

  // Suporte a horário normal (ex: 10:00 → 23:50)
  // e horário que vira madrugada (ex: 18:00 → 02:00)
  const isHourOpen =
    openMinutes < closeMinutes
      ? currentMinutes >= openMinutes && currentMinutes < closeMinutes
      : currentMinutes >= openMinutes || currentMinutes < closeMinutes;

  return isDayOpen && isHourOpen;
}

export function getStoreStatus(): { isOpen: boolean; message: string } {
  const isOpen = isStoreOpen();
  const { hours } = storeConfig;

  if (isOpen) {
    return {
      isOpen: true,
      message: `Aberto até às ${hours.close}`,
    };
  }

  return {
    isOpen: false,
    message: `Fechado • Abre às ${hours.open}`,
  };
}
