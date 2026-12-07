export const Switch = ({ checked, onChange, label, sub, disabled }) => (
  <div className="d-flex justify-content-between align-items-center py-3 border-bottom gap-3">
    <div><strong>{label}</strong>{sub && <div className="small text-secondary">{sub}</div>}</div>
    <div className="form-check form-switch m-0">
      <input className="form-check-input" type="checkbox" role="switch" aria-label={label} checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
    </div>
  </div>
);
