import { ShieldCheck } from 'lucide-react';

export function ReviewStage() {
  return (
    <div className="review-record">
      <div className="record-title">
        <span className="avatar">SC</span>
        <div>
          <strong>Sample contact</strong>
          <small>Business card details</small>
        </div>
        <ShieldCheck size={20} />
      </div>
      <dl className="sample-details">
        {[
          ['Name', 'Sample Contact'],
          ['Company', 'Example Company'],
          ['Email', 'contact@company.example'],
          ['Phone', '+1 (416) 555-0142'],
        ].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="sample-caption">Example details for illustration</p>
    </div>
  );
}
