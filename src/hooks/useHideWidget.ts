import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { hideWidget } from "@/api/window";

export const useHideWidget = (): UseMutationResult<void, string, void> =>
  useMutation<void, string, void>({ mutationFn: hideWidget });
