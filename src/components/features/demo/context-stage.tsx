import { Check, Contact } from 'lucide-react';
export function ContextStage() {
  return (
    <div className="context-record">
      <span className="icon-box">
        <Contact size={24} />
      </span>
      <h3>
        A name is a start.
        <br />
        Context makes it personal.
      </h3>
      <label>
        Conversation notes
        <textarea defaultValue="Met at the Toronto design meetup. This contact is opening a new studio and we talked about a brand strategy session." />
      </label>
      <div className="sync-note">
        <Check size={16} />
        <span>
          Contact record ready
          <small>Keep in Dovvy or sync to Google Sheets.</small>
        </span>
      </div>
    </div>
  );
}
