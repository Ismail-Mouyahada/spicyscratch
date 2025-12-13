import React from "react";
import { uploadBytes, ref } from "firebase/storage";
import { nanoid } from "nanoid";

import { trackEvent } from "@spicyscratch/spicyscratch/analytics";
import { Card } from "@spicyscratch/spicyscratch/components/Card";
import { SpicyScratchLogo } from "@spicyscratch/spicyscratch/components/SpicyScratchLogo";
import { ToolButton } from "@spicyscratch/spicyscratch/components/ToolButton";
import { MIME_TYPES, getFrame } from "@spicyscratch/common";
import {
  encryptData,
  generateEncryptionKey,
} from "@spicyscratch/spicyscratch/data/encryption";
import { serializeAsJSON } from "@spicyscratch/spicyscratch/data/json";
import { isInitializedImageElement } from "@spicyscratch/element";
import { useI18n } from "@spicyscratch/spicyscratch/i18n";

import type {
  FileId,
  NonDeletedspicyscratchElement,
} from "@spicyscratch/element/types";
import type {
  AppState,
  BinaryFileData,
  BinaryFiles,
} from "@spicyscratch/spicyscratch/types";

import { FILE_UPLOAD_MAX_BYTES } from "../app_constants";
import { encodeFilesForUpload } from "../data/FileManager";
import { loadFirebaseStorage, saveFilesToFirebase } from "../data/firebase";

export const exportToSpicyScratchPro = async (
  elements: readonly NonDeletedspicyscratchElement[],
  appState: Partial<AppState>,
  files: BinaryFiles,
  name: string,
) => {
  const storage = await loadFirebaseStorage();

  const id = `${nanoid(12)}`;

  const encryptionKey = (await generateEncryptionKey())!;
  const encryptedData = await encryptData(
    encryptionKey,
    serializeAsJSON(elements, appState, files, "database"),
  );

  const blob = new Blob(
    [encryptedData.iv, new Uint8Array(encryptedData.encryptedBuffer)],
    {
      type: MIME_TYPES.binary,
    },
  );

  const storageRef = ref(storage, `/migrations/scenes/${id}`);
  await uploadBytes(storageRef, blob, {
    customMetadata: {
      data: JSON.stringify({ version: 2, name }),
      created: Date.now().toString(),
    },
  });

  const filesMap = new Map<FileId, BinaryFileData>();
  for (const element of elements) {
    if (isInitializedImageElement(element) && files[element.fileId]) {
      filesMap.set(element.fileId, files[element.fileId]);
    }
  }

  if (filesMap.size) {
    const filesToUpload = await encodeFilesForUpload({
      files: filesMap,
      encryptionKey,
      maxBytes: FILE_UPLOAD_MAX_BYTES,
    });

    await saveFilesToFirebase({
      prefix: `/migrations/files/scenes/${id}`,
      files: filesToUpload,
    });
  }

  window.open(
    `${
      import.meta.env.VITE_APP_PLUS_APP
    }/import?spicyscratch=${id},${encryptionKey}`,
  );
};

export const ExportToSpicyScratchPro: React.FC<{
  elements: readonly NonDeletedspicyscratchElement[];
  appState: Partial<AppState>;
  files: BinaryFiles;
  name: string;
  onError: (error: Error) => void;
  onSuccess: () => void;
}> = ({ elements, appState, files, name, onError, onSuccess }) => {
  const { t } = useI18n();
  return (
    <Card color="primary">
      <div className="Card-icon">
        <SpicyScratchLogo
          style={{
            [`--color-logo-icon` as any]: "#fff",
            width: "2.8rem",
            height: "2.8rem",
          }}
        />
      </div>
      <h2>Spicy Scratch Pro</h2>
      <div className="Card-details">
        {t("exportDialog.spicyscratchplus_description")}
      </div>
      <ToolButton
        className="Card-button"
        type="button"
        title={t("exportDialog.spicyscratchplus_button")}
        aria-label={t("exportDialog.spicyscratchplus_button")}
        showAriaLabel={true}
        onClick={async () => {
          try {
            trackEvent("export", "eplus", `ui (${getFrame()})`);
            await exportToSpicyScratchPro(elements, appState, files, name);
            onSuccess();
          } catch (error: any) {
            console.error(error);
            if (error.name !== "AbortError") {
              onError(new Error(t("exportDialog.spicyscratchplus_exportError")));
            }
          }
        }}
      />
    </Card>
  );
};
