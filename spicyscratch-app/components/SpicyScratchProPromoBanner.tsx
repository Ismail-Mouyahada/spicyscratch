export const spicyscratchPlusPromoBanner = ({
  isSignedIn,
}: {
  isSignedIn: boolean;
}) => {
  return (
    <a
      href={
        isSignedIn
          ? import.meta.env.VITE_APP_PLUS_APP
          : `${
              import.meta.env.VITE_APP_PLUS_LP
            }/plus?utm_source=spicyscratch&utm_medium=app&utm_content=guestBanner#spicyscratch-redirect`
      }
      target="_blank"
      rel="noopener"
      className="plus-banner"
    >
      Spicy Scratch Pro
    </a>
  );
};
