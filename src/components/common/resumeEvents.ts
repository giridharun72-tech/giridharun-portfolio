export const RESUME_OPEN_EVENT = 'portfolio:open-resume';

export function openResumeModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(RESUME_OPEN_EVENT));
  }
}
