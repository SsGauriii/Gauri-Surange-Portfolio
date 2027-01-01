import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE, RESUME_URL } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="resume-overlay fixed inset-0 z-[99990] bg-[#1B2432]/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${PROFILE.fullName} Resume`}
      onClick={onClose}
    >
      <div
        className="resume-modal w-full max-w-[920px] h-[88vh] rounded-[24px] bg-white shadow-2xl border border-[rgba(27,36,50,0.1)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 sm:px-6 py-4 border-b border-[rgba(27,36,50,0.08)] flex flex-wrap items-center justify-between gap-3 bg-[#F5F8FC]">
          <div>
            <h2 className="font-['Space_Grotesk'] text-[18px] font-bold text-[#1B2432]">
              {PROFILE.fullName} — Resume
            </h2>
            <p className="text-[12.5px] text-[#5B6A82]">PDF Preview · Verified Resume</p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[rgba(27,36,50,0.14)] bg-white text-[13px] font-semibold text-[#1B2432] hover:bg-[#B0D0E8]/35 transition-colors"
            >
              <ExternalLink size={14} />
              <span>Open</span>
            </a>
            <a
              href={RESUME_URL}
              download="Gauri_Surange_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFC4A3] text-[13px] font-bold text-[#1B2432] hover:opacity-90 transition-opacity"
            >
              <Download size={14} />
              <span>Download</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full text-[#3C4A60] hover:bg-[rgba(27,36,50,0.08)] cursor-pointer"
              aria-label="Close resume modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#F3F8FC] relative">
          <iframe
            src={RESUME_URL}
            title={`${PROFILE.fullName} Resume PDF`}
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
