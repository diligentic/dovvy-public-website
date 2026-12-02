import { ShieldCheck, Check } from 'lucide-react';
export function ReviewStage() {
  return (
    <div className="review-record">
      <div className="record-title">
        <span className="avatar">SC</span>
        <div>
          <strong>Review contact</strong>
          <small>Check the details before saving</small>
        </div>
        <ShieldCheck size={20} />
      </div>
      {[
        ['Name', 'Sample Contact'],
        ['Company', 'Example Company'],
        ['Email', 'contact@company.example'],
        ['Phone', '+1 (416) 555-0142'],
      ].map(([label, value]) => (
        <label key={label}>
          {label}
          <input defaultValue={value} />
        </label>
      ))}
      <span className="small">
        <Check size={13} /> Editable sample · nothing is saved
      </span>
    </div>
  );
}
