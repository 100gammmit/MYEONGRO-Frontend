import styles from "./link-share.module.css";
import type { ShareFeedback } from "./use-link-share";

export const linkShareStyles = styles;

export function ShareIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  );
}

/** The alert under the button after the share sheet or the clipboard failed. */
export function ShareFailure({ feedback }: { feedback: ShareFeedback }) {
  if (feedback === "share-error") return <p className="form-error" role="alert">공유창을 열지 못했어요. 링크를 복사해 공유할 수 있어요.</p>;
  if (feedback === "copy-error") return <p className="form-error" role="alert">자동으로 복사하지 못했어요. 아래 링크를 직접 복사해 주세요.</p>;
  return null;
}

/** A copy button and the selectable link, shown once sharing failed. */
export function ShareManualLink({ url, working, onCopy }: { url: string; working: boolean; onCopy: () => void }) {
  return (
    <div className={styles.shareManual}>
      <button className="secondary-button full-button" aria-disabled={working || undefined} onClick={onCopy} type="button">
        링크 복사
      </button>
      <label className="field">
        공유 링크
        <input type="text" value={url} readOnly onFocus={(event) => event.currentTarget.select()} />
      </label>
    </div>
  );
}
