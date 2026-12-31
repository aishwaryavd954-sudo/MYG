import { useState } from 'react';
import { IllustrationKind } from '../types/store';

interface ProductVisualProps {
  image?: string;
  illustration?: IllustrationKind;
  alt: string;
  tone?: 'navy' | 'charcoal' | 'slate' | 'cobalt';
  className?: string;
  imgClassName?: string;
}

function HardwareIllustration({
  kind,
  tone = 'navy',
}: {
  kind: IllustrationKind;
  tone?: 'navy' | 'charcoal' | 'slate' | 'cobalt';
}) {
  const accent = tone === 'cobalt' ? '#2563EB' : tone === 'charcoal' ? '#3B82F6' : '#2563EB';
  const bodyDark = tone === 'slate' ? '#1E293B' : tone === 'charcoal' ? '#14171F' : '#0B162C';
  const bodyMid = tone === 'slate' ? '#334155' : tone === 'charcoal' ? '#272C36' : '#182A4D';

  switch (kind) {
    case 'washing-machine':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="wm-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFF3F8" />
              <stop offset="100%" stopColor="#E1E7EF" />
            </linearGradient>
            <linearGradient id="wm-glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="55%" stopColor="#0B162C" />
              <stop offset="100%" stopColor="#050A14" />
            </linearGradient>
          </defs>
          <rect width="360" height="270" fill="url(#wm-bg)" />
          <ellipse cx="180" cy="236" rx="76" ry="8" fill="#0B162C" opacity="0.12" />
          <rect x="114" y="34" width="132" height="198" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="114" y="34" width="132" height="40" rx="10" fill="#FFFFFF" />
          <line x1="114" y1="74" x2="246" y2="74" stroke="#CBD5E1" strokeWidth="1" />
          <rect x="128" y="47" width="34" height="14" rx="2" fill="#E2E8F0" />
          <circle cx="180" cy="54" r="10" fill={bodyDark} stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="180" y1="47" x2="180" y2="51" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="202" y="48" width="30" height="12" rx="2" fill={bodyDark} />
          <rect x="207" y="52" width="14" height="4" rx="1" fill={accent} />
          <circle cx="180" cy="148" r="48" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="180" cy="148" r="41" fill="url(#wm-glass)" />
          <circle cx="180" cy="148" r="29" fill="none" stroke="#334155" strokeWidth="2" strokeDasharray="3 5" />
          <path d="M150 130 A 38 38 0 0 1 196 112" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.22" />
          <rect x="218" y="138" width="6" height="20" rx="2" fill="#94A3B8" />
        </svg>
      );

    case 'air-conditioner':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="ac-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EEF2F7" />
              <stop offset="100%" stopColor="#DEE5EF" />
            </linearGradient>
            <linearGradient id="ac-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E6ECF3" />
            </linearGradient>
          </defs>
          <rect width="360" height="270" fill="url(#ac-bg)" />
          <rect x="44" y="102" width="272" height="72" rx="12" fill="#0B162C" opacity="0.08" transform="translate(0,12)" />
          <rect x="44" y="96" width="272" height="72" rx="10" fill="url(#ac-body)" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="56" y1="146" x2="304" y2="146" stroke="#94A3B8" strokeWidth="1.2" />
          <rect x="58" y="148" width="244" height="14" rx="2" fill={bodyDark} />
          <rect x="64" y="156" width="232" height="3" rx="1.5" fill="#475569" />
          <rect x="262" y="114" width="32" height="12" rx="2" fill={bodyDark} />
          <circle cx="272" cy="120" r="2" fill={accent} />
          <rect x="279" y="118" width="10" height="4" rx="1" fill="#E2E8F0" opacity="0.8" />
          <path d="M88 182 Q132 198 180 198 T272 182" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.3" strokeDasharray="4 4" />
          <path d="M110 196 Q145 208 180 208 T250 196" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.2" strokeDasharray="3 5" />
        </svg>
      );

    case 'smart-watch':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="sw-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EFF3F8" />
              <stop offset="100%" stopColor="#DFE5EE" />
            </linearGradient>
            <linearGradient id="sw-screen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#172542" />
              <stop offset="100%" stopColor="#070D19" />
            </linearGradient>
          </defs>
          <rect width="360" height="270" fill="url(#sw-bg)" />
          <ellipse cx="180" cy="236" rx="46" ry="7" fill="#0B162C" opacity="0.12" />
          <rect x="150" y="24" width="60" height="222" rx="12" fill={bodyMid} />
          <rect x="156" y="24" width="48" height="222" rx="8" fill={bodyDark} opacity="0.7" />
          <rect x="128" y="72" width="104" height="126" rx="26" fill="#94A3B8" stroke="#64748B" strokeWidth="1.5" />
          <rect x="132" y="76" width="96" height="118" rx="23" fill={bodyDark} />
          <rect x="138" y="82" width="84" height="106" rx="18" fill="url(#sw-screen)" />
          <rect x="232" y="106" width="8" height="24" rx="3" fill="#64748B" />
          <rect x="231" y="142" width="6" height="18" rx="2" fill="#475569" />
          <circle cx="180" cy="135" r="30" fill="none" stroke="#334155" strokeWidth="3.5" />
          <path d="M180 105 A 30 30 0 0 1 206 150" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="180" y1="135" x2="180" y2="114" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="180" y1="135" x2="196" y2="142" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="180" cy="135" r="3" fill={accent} />
        </svg>
      );

    case 'speaker':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="spk-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFF2F7" />
              <stop offset="100%" stopColor="#DFE5EE" />
            </linearGradient>
            <linearGradient id="spk-body" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#070E1C" />
              <stop offset="45%" stopColor={bodyMid} />
              <stop offset="100%" stopColor="#070E1C" />
            </linearGradient>
          </defs>
          <rect width="360" height="270" fill="url(#spk-bg)" />
          <ellipse cx="180" cy="230" rx="68" ry="10" fill="#0B162C" opacity="0.14" />
          <rect x="122" y="48" width="116" height="178" rx="18" fill="url(#spk-body)" />
          <ellipse cx="180" cy="54" rx="58" ry="11" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1" />
          <ellipse cx="180" cy="53" rx="36" ry="6" fill="#0B162C" />
          <circle cx="180" cy="53" r="3" fill={accent} />
          <line x1="134" y1="88" x2="226" y2="88" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.12" />
          <line x1="134" y1="106" x2="226" y2="106" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.12" />
          <line x1="134" y1="124" x2="226" y2="124" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.12" />
          <line x1="134" y1="142" x2="226" y2="142" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.12" />
          <line x1="134" y1="160" x2="226" y2="160" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.12" />
          <line x1="134" y1="178" x2="226" y2="178" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.12" />
          <line x1="134" y1="196" x2="226" y2="196" stroke="#FFFFFF" strokeWidth="0.6" opacity="0.12" />
          <rect x="172" y="210" width="16" height="3" rx="1.5" fill={accent} />
        </svg>
      );

    case 'soundbar':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="sb-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFF3F8" />
              <stop offset="100%" stopColor="#DEE4EE" />
            </linearGradient>
          </defs>
          <rect width="360" height="270" fill="url(#sb-bg)" />
          <rect x="38" y="154" width="284" height="10" rx="5" fill="#0B162C" opacity="0.12" />
          <rect x="38" y="116" width="284" height="36" rx="8" fill={bodyDark} />
          <rect x="44" y="116" width="272" height="8" rx="4" fill="#334155" />
          <rect x="150" y="120" width="60" height="2" rx="1" fill="#94A3B8" opacity="0.6" />
          <circle cx="88" cy="137" r="7" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <circle cx="122" cy="137" r="7" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <circle cx="180" cy="137" r="8" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <circle cx="238" cy="137" r="7" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <circle cx="272" cy="137" r="7" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <rect x="172" y="146" width="16" height="2.5" rx="1.25" fill={accent} />
        </svg>
      );

    case 'earbuds':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="eb-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EFF3F8" />
              <stop offset="100%" stopColor="#DEE4EE" />
            </linearGradient>
          </defs>
          <rect width="360" height="270" fill="url(#eb-bg)" />
          <ellipse cx="180" cy="212" rx="76" ry="9" fill="#0B162C" opacity="0.12" />
          <rect x="114" y="106" width="132" height="96" rx="34" fill={bodyDark} />
          <rect x="114" y="106" width="132" height="36" rx="18" fill={bodyMid} />
          <line x1="118" y1="138" x2="242" y2="138" stroke="#64748B" strokeWidth="1" />
          <circle cx="180" cy="156" r="2.5" fill={accent} />
          <circle cx="152" cy="96" r="20" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <circle cx="152" cy="96" r="9" fill="#94A3B8" />
          <circle cx="208" cy="96" r="20" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <circle cx="208" cy="96" r="9" fill="#94A3B8" />
        </svg>
      );

    case 'espresso-machine':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="esp-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFF3F8" />
              <stop offset="100%" stopColor="#E0E6EE" />
            </linearGradient>
          </defs>
          <rect width="360" height="270" fill="url(#esp-bg)" />
          <ellipse cx="180" cy="232" rx="86" ry="8" fill="#0B162C" opacity="0.13" />
          <rect x="108" y="46" width="144" height="176" rx="8" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="108" y="46" width="144" height="60" rx="8" fill={bodyDark} />
          <rect x="118" y="106" width="124" height="100" fill="#E2E8F0" />
          <circle cx="180" cy="76" r="14" fill="#1E293B" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="180" y1="76" x2="188" y2="69" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <rect x="134" y="106" width="44" height="24" rx="4" fill={bodyMid} />
          <rect x="178" y="114" width="66" height="8" rx="4" fill={bodyDark} />
          <path d="M138 176 H174 L170 202 H142 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
          <rect x="208" y="106" width="4" height="58" rx="2" fill="#475569" />
          <rect x="108" y="202" width="144" height="22" rx="3" fill={bodyDark} />
          <line x1="122" y1="206" x2="238" y2="206" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="6 4" />
        </svg>
      );

    case 'induction-oven':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="ov-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFF3F8" />
              <stop offset="100%" stopColor="#DEE5EE" />
            </linearGradient>
          </defs>
          <rect width="360" height="270" fill="url(#ov-bg)" />
          <ellipse cx="180" cy="224" rx="108" ry="8" fill="#0B162C" opacity="0.12" />
          <rect x="78" y="64" width="204" height="150" rx="8" fill={bodyDark} />
          <rect x="92" y="84" width="136" height="114" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <rect x="106" y="74" width="108" height="4" rx="2" fill="#CBD5E1" />
          <rect x="242" y="86" width="26" height="14" rx="2" fill="#0F172A" />
          <rect x="246" y="91" width="18" height="4" rx="1" fill={accent} />
          <circle cx="255" cy="126" r="10" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
          <circle cx="255" cy="164" r="10" fill="#334155" stroke="#94A3B8" strokeWidth="1" />
          <line x1="110" y1="158" x2="210" y2="158" stroke="#64748B" strokeWidth="1.5" />
        </svg>
      );

    case 'camera':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="cam-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EFF3F8" />
              <stop offset="100%" stopColor="#DCE3ED" />
            </linearGradient>
          </defs>
          <rect width="360" height="270" fill="url(#cam-bg)" />
          <ellipse cx="180" cy="218" rx="92" ry="9" fill="#0B162C" opacity="0.13" />
          <rect x="86" y="84" width="188" height="122" rx="12" fill={bodyDark} />
          <path d="M142 84 L158 58 H202 L218 84 Z" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="86" y="84" width="188" height="24" rx="8" fill="#CBD5E1" />
          <rect x="106" y="74" width="22" height="10" rx="2" fill="#475569" />
          <rect x="232" y="74" width="18" height="10" rx="2" fill="#475569" />
          <circle cx="180" cy="148" r="46" fill="#64748B" stroke="#CBD5E1" strokeWidth="2" />
          <circle cx="180" cy="148" r="36" fill="#0F172A" />
          <circle cx="180" cy="148" r="24" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <circle cx="180" cy="148" r="14" fill="#0B162C" />
          <circle cx="172" cy="140" r="5" fill={accent} opacity="0.55" />
          <circle cx="188" cy="156" r="2.5" fill="#FFFFFF" opacity="0.35" />
        </svg>
      );

    case 'gimbal-accessory':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="gm-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFF3F8" />
              <stop offset="100%" stopColor="#DCE3ED" />
            </linearGradient>
          </defs>
          <rect width="360" height="270" fill="url(#gm-bg)" />
          <ellipse cx="180" cy="238" rx="60" ry="7" fill="#0B162C" opacity="0.12" />
          <line x1="180" y1="196" x2="140" y2="236" stroke={bodyDark} strokeWidth="9" strokeLinecap="round" />
          <line x1="180" y1="196" x2="220" y2="236" stroke={bodyDark} strokeWidth="9" strokeLinecap="round" />
          <rect x="169" y="128" width="22" height="72" rx="6" fill={bodyMid} />
          <path d="M180 128 V100 H232 V62 H166" fill="none" stroke={bodyDark} strokeWidth="12" strokeLinejoin="round" />
          <rect x="136" y="48" width="58" height="36" rx="5" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="232" cy="100" r="10" fill={accent} />
          <circle cx="180" cy="148" r="4" fill={accent} />
        </svg>
      );

    case 'air-purifier':
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="ap-bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFF3F8" />
              <stop offset="100%" stopColor="#DFE5EE" />
            </linearGradient>
          </defs>
          <rect width="360" height="270" fill="url(#ap-bg)" />
          <ellipse cx="180" cy="236" rx="46" ry="7" fill="#0B162C" opacity="0.13" />
          <ellipse cx="180" cy="96" rx="34" ry="68" fill="none" stroke={bodyDark} strokeWidth="13" />
          <ellipse cx="180" cy="96" rx="28" ry="62" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="150" y="160" width="60" height="72" rx="14" fill={bodyDark} />
          <rect x="156" y="166" width="48" height="58" rx="10" fill="#1E293B" stroke="#475569" strokeWidth="1" strokeDasharray="3 4" />
          <circle cx="180" cy="176" r="6" fill="#0B162C" stroke={accent} strokeWidth="1.5" />
        </svg>
      );

    case 'tablet-dock':
    default:
      return (
        <svg viewBox="0 0 360 270" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="dk-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EFF3F8" />
              <stop offset="100%" stopColor="#DEE4EE" />
            </linearGradient>
          </defs>
          <rect width="360" height="270" fill="url(#dk-bg)" />
          <ellipse cx="180" cy="176" rx="112" ry="12" fill="#0B162C" opacity="0.12" />
          <rect x="74" y="114" width="212" height="50" rx="10" fill={bodyDark} />
          <rect x="74" y="114" width="212" height="10" rx="5" fill="#475569" />
          <rect x="94" y="136" width="26" height="14" rx="2" fill="#0F172A" stroke="#64748B" strokeWidth="1" />
          <rect x="132" y="138" width="14" height="8" rx="3" fill="#0F172A" stroke="#94A3B8" strokeWidth="1" />
          <rect x="154" y="138" width="14" height="8" rx="3" fill="#0F172A" stroke="#94A3B8" strokeWidth="1" />
          <circle cx="184" cy="142" r="4" fill="#0F172A" stroke="#94A3B8" strokeWidth="1" />
          <rect x="206" y="136" width="24" height="12" rx="2" fill="#0F172A" stroke="#64748B" strokeWidth="1" />
          <circle cx="256" cy="142" r="2.5" fill={accent} />
        </svg>
      );
  }
}

export function ProductVisual({
  image,
  illustration,
  alt,
  tone = 'navy',
  className = '',
  imgClassName = '',
}: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#ECEFF4] ${className}`}>
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECF0F6] ${className}`}>
      <HardwareIllustration kind={illustration || 'tablet-dock'} tone={tone} />
    </div>
  );
}
