export const storeConfig = {
  name: "Supremus Açaí",

  // Horário de funcionamento (formato HH:mm)
  hours: {
    open: "16:00",
    close: "22:00",
  },

  // Dias de funcionamento (0 = domingo, 6 = sábado)
  workingDays: [0, 1, 2, 3, 4, 5, 6], // Todos os dias

  // Localização
  location: {
    address: "Rua São Thomás de Aquino, 965 - Passaré",
    city: "Passaré, Fortaleza - CE",
    cep: "",

    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3980.9813242035125!2d-38.531949023977745!3d-3.8141133436163446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c74e4af6e7f687%3A0x2710ede2ab6f5d46!2sR.%20S%C3%A1o%20Tomaz%20de%20Aquino%2C%20965%20-%20Passar%C3%A9%2C%20Fortaleza%20-%20CE%2C%2060862-080!5e0!3m2!1spt-PT!2sbr!4v1793196249961!5m2!1spt-PT!2sbr",
  },

  // Contatos
  contact: {
    whatsapp: "5585982139596",
    instagram: "@opaacaipassare",
    phone: "(85) 9 8213-9596",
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
