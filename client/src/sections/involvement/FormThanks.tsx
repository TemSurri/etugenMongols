import { useEffect, useRef } from "react";
import type { Lang } from "../../context/language";
import { siteMedia } from "../../media/siteMedia";

type Props = { lang: Lang; message: string; onAnother?: () => void };

export default function FormThanks({ lang, message, onAnother }: Props) {
  const confirmation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    confirmation.current?.focus();
  }, []);

  return (
    <div ref={confirmation} tabIndex={-1} role="status"
      className="col-start-1 row-start-1 self-center py-6 text-center outline-none">
      <img src={siteMedia.logo} alt="Etugen Mongols" width={72} height={72} className="mx-auto size-18 object-contain" />
      <h3 className="involvement-subtitle mt-4">{lang === "mn" ? "Баярлалаа!" : "Thank you!"}</h3>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#505a44]">{message}</p>
      {onAnother && (
        <button type="button" onClick={onAnother} className="mt-4 py-2 text-sm font-semibold underline decoration-[#b79c64] underline-offset-4">
          {lang === "mn" ? "Дахин зурвас илгээх" : "Send another message"}
        </button>
      )}
    </div>
  );
}
