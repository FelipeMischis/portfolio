import { useEffect, useState } from "react";

export function useClock(): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id); // limpieza al desmontar el componente
  }, []);

  return now;
}