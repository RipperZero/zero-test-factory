import { useCallback, useMemo, useState } from "react";
import type { FC, PropsWithChildren } from "react";

import { CounterContext, type CounterContextType } from "./CounterContext";

const CounterProviderInner: FC = () => {
  console.log("===CounterProviderInner render===");

  return <></>;
};


type CounterProviderProps = unknown;

const CounterProvider: FC<PropsWithChildren<CounterProviderProps>> = ({
  children,
}) => {
  // #region hooks start
  const [count, setCount] = useState(0);
  console.log("count ===>>>", count);
  // #endregion hooks end

  // #region useEffect functions start
  // #endregion useEffect functions end

  // #region logic functions start
  const add = useCallback(() => {
    setCount((prevCount) => prevCount + 1);
  }, []);
  // const add = () => {
  //   setCount((prevCount) => prevCount + 1);
  // };
  // #endregion logic functions end

  // #region render functions start
  const activeValues: Pick<NonNullable<CounterContextType>, "count"> = {
    count: count,
  };

  const stableValues = useMemo<
    Pick<NonNullable<CounterContextType>, "add">
  >(() => {
    return {
      add: add,
    };
  }, [add]);

  return (
    <CounterContext value={{ ...activeValues, ...stableValues }}>
      <CounterProviderInner />
      {children}
    </CounterContext>
  );
  // #endregion render functions end
};

export { CounterProvider };
