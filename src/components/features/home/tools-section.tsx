import { Mail, FileSpreadsheet, Download } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
export function ToolsSection() {
  return (
    <section className="tools-strip">
      <Reveal className="container">
        <span>
          New connections.
          <br />
          <b>Familiar tools.</b>
        </span>
        <div>
          <Mail />
          Gmail
        </div>
        <div>
          <FileSpreadsheet />
          Google Sheets
        </div>
        <div>
          <Download />
          CSV & Excel
        </div>
        <div>
          <MonitorIcon />
          Browser & PWA
        </div>
      </Reveal>
    </section>
  );
}
function MonitorIcon() {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8m-4-4v4" />
    </svg>
  );
}
