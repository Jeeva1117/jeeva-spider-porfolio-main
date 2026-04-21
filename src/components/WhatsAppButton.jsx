import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const WHATSAPP_URL =
  'https://wa.me/917418573315?text=Hello%20Jeevanantham,%20I%20visited%20your%20portfolio';

export default function WhatsAppButton() {
  const btnRef = useRef(null);

  // Smooth fade-in on page load
  useEffect(() => {
    gsap.fromTo(
      btnRef.current,
      { opacity: 0, scale: 0.5, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'back.out(1.7)', delay: 1.5 }
    );
  }, []);

  return (
    <>
      {/* Floating Button */}
      <a
        ref={btnRef}
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with me on WhatsApp"
        className="whatsapp-fab"
      >
        {/* Tooltip */}
        <span className="whatsapp-tooltip">Chat with me on WhatsApp</span>

        {/* Pulse ring */}
        <span className="whatsapp-pulse" />

        {/* WhatsApp SVG Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          width="28"
          height="28"
          aria-hidden="true"
        >
          <path d="M12.001 2C6.478 2 2 6.478 2 12.001c0 1.77.463 3.468 1.34 4.961L2.046 21.5l4.67-1.274A9.96 9.96 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12.001 2zm0 18a7.96 7.96 0 0 1-4.07-1.117l-.292-.173-3.044.83.82-2.977-.19-.306A7.961 7.961 0 0 1 4 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8zm4.406-5.884c-.242-.121-1.43-.706-1.652-.786-.222-.08-.384-.121-.545.121-.161.242-.626.786-.768.948-.141.161-.283.181-.525.06-.242-.12-1.023-.377-1.948-1.202-.72-.641-1.207-1.433-1.348-1.675-.141-.242-.015-.373.106-.493.109-.108.242-.283.363-.424.12-.141.161-.242.242-.403.08-.161.04-.302-.02-.423-.06-.121-.545-1.314-.747-1.799-.197-.473-.397-.409-.545-.417l-.464-.008a.89.89 0 0 0-.645.303c-.222.242-.847.828-.847 2.02 0 1.19.867 2.343.988 2.504.121.161 1.706 2.605 4.134 3.652.578.249 1.028.398 1.38.509.58.185 1.108.159 1.526.096.465-.07 1.43-.584 1.632-1.149.202-.564.202-1.048.141-1.149-.06-.1-.222-.161-.464-.282z" />
        </svg>
      </a>

      {/* Scoped styles — no impact on existing CSS */}
      <style>{`
        .whatsapp-fab {
          position: fixed;
          bottom: 28px;
          right: 28px;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: linear-gradient(135deg, #25d366, #128c7e);
          color: #fff;
          box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
          text-decoration: none;
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
                      box-shadow 0.3s ease;
          cursor: pointer;
          opacity: 0; /* starts hidden, GSAP animates in */
        }

        .whatsapp-fab:hover {
          transform: scale(1.12);
          box-shadow: 0 6px 32px rgba(37, 211, 102, 0.65);
        }

        /* Pulsing ring animation */
        .whatsapp-pulse {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: rgba(37, 211, 102, 0.35);
          animation: wa-pulse 2.2s ease-out infinite;
          pointer-events: none;
        }

        @keyframes wa-pulse {
          0%   { transform: scale(1);   opacity: 0.7; }
          70%  { transform: scale(1.55); opacity: 0; }
          100% { transform: scale(1.55); opacity: 0; }
        }

        /* Tooltip */
        .whatsapp-tooltip {
          position: absolute;
          right: calc(100% + 14px);
          top: 50%;
          transform: translateY(-50%);
          background: rgba(10, 10, 10, 0.88);
          color: #e5e5e5;
          font-size: 12px;
          font-family: inherit;
          font-weight: 500;
          letter-spacing: 0.03em;
          white-space: nowrap;
          padding: 6px 12px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(8px);
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.25s ease, transform 0.25s ease;
          transform: translateY(-50%) translateX(6px);
        }

        .whatsapp-tooltip::after {
          content: '';
          position: absolute;
          left: 100%;
          top: 50%;
          transform: translateY(-50%);
          border: 5px solid transparent;
          border-left-color: rgba(10, 10, 10, 0.88);
        }

        .whatsapp-fab:hover .whatsapp-tooltip {
          opacity: 1;
          transform: translateY(-50%) translateX(0);
        }

        /* Mobile: hide tooltip, keep button slightly smaller */
        @media (max-width: 640px) {
          .whatsapp-fab {
            width: 52px;
            height: 52px;
            bottom: 20px;
            right: 20px;
          }
          .whatsapp-tooltip {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
