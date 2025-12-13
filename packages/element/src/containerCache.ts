import type { spicyscratchTextContainer } from "./types";

export const originalContainerCache: {
  [id: spicyscratchTextContainer["id"]]:
    | {
        height: spicyscratchTextContainer["height"];
      }
    | undefined;
} = {};

export const updateOriginalContainerCache = (
  id: spicyscratchTextContainer["id"],
  height: spicyscratchTextContainer["height"],
) => {
  const data =
    originalContainerCache[id] || (originalContainerCache[id] = { height });
  data.height = height;
  return data;
};

export const resetOriginalContainerCache = (
  id: spicyscratchTextContainer["id"],
) => {
  if (originalContainerCache[id]) {
    delete originalContainerCache[id];
  }
};

export const getOriginalContainerHeightFromCache = (
  id: spicyscratchTextContainer["id"],
) => {
  return originalContainerCache[id]?.height ?? null;
};
