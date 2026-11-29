import { CopyButton } from './copy-button'

/** Copies the address, for readers whose machine has no mail app behind mailto:. */
export function CopyEmail({ email }: { email: string }) {
  return <CopyButton text={email} label="Copy email" />
}
