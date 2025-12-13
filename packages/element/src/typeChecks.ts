import { ROUNDNESS, assertNever } from "@spicyscratch/common";

import { pointsEqual } from "@spicyscratch/math";

import type { ElementOrToolType } from "@spicyscratch/spicyscratch/types";

import type { MarkNonNullable } from "@spicyscratch/common/utility-types";

import type { Bounds } from "./bounds";
import type {
  spicyscratchElement,
  spicyscratchTextElement,
  spicyscratchEmbeddableElement,
  spicyscratchLinearElement,
  spicyscratchBindableElement,
  spicyscratchFreeDrawElement,
  InitializedspicyscratchImageElement,
  spicyscratchImageElement,
  spicyscratchTextElementWithContainer,
  spicyscratchTextContainer,
  spicyscratchFrameElement,
  RoundnessType,
  spicyscratchFrameLikeElement,
  spicyscratchElementType,
  spicyscratchIframeElement,
  spicyscratchIframeLikeElement,
  spicyscratchMagicFrameElement,
  spicyscratchArrowElement,
  spicyscratchElbowArrowElement,
  spicyscratchLineElement,
  spicyscratchFlowchartNodeElement,
  spicyscratchLinearElementSubType,
} from "./types";

export const isInitializedImageElement = (
  element: spicyscratchElement | null,
): element is InitializedspicyscratchImageElement => {
  return !!element && element.type === "image" && !!element.fileId;
};

export const isImageElement = (
  element: spicyscratchElement | null,
): element is spicyscratchImageElement => {
  return !!element && element.type === "image";
};

export const isEmbeddableElement = (
  element: spicyscratchElement | null | undefined,
): element is spicyscratchEmbeddableElement => {
  return !!element && element.type === "embeddable";
};

export const isIframeElement = (
  element: spicyscratchElement | null,
): element is spicyscratchIframeElement => {
  return !!element && element.type === "iframe";
};

export const isIframeLikeElement = (
  element: spicyscratchElement | null,
): element is spicyscratchIframeLikeElement => {
  return (
    !!element && (element.type === "iframe" || element.type === "embeddable")
  );
};

export const isTextElement = (
  element: spicyscratchElement | null,
): element is spicyscratchTextElement => {
  return element != null && element.type === "text";
};

export const isFrameElement = (
  element: spicyscratchElement | null,
): element is spicyscratchFrameElement => {
  return element != null && element.type === "frame";
};

export const isMagicFrameElement = (
  element: spicyscratchElement | null,
): element is spicyscratchMagicFrameElement => {
  return element != null && element.type === "magicframe";
};

export const isFrameLikeElement = (
  element: spicyscratchElement | null,
): element is spicyscratchFrameLikeElement => {
  return (
    element != null &&
    (element.type === "frame" || element.type === "magicframe")
  );
};

export const isFreeDrawElement = (
  element?: spicyscratchElement | null,
): element is spicyscratchFreeDrawElement => {
  return element != null && isFreeDrawElementType(element.type);
};

export const isFreeDrawElementType = (
  elementType: spicyscratchElementType,
): boolean => {
  return elementType === "freedraw";
};

export const isLinearElement = (
  element?: spicyscratchElement | null,
): element is spicyscratchLinearElement => {
  return element != null && isLinearElementType(element.type);
};

export const isLineElement = (
  element?: spicyscratchElement | null,
): element is spicyscratchLineElement => {
  return element != null && element.type === "line";
};

export const isArrowElement = (
  element?: spicyscratchElement | null,
): element is spicyscratchArrowElement => {
  return element != null && element.type === "arrow";
};

export const isElbowArrow = (
  element?: spicyscratchElement,
): element is spicyscratchElbowArrowElement => {
  return isArrowElement(element) && element.elbowed;
};

/**
 * sharp or curved arrow, but not elbow
 */
export const isSimpleArrow = (
  element?: spicyscratchElement,
): element is spicyscratchArrowElement => {
  return isArrowElement(element) && !element.elbowed;
};

export const isSharpArrow = (
  element?: spicyscratchElement,
): element is spicyscratchArrowElement => {
  return isArrowElement(element) && !element.elbowed && !element.roundness;
};

export const isCurvedArrow = (
  element?: spicyscratchElement,
): element is spicyscratchArrowElement => {
  return (
    isArrowElement(element) && !element.elbowed && element.roundness !== null
  );
};

export const isLinearElementType = (
  elementType: ElementOrToolType,
): boolean => {
  return (
    elementType === "arrow" || elementType === "line" // || elementType === "freedraw"
  );
};

export const isBindingElement = (
  element?: spicyscratchElement | null,
  includeLocked = true,
): element is spicyscratchArrowElement => {
  return (
    element != null &&
    (!element.locked || includeLocked === true) &&
    isBindingElementType(element.type)
  );
};

export const isBindingElementType = (
  elementType: ElementOrToolType,
): boolean => {
  return elementType === "arrow";
};

export const isBindableElement = (
  element: spicyscratchElement | null | undefined,
  includeLocked = true,
): element is spicyscratchBindableElement => {
  return (
    element != null &&
    (!element.locked || includeLocked === true) &&
    (element.type === "rectangle" ||
      element.type === "diamond" ||
      element.type === "ellipse" ||
      element.type === "image" ||
      element.type === "iframe" ||
      element.type === "embeddable" ||
      element.type === "frame" ||
      element.type === "magicframe" ||
      (element.type === "text" && !element.containerId))
  );
};

export const isRectanguloidElement = (
  element?: spicyscratchElement | null,
): element is spicyscratchBindableElement => {
  return (
    element != null &&
    (element.type === "rectangle" ||
      element.type === "diamond" ||
      element.type === "image" ||
      element.type === "iframe" ||
      element.type === "embeddable" ||
      element.type === "frame" ||
      element.type === "magicframe" ||
      (element.type === "text" && !element.containerId))
  );
};

// TODO: Remove this when proper distance calculation is introduced
// @see binding.ts:distanceToBindableElement()
export const isRectangularElement = (
  element?: spicyscratchElement | null,
): element is spicyscratchBindableElement => {
  return (
    element != null &&
    (element.type === "rectangle" ||
      element.type === "image" ||
      element.type === "text" ||
      element.type === "iframe" ||
      element.type === "embeddable" ||
      element.type === "frame" ||
      element.type === "magicframe" ||
      element.type === "freedraw")
  );
};

export const isTextBindableContainer = (
  element: spicyscratchElement | null,
  includeLocked = true,
): element is spicyscratchTextContainer => {
  return (
    element != null &&
    (!element.locked || includeLocked === true) &&
    (element.type === "rectangle" ||
      element.type === "diamond" ||
      element.type === "ellipse" ||
      isArrowElement(element))
  );
};

export const isspicyscratchElement = (
  element: any,
): element is spicyscratchElement => {
  const type: spicyscratchElementType | undefined = element?.type;
  if (!type) {
    return false;
  }
  switch (type) {
    case "text":
    case "diamond":
    case "rectangle":
    case "iframe":
    case "embeddable":
    case "ellipse":
    case "arrow":
    case "freedraw":
    case "line":
    case "frame":
    case "magicframe":
    case "image":
    case "selection": {
      return true;
    }
    default: {
      assertNever(type, null);
      return false;
    }
  }
};

export const isFlowchartNodeElement = (
  element: spicyscratchElement,
): element is spicyscratchFlowchartNodeElement => {
  return (
    element.type === "rectangle" ||
    element.type === "ellipse" ||
    element.type === "diamond"
  );
};

export const hasBoundTextElement = (
  element: spicyscratchElement | null,
): element is MarkNonNullable<spicyscratchBindableElement, "boundElements"> => {
  return (
    isTextBindableContainer(element) &&
    !!element.boundElements?.some(({ type }) => type === "text")
  );
};

export const isBoundToContainer = (
  element: spicyscratchElement | null,
): element is spicyscratchTextElementWithContainer => {
  return (
    element !== null &&
    "containerId" in element &&
    element.containerId !== null &&
    isTextElement(element)
  );
};

export const isArrowBoundToElement = (element: spicyscratchArrowElement) => {
  return !!element.startBinding || !!element.endBinding;
};

export const isUsingAdaptiveRadius = (type: string) =>
  type === "rectangle" ||
  type === "embeddable" ||
  type === "iframe" ||
  type === "image";

export const isUsingProportionalRadius = (type: string) =>
  type === "line" || type === "arrow" || type === "diamond";

export const canApplyRoundnessTypeToElement = (
  roundnessType: RoundnessType,
  element: spicyscratchElement,
) => {
  if (
    (roundnessType === ROUNDNESS.ADAPTIVE_RADIUS ||
      // if legacy roundness, it can be applied to elements that currently
      // use adaptive radius
      roundnessType === ROUNDNESS.LEGACY) &&
    isUsingAdaptiveRadius(element.type)
  ) {
    return true;
  }
  if (
    roundnessType === ROUNDNESS.PROPORTIONAL_RADIUS &&
    isUsingProportionalRadius(element.type)
  ) {
    return true;
  }

  return false;
};

export const getDefaultRoundnessTypeForElement = (
  element: spicyscratchElement,
) => {
  if (isUsingProportionalRadius(element.type)) {
    return {
      type: ROUNDNESS.PROPORTIONAL_RADIUS,
    };
  }

  if (isUsingAdaptiveRadius(element.type)) {
    return {
      type: ROUNDNESS.ADAPTIVE_RADIUS,
    };
  }

  return null;
};

// TODO: Move this to @spicyscratch/math
export const isBounds = (box: unknown): box is Bounds =>
  Array.isArray(box) &&
  box.length === 4 &&
  typeof box[0] === "number" &&
  typeof box[1] === "number" &&
  typeof box[2] === "number" &&
  typeof box[3] === "number";

export const getLinearElementSubType = (
  element: spicyscratchLinearElement,
): spicyscratchLinearElementSubType => {
  if (isSharpArrow(element)) {
    return "sharpArrow";
  }
  if (isCurvedArrow(element)) {
    return "curvedArrow";
  }
  if (isElbowArrow(element)) {
    return "elbowArrow";
  }
  return "line";
};

/**
 * Checks if current element points meet all the conditions for polygon=true
 * (this isn't a element type check, for that use isLineElement).
 *
 * If you want to check if points *can* be turned into a polygon, use
 *  canBecomePolygon(points).
 */
export const isValidPolygon = (
  points: spicyscratchLineElement["points"],
): boolean => {
  return points.length > 3 && pointsEqual(points[0], points[points.length - 1]);
};

export const canBecomePolygon = (
  points: spicyscratchLineElement["points"],
): boolean => {
  return (
    points.length > 3 ||
    // 3-point polygons can't have all points in a single line
    (points.length === 3 && !pointsEqual(points[0], points[points.length - 1]))
  );
};
