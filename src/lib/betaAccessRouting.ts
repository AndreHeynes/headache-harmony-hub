// Public visitors bypass access validation, but incoming tester links must not.
export function shouldValidateBetaAccess(isPublic: boolean, search: string): boolean {
  return !isPublic || Boolean(new URLSearchParams(search).get("token"));
}