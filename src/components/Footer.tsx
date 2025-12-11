import {
  MapPin,
  Instagram,
  Star,
  Phone,
  MessageCircle,
  Send,
  PhoneCall,
} from "lucide-react";
import { storeConfig } from "@/data/storeConfig";

export function Footer() {
  const { location, contact, copyright } = storeConfig;

  return (
    <footer className="bg-card border-t border-border mt-8 py-8 px-4">
      <div className="max-w-lg mx-auto space-y-6 text-center">
        {/* Título */}
        <h2 className="text-lg font-semibold text-foreground">Sobre nós</h2>

        {/* Mapa */}
        <div className="w-full rounded-xl overflow-hidden shadow-md border border-border">
          <iframe
            src={location.googleMapsEmbed}
            width="100%"
            height="220"
            loading="lazy"
            allowFullScreen
            className="rounded-xl"
          ></iframe>
        </div>

        {/* Endereço */}
        <div>
          <p className="font-semibold text-foreground">Localização:</p>
          <p className="text-sm text-muted-foreground">
            {location.address}
            <br />
            {location.city} – {location.cep}
          </p>
        </div>
        {/* WhatsApp */}

        <a
          href={`https://wa.me/${contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition"
        >
          <MessageCircle className="w-5 h-5 text-primary" />
          Fale conosco no WhatsApp
        </a>

        {/* Instagram */}
        <a
          href={`https://instagram.com/${contact.instagram.replace("@", "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition"
        >
          <Instagram className="w-5 h-5 text-primary" />
          {contact.instagram}
        </a>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground/70 pt-4 border-t border-border">
          {copyright}
        </p>
      </div>
    </footer>
  );
}
