const capabilities = [
  { value: "4 account types", label: "Personal, savings, business, invest" },
  { value: "Instant", label: "Transfers between your accounts" },
  { value: "Passkeys", label: "By default, not as an option" },
  { value: "Zero hidden fees", label: "What you see is the price" },
];

export function CapabilityRail() {
  return (
    <div className="shell">
      <dl className="home-rail__list">
        {capabilities.map((item) => (
          <div key={item.value} className="home-rail__item">
            <dt className="home-rail__value">{item.value}</dt>
            <dd className="home-rail__label">{item.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
