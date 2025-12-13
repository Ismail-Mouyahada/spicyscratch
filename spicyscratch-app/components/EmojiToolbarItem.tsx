import React from "react";
import DropdownMenu from "@spicyscratch/spicyscratch/components/dropdownMenu/DropdownMenu";
import { useTunnels } from "@spicyscratch/spicyscratch/context/tunnels";
import { t } from "@spicyscratch/spicyscratch/i18n";

import type { spicyscratchImperativeAPI } from "@spicyscratch/spicyscratch/types";

interface EmojiToolbarItemProps {
  spicyscratchAPI: spicyscratchImperativeAPI | null;
  onOpenEmojiPicker: () => void;
}

export const EmojiToolbarItem: React.FC<EmojiToolbarItemProps> = ({
  spicyscratchAPI,
  onOpenEmojiPicker,
}) => {
  const { EmojiPickerTunnel } = useTunnels();

  if (!spicyscratchAPI) {
    return null;
  }

  return (
    <EmojiPickerTunnel.In>
      <DropdownMenu.Item
        onSelect={onOpenEmojiPicker}
        data-testid="toolbar-emoji"
      >
        😀 {t("toolBar.emoji")}
      </DropdownMenu.Item>
    </EmojiPickerTunnel.In>
  );
};
