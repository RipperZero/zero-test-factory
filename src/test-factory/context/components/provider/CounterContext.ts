import { createContext } from "react";

type CounterContextType = {
  count: number;
  add: () => void;
};

const CounterContext = createContext<CounterContextType | null>(null);

export type { CounterContextType };
export { CounterContext };
