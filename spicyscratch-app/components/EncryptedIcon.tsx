import { Tooltip } from "@spicyscratch/spicyscratch/components/Tooltip";
import { shield } from "@spicyscratch/spicyscratch/components/icons";
import { useI18n } from "@spicyscratch/spicyscratch/i18n";

export const EncryptedIcon = () => {
  const { t } = useI18n();

  return (
    <a
      className="encrypted-icon tooltip"
      href="https://plus.spicyscratch.com/blog/end-to-end-encryption"
      target="_blank"
      rel="noopener"
      aria-label={t("encrypted.link")}
    >
      <Tooltip label={t("encrypted.tooltip")} long={true}>
        {shield}
      </Tooltip>
    </a>
  );
};
