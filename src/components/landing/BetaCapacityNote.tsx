import { useBetaCapacity } from "@/hooks/useBetaCapacity";

/** Shows how many of the 70 beta places are filled. Silent while the count is unavailable. */
export const BetaCapacityNote = () => {
  const { filled, limit, loading } = useBetaCapacity();
  if (loading || filled === null) return null;

  return (
    <p className="text-center text-sm text-muted-foreground" role="status">
      {filled >= limit
        ? `All ${limit} places are taken.`
        : `${filled} of ${limit} places filled.`}
    </p>
  );
};
