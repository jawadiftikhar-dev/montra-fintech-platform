import { create } from "zustand";
import { budgets as seedBudgets, type Budget } from "@/data/budgets";
import { cards as seedCards, type MontraCard } from "@/data/cards";
import { notifications as seedNotifications } from "@/data/notifications";
import { transfers as seedTransfers, type Transfer } from "@/data/payments";

type BankState = {
  frozenCards: Record<string, boolean>;
  cardLimits: Record<string, number>;
  extraCards: MontraCard[];
  readNotifications: string[];
  budgets: Budget[];
  transfers: Transfer[];
  toggleCardFreeze: (id: string) => void;
  setCardLimit: (id: string, limit: number) => void;
  addCard: (card: MontraCard) => void;
  setNotificationRead: (id: string, read: boolean) => void;
  markAllNotificationsRead: () => void;
  addBudget: (budget: Budget) => void;
  removeBudget: (id: string) => void;
  updateBudgetLimit: (id: string, limit: number) => void;
  addTransfer: (transfer: Transfer) => void;
};

export const useBankStore = create<BankState>()((set) => ({
  frozenCards: Object.fromEntries(seedCards.map((card) => [card.id, card.frozen])),
  cardLimits: Object.fromEntries(seedCards.map((card) => [card.id, card.limit])),
  extraCards: [],
  readNotifications: seedNotifications.filter((n) => n.read).map((n) => n.id),
  budgets: seedBudgets,
  transfers: seedTransfers,
  toggleCardFreeze: (id) =>
    set((state) => ({
      frozenCards: { ...state.frozenCards, [id]: !state.frozenCards[id] },
    })),
  setCardLimit: (id, limit) =>
    set((state) => ({ cardLimits: { ...state.cardLimits, [id]: limit } })),
  addCard: (card) =>
    set((state) => ({
      extraCards: [card, ...state.extraCards],
      frozenCards: { ...state.frozenCards, [card.id]: false },
      cardLimits: { ...state.cardLimits, [card.id]: card.limit },
    })),
  setNotificationRead: (id, read) =>
    set((state) => ({
      readNotifications: read
        ? Array.from(new Set([...state.readNotifications, id]))
        : state.readNotifications.filter((item) => item !== id),
    })),
  markAllNotificationsRead: () =>
    set({ readNotifications: seedNotifications.map((n) => n.id) }),
  addBudget: (budget) =>
    set((state) => ({ budgets: [budget, ...state.budgets] })),
  removeBudget: (id) =>
    set((state) => ({ budgets: state.budgets.filter((budget) => budget.id !== id) })),
  updateBudgetLimit: (id, limit) =>
    set((state) => ({
      budgets: state.budgets.map((budget) =>
        budget.id === id ? { ...budget, limit } : budget,
      ),
    })),
  addTransfer: (transfer) =>
    set((state) => ({ transfers: [transfer, ...state.transfers] })),
}));
