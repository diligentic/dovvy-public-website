export function BusinessCard({ back = false }: { back?: boolean }) {
  return (
    <div className={`business-card ${back ? 'back' : ''}`}>
      <div className="card-brand">
        <span className="card-monogram">n/</span>
        <span>
          EXAMPLE
          <br />
          <small>COMPANY</small>
        </span>
      </div>
      {back ? (
        <>
          <p>
            Thoughtful spaces.
            <br />
            Lasting impressions.
          </p>
          <span className="card-url">company.example</span>
        </>
      ) : (
        <>
          <h3>Sample Contact</h3>
          <p>Founder & Creative Director</p>
          <div className="card-contact">
            contact@company.example
            <br />
            +1 (416) 555-0142
            <br />
            Toronto, Ontario
          </div>
          <div className="card-qr" aria-label="Illustrative QR pattern" />
        </>
      )}
    </div>
  );
}
