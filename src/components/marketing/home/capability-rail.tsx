const capabilities = [
  { value: "4 account types", label: "Personal, savings, business, invest" },
  { value: "Instant", label: "Transfers between your accounts" },
  { value: "Passkeys", label: "By default, not as an option" },
  { value: "$0 hidden fees", label: "What you see is the price" },
];

export function CapabilityRail() {
  return (
    <div className="shell">
      <dl className="grid grid-cols-2 border-y border-line md:grid-cols-4 md:divide-x md:divide-line">
        {capabilities.map((item, index) => (
          <div
            key={item.value}
            className={`flex flex-col gap-1.5 py-5 md:px-6 ${
              index % 2 === 1 ? "pl-5 md:pl-6" : ""
            } ${index > 1 ? "border-t border-line md:border-t-0" : ""} ${
              index === 0 ? "md:pl-0" : ""
            }`}
          >
            <dt className="font-display text-[0.9375rem] font-semibold tracking-tight text-ink">
              {item.value}
            </dt>
            <dd className="text-xs leading-relaxed text-muted">{item.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
