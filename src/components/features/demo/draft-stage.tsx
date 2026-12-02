import { ShieldCheck, Mail } from 'lucide-react';
export function DraftStage() {
  return (
    <div className="email-draft">
      <div>
        <Mail size={20} />
        <strong>Your next conversation</strong>
        <span className="pill">Draft</span>
      </div>
      <p className="email-meta">
        To: Sample Contact &lt;contact@company.example&gt;
      </p>
      <p className="email-meta">
        Subject: Great meeting you at the design meetup
      </p>
      <div className="email-body">
        Hello,
        <br />
        <br />
        It was great chatting at the Toronto design meetup. I loved hearing
        about your plans for the new studio.
        <br />
        <br />
        I’d enjoy picking up our conversation about brand strategy. Would you be
        open to a quick coffee next week?
        <br />
        <br />
        Best,
        <br />
        Jamie
      </div>
      <span className="draft-control">
        <ShieldCheck size={15} />
        You review and send. Always.
      </span>
    </div>
  );
}
