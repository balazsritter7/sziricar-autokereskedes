import { emailHref, isDeliverableEmail, isDialablePhone, phoneHref, site } from "@/config/site";

const linkClass = "inline-flex min-h-11 items-center text-paper underline decoration-metal/70 underline-offset-4";

export function PhoneLink({ className = linkClass }: { className?: string }) {
  return (
    <a className={className} href={phoneHref()} data-dialing={isDialablePhone() ? "true" : "false"}>
      {site.phoneDisplay}
    </a>
  );
}

export function EmailLink({ className = linkClass }: { className?: string }) {
  return (
    <a className={className} href={emailHref()} data-mailto={isDeliverableEmail() ? "true" : "false"}>
      {site.email}
    </a>
  );
}
