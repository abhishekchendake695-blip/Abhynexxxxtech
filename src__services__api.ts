import { portfolio, services } from "../data/content";
import type { PortfolioProject, Service } from "../types";

/** Static content hooks. Same shape as before so pages need no loading or error handling. */
const ready = <T,>(data: T) => ({ data, loading: false, error: "", reload: () => {} });
export const useServices = () => ready<Service[]>(services);
export const usePortfolio = () => ready<PortfolioProject[]>(portfolio);
