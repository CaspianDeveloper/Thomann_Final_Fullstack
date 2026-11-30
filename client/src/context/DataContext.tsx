/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext , useEffect, useState , type Dispatch , type ReactNode , type SetStateAction } from "react";
import { getCountriesThomman , type LegacyItem } from "../services/ThommanServices";
import { getAllProducts } from "../services/ProductServices";
import type { LegacyProduct } from "../types/api";

interface DataContextValue {
  products: LegacyProduct[];
  countries: LegacyItem[];
  error: Error | null;
  loader: boolean;
  setProducts: Dispatch<SetStateAction<LegacyProduct[]>>;
};


const ThommanData = createContext<DataContextValue | undefined>(undefined);

export function useThomman(): DataContextValue {
  const ctx = useContext(ThommanData);
  if (!ctx) throw new Error("useThomman must be used inside <DataContext>");
  return ctx;
};

function DataContext({ children }: { children: ReactNode }) {

    const [products, setProducts] = useState<LegacyProduct[]>([]); 
    const [countries , setCountries] = useState<LegacyItem[]>([]);
    const [error, setError] = useState<Error | null>(null);
    const [loader, setLoader] = useState(true);

  
    useEffect(() => {
      getAllProducts()
      .then(item => setProducts(item))
      .catch((err: unknown) => setError(err instanceof Error ? err : new Error("Could not load products.")))
      .finally(() => setLoader(false));

      getCountriesThomman()
      .then((items) => setCountries(items ?? []))
      .catch((err: unknown) => console.error(err))
    }, []);

  const obj: DataContextValue = {
    products,
    countries,
    error,
    loader,
    setProducts
    };

  return (
    <>
        <ThommanData.Provider value={obj}>
              {children}
        </ThommanData.Provider>
    </>
  )
};

export default DataContext;
