import { useStoreData } from "@/context/StoreDataContext";

export function HeroBanner() {
  const { isOpen, storeStatusMessage: message, config } = useStoreData();
  const bannerTitle = config.bannerTitle || "O sabor que você ama,";
  const bannerTitleColor = config.bannerTitleColor || "#ffffff";
  const bannerTitleHighlight = config.bannerTitleHighlight || "no conforto da sua casa!";
  const bannerTitleHighlightColor = config.bannerTitleHighlightColor || "#a3e635";
  const bannerSubtitle = config.bannerSubtitle || "Açaí, sorvetes, milk-shakes e muito mais, pertinho de você.";
  const bannerSubtitleColor = config.bannerSubtitleColor || "#ffffffcc";

  return (
    <section className="relative w-full ">
      {/* DESKTOP COM GRADIENTE + BORDA ARREDONDADA */}
      <div className="relative hidden md:block bg-gradient-to-br from-purple-700 to-purple-500 text-white overflow-hidden rounded-b-[40px] pb-10 pt-6">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 gap-6 items-center">
          {/* Texto */}
          <div>
            <h1 className="text-5xl font-extrabold leading-tight mt-4 whitespace-nowrap">
              <span style={{ color: bannerTitleColor }}>{bannerTitle}</span><br />
              <span style={{ color: bannerTitleHighlightColor }}>{bannerTitleHighlight}</span>
            </h1>

            <p className="mt-4 text-base font-semibold leading-relaxed" style={{ color: bannerSubtitleColor, whiteSpace: "pre-line" }}>
              {bannerSubtitle}
            </p>

            <div className="flex items-center gap-3 mt-6 text-xs">
              <span
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full font-medium ${
                  isOpen
                    ? "bg-green-600/20 text-green-100"
                    : "bg-red-600/20 text-red-100"
                }`}
              >
                {isOpen ? "🟢" : "🔴"} {message}
              </span>
            </div>
          </div>

          {/* Imagem Desktop */}
          <div className="flex justify-end">
            <img
              src="/acai-banner.png"
              alt="Açaí"
              className="w-[380px] drop-shadow-xl translate-y-4"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
        </div>
      </div>

      {/* MOBILE — SEM GRADIENTE, SEM BORDA ARREDONDADA */}
      <div className="relative md:hidden text-white overflow-hidden">
        {/* Onda superior */}
        <div className="absolute top-0 left-0 right-0 z-20">
          <svg viewBox="0 0 1440 120">
            <path
              fill="#ffffff"
              opacity="0.6"
              d="M0,80 C300,20 500,150 800,80 C1100,10 1300,140 1440,60 L1440,0 L0,0 Z"
            />
          </svg>
        </div>

        {/* Imagem Mobile */}
        <img
          src="/banner.png"
          alt="Banner Mobile"
          className="w-full h-auto object-cover"
        />

        {/* Conteúdo sobreposto */}
        <div className="mt-10 absolute inset-0 px-3 py-10 flex flex-col justify-start z-30">
          <h1 className="text-[26px] font-extrabold leading-tight drop-shadow-md whitespace-nowrap">
            <span style={{ color: bannerTitleColor }}>{bannerTitle}</span><br />
            <span style={{ color: bannerTitleHighlightColor }}>{bannerTitleHighlight}</span>
          </h1>

          <p className="mt-3 text-xs font-semibold leading-relaxed drop-shadow-lg max-w-[200px] [text-shadow:0_1px_6px_rgba(0,0,0,0.6)]" style={{ color: bannerSubtitleColor, whiteSpace: "pre-line" }}>
            {bannerSubtitle}
          </p>

          <div className="flex items-center gap-2 mt-auto mb-4 text-[8px]">
            <span
              className={`flex items-center gap-1 px-2 py-0.5 rounded-full font-medium ${
                isOpen
                  ? "bg-green-500/20 text-green-100"
                  : "bg-red-500/20 text-red-100"
              }`}
            >
              {isOpen ? "🟢" : "🔴"} {message}
            </span>
          </div>
        </div>

        {/* Onda inferior */}
        <div className="absolute bottom-0 left-0 right-0 z-20">
          <svg viewBox="0 0 1440 120">
            <path
              fill="#ffffff"
              d="M0,0 C300,100 600,-20 900,40 C1200,100 1300,20 1440,80 L1440,120 L0,120 Z"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
