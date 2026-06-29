"use client";

import { COMPANY } from "@/lib/data";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello Climb Unique Global Limited, I'd like to enquire about your logistics services."
  );
  const href = `https://wa.me/${COMPANY.whatsapp}?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab"
      aria-label="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="28" height="28" fill="white" aria-hidden="true">
        <path d="M16.001 3C9.097 3 3.5 8.597 3.5 15.5c0 2.42.673 4.683 1.84 6.613L3 29l7.05-2.292A12.45 12.45 0 0 0 16 28c6.904 0 12.5-5.597 12.5-12.5S22.905 3 16.001 3zm0 22.7a10.16 10.16 0 0 1-5.179-1.417l-.372-.22-3.79 1.233 1.252-3.69-.243-.382A10.16 10.16 0 0 1 5.8 15.5c0-5.633 4.568-10.2 10.201-10.2 5.633 0 10.2 4.567 10.2 10.2 0 5.633-4.567 10.2-10.2 10.2z" />
        <path d="M21.5 18.36c-.295-.148-1.744-.86-2.014-.958-.27-.099-.467-.148-.663.148-.196.295-.762.958-.934 1.155-.172.196-.344.221-.638.074-.295-.148-1.244-.459-2.369-1.463-.876-.781-1.467-1.745-1.64-2.04-.171-.295-.018-.455.13-.602.133-.133.295-.345.443-.517.148-.172.196-.296.295-.493.099-.197.05-.37-.025-.518-.074-.148-.663-1.6-.91-2.19-.24-.575-.484-.498-.663-.508-.172-.008-.369-.01-.566-.01s-.517.074-.787.37c-.27.295-1.034 1.01-1.034 2.465 0 1.454 1.059 2.86 1.207 3.057.148.197 2.084 3.183 5.05 4.464.706.305 1.257.487 1.687.624.708.225 1.353.193 1.862.117.568-.085 1.744-.713 1.99-1.402.246-.69.246-1.28.172-1.402-.074-.123-.27-.197-.566-.345z" />
      </svg>

      <style>{`
        .whatsapp-fab {
          position: fixed;
          bottom: 22px;
          right: 22px;
          width: 58px;
          height: 58px;
          background: #25D366;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 16px rgba(37, 211, 102, 0.4), 0 2px 6px rgba(0,0,0,0.15);
          z-index: 999;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          animation: wa-pulse 2.4s ease-in-out infinite;
        }
        .whatsapp-fab:hover {
          transform: scale(1.08);
          box-shadow: 0 6px 22px rgba(37, 211, 102, 0.5), 0 3px 8px rgba(0,0,0,0.2);
        }
        @keyframes wa-pulse {
          0%, 100% { box-shadow: 0 4px 16px rgba(37, 211, 102, 0.4), 0 0 0 0 rgba(37, 211, 102, 0.35); }
          50% { box-shadow: 0 4px 16px rgba(37, 211, 102, 0.4), 0 0 0 10px rgba(37, 211, 102, 0); }
        }
        @media (max-width: 600px) {
          .whatsapp-fab {
            width: 52px;
            height: 52px;
            bottom: 16px;
            right: 16px;
          }
          .whatsapp-fab svg { width: 24px; height: 24px; }
        }
      `}</style>
    </a>
  );
}
