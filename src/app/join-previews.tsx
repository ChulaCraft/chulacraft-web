import { CopyButton } from "@/components/copy-button";
import { CUIcon, DiscordIcon, GoogleIcon, PixelIcon } from "@/components/icons";
import { ServerStatus } from "@/components/server-address-card";
import { MAX_MINECRAFT_ACCOUNTS } from "@/lib/registration";
import registerStyles from "./register/register.module.css";
import verifyStyles from "./verify/verify.module.css";
import panelStyles from "@/components/registration-panel.module.css";
import styles from "./home.module.css";

/** "How to join" shows each step as the real UI, drawn with the same classes
 *  as the page it comes from, so it never goes stale like a screenshot.
 *  Steps 1-3 are pictures of a page, so they can't be focused or clicked. */

function Preview({ children }: { children: React.ReactNode }) {
  return <div className={styles.preview} inert aria-hidden="true">{children}</div>;
}

export function SignInPreview() {
  return (
    <Preview>
      <div className="stack gap-14">
        <span className={`${registerStyles.provider} ${registerStyles.providerPrimary}`}>
          <span className={registerStyles.providerIcon}><DiscordIcon /></span>
          <span className={registerStyles.providerText}>
            <strong>Continue with Discord</strong>
            <span>New and returning players</span>
          </span>
          <span className={registerStyles.providerArrow}>→</span>
        </span>
        <div className={registerStyles.or}><span />or<span /></div>
        <span className={registerStyles.provider}>
          <span className={`${registerStyles.providerIcon} ${registerStyles.providerIconGoogle}`}><GoogleIcon size={24} /></span>
          <span className={registerStyles.providerText}>
            <strong>Sign in with Google</strong>
            <span>Only if you&apos;ve already linked one to your profile</span>
          </span>
          <span className={registerStyles.providerArrow}>→</span>
        </span>
      </div>
    </Preview>
  );
}

export function VerifyPreview() {
  return (
    <Preview>
      <div className={`panel ${verifyStyles.card}`}>
        <div className="stack gap-6">
          <p className={verifyStyles.label}>Accepted accounts</p>
          <div className={verifyStyles.chips}><span className="chip">@chula.ac.th</span><span className="chip">@student.chula.ac.th</span></div>
        </div>
        <div className="alert alert-warning">
          <PixelIcon name="lock" />
          <p className="alert-body"><strong className="tone-amber">Choose carefully.</strong> Your Chula account can&apos;t be changed later without an admin.</p>
        </div>
        <span className="btn btn-primary btn-lg"><CUIcon /> Verify with Chula Google</span>
      </div>
    </Preview>
  );
}

export function MinecraftPreview() {
  return (
    <Preview>
      <div className={`panel ${panelStyles.panel}`}>
        <div className={panelStyles.head}>
          <div className="stack gap-6">
            <p className={panelStyles.title}>Minecraft accounts</p>
            <div className={panelStyles.slots}>
              <div>{Array.from({ length: MAX_MINECRAFT_ACCOUNTS }, (_, i) => <span key={i} data-used={i === 0 || undefined} />)}</div>
              <span>1 of {MAX_MINECRAFT_ACCOUNTS} used</span>
            </div>
          </div>
          <span className="btn btn-sm btn-primary"><PixelIcon name="plus" />Add account</span>
        </div>
        <ul className={panelStyles.list}>
          <li>
            <div className={panelStyles.row}>
              {/* eslint-disable-next-line @next/next/no-img-element -- same skin service and markup as the real panel */}
              <img className={`pixel-4 ${panelStyles.skin}`} src="https://mc-heads.net/avatar/MHF_Steve/44" alt="" width={44} height={44} loading="lazy" />
              <div className={panelStyles.info}>
                <div className={panelStyles.nameLine}>
                  <p className={`mono ${panelStyles.name}`}>Steve</p>
                  <span className="badge badge-lavender pixel-4"><PixelIcon name="clock" />Pending</span>
                </div>
                <p className={panelStyles.noteText}>Waiting for the server to add it to the whitelist.</p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </Preview>
  );
}

/** The last step is the real thing: a live status badge and a working Copy button. */
export function JoinPreview({ address }: { address: string | null }) {
  return (
    <div className={`panel ${styles.joinCard}`}>
      <p className={styles.joinLabel}>Server address</p>
      <p className={`mono ${styles.joinAddress}`}>{address ?? "Coming soon"}</p>
      <p className={styles.joinNote}><PixelIcon name="info" className="tone-amber" /><span><strong>Java Edition only.</strong> Bedrock and console can&apos;t connect.</span></p>
      <div className={styles.joinActions}>
        <ServerStatus address={address} />
        {address && <CopyButton text={address} className="btn btn-outline" />}
      </div>
    </div>
  );
}
