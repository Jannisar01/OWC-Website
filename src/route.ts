/** "/smiles/" -> "smiles", "/" -> "" */
export const routeFromPath = (path: string) => path.replace(/^\/+|\/+$/g, "");
