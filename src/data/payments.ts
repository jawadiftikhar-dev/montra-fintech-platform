export type Recipient = {
  id: string;
  name: string;
  detail: string;
  bank: string;
  favorite: boolean;
};

export type Transfer = {
  id: string;
  recipientId: string;
  amount: number;
  date: string;
  status: "completed" | "processing" | "scheduled";
  note: string;
};

export const recipients: Recipient[] = [
  { id: "rcp-1", name: "Maya Chen", detail: "maya@fieldnote.co", bank: "MONTRA", favorite: true },
  { id: "rcp-2", name: "Halcyon Studio", detail: "billing@halcyon.studio", bank: "First Meridian", favorite: true },
  { id: "rcp-3", name: "Noah Williams", detail: "noah.w@gmail.com", bank: "Northline Bank", favorite: false },
  { id: "rcp-4", name: "Aurelle Home", detail: "accounts@aurelle.home", bank: "MONTRA", favorite: false },
  { id: "rcp-5", name: "Priya Raman", detail: "priya@raman.design", bank: "Crescent Credit Union", favorite: false },
];

export const transfers: Transfer[] = [
  { id: "trf-1", recipientId: "rcp-2", amount: 518000, date: "2026-12-08", status: "completed", note: "INV-0231 · Brand system" },
  { id: "trf-2", recipientId: "rcp-1", amount: 117600, date: "2026-12-06", status: "completed", note: "Studio rent share" },
  { id: "trf-3", recipientId: "rcp-5", amount: 274400, date: "2026-12-05", status: "processing", note: "December retainer" },
  { id: "trf-4", recipientId: "rcp-3", amount: 33600, date: "2026-12-03", status: "completed", note: "Dinner split" },
  { id: "trf-5", recipientId: "rcp-4", amount: 235760, date: "2026-12-01", status: "completed", note: "Furniture balance" },
  { id: "trf-6", recipientId: "rcp-2", amount: 179200, date: "2026-12-12", status: "scheduled", note: "Retainer · December" },
];
