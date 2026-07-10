import { create } from "zustand";

export type ClientDetails = {
  name: string;
  phone: string;
  email: string;
  comment: string;
};

type BookingState = {
  open: boolean;
  step: number;
  serviceId: string | null;
  dateISO: string | null;
  time: string | null;
  client: ClientDetails;
  payAtCourt: boolean;
  successNumber: string | null;
  openBooking: () => void;
  closeBooking: () => void;
  setStep: (step: number) => void;
  selectService: (serviceId: string) => void;
  selectDate: (dateISO: string) => void;
  selectTime: (time: string) => void;
  setClient: (client: ClientDetails) => void;
  setPayAtCourt: (payAtCourt: boolean) => void;
  setSuccessNumber: (successNumber: string) => void;
  reset: () => void;
};

const emptyClient: ClientDetails = {
  name: "",
  phone: "",
  email: "",
  comment: ""
};

export const useBookingStore = create<BookingState>((set) => ({
  open: false,
  step: 0,
  serviceId: null,
  dateISO: null,
  time: null,
  client: emptyClient,
  payAtCourt: false,
  successNumber: null,
  openBooking: () => set({ open: true }),
  closeBooking: () => set({ open: false }),
  setStep: (step) => set({ step }),
  selectService: (serviceId) => set({ serviceId }),
  selectDate: (dateISO) => set({ dateISO, time: null }),
  selectTime: (time) => set({ time }),
  setClient: (client) => set({ client }),
  setPayAtCourt: (payAtCourt) => set({ payAtCourt }),
  setSuccessNumber: (successNumber) => set({ successNumber }),
  reset: () =>
    set({
      step: 0,
      serviceId: null,
      dateISO: null,
      time: null,
      client: emptyClient,
      payAtCourt: false,
      successNumber: null
    })
}));
