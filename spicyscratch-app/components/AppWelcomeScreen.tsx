import { loginIcon } from "@spicyscratch/spicyscratch/components/icons";
import { POINTER_EVENTS } from "@spicyscratch/common";
import { useI18n } from "@spicyscratch/spicyscratch/i18n";
import { WelcomeScreen } from "@spicyscratch/spicyscratch/index";
import React from "react";

import { isspicyscratchPlusSignedUser } from "../app_constants";

export const AppWelcomeScreen: React.FC<{
  onCollabDialogOpen: () => any;
  isCollabEnabled: boolean;
}> = React.memo((props) => {
  const { t } = useI18n();
  let headingContent;

  if (isspicyscratchPlusSignedUser) {
    headingContent = t("welcomeScreen.app.center_heading_plus")
      .replace(/spicyscratch\+/g, "Spicy Scratch Pro")
      .split(/(Spicy Scratch Pro)/)
      .map((bit, idx) => {
        if (bit === "Spicy Scratch Pro") {
          return (
            <a
              style={{ pointerEvents: POINTER_EVENTS.inheritFromUI }}
              href={`${
                import.meta.env.VITE_APP_PLUS_APP
              }?utm_source=spicyscratch&utm_medium=app&utm_content=welcomeScreenSignedInUser`}
              key={idx}
            >
              Spicy Scratch Pro
            </a>
          );
        }
        return bit;
      });
  } else {
    headingContent = "Welcome to Spicy Scratch";
  }

  return (
    <WelcomeScreen>
      <WelcomeScreen.Hints.MenuHint>
        {t("welcomeScreen.app.menuHint")}
      </WelcomeScreen.Hints.MenuHint>
      <WelcomeScreen.Hints.ToolbarHint />
      <WelcomeScreen.Hints.HelpHint />
      <WelcomeScreen.Center>
        <WelcomeScreen.Center.Logo />
        <WelcomeScreen.Center.Heading>
          {headingContent}
        </WelcomeScreen.Center.Heading>
        <WelcomeScreen.Center.Menu>
          <WelcomeScreen.Center.MenuItemLoadScene />
          <WelcomeScreen.Center.MenuItemHelp />
          {props.isCollabEnabled && (
            <WelcomeScreen.Center.MenuItemLiveCollaborationTrigger
              onSelect={() => props.onCollabDialogOpen()}
            />
          )}
          {!isspicyscratchPlusSignedUser && (
            <WelcomeScreen.Center.MenuItemLink
              href={`${
                import.meta.env.VITE_APP_PLUS_LP
              }/plus?utm_source=spicyscratch&utm_medium=app&utm_content=welcomeScreenGuest`}
              shortcut={null}
              icon={loginIcon}
            >
              Sign up
            </WelcomeScreen.Center.MenuItemLink>
          )}
        </WelcomeScreen.Center.Menu>
      </WelcomeScreen.Center>
    </WelcomeScreen>
  );
});
