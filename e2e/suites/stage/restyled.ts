import { makeSettle, makeStable } from "../../support/settle.ts";
import type { Payload, SuiteContext } from "../../types.ts";

type Restyled<T> = { read: T; transitions: number };

export async function restyled<T extends object>(
  ctx: Pick<SuiteContext, "evaluate" | "sleep">,
  read: Payload<T>,
  label: string,
  arrived: (read: T) => boolean = () => true,
): Promise<T> {
  const counted: Payload<Restyled<T>> =
    `(() => { const read = (${read}); return { read, transitions: document.getAnimations().filter((a) => a instanceof CSSTransition).length }; })()`;
  const rest = await makeStable(makeSettle(ctx))(counted, label, {
    departed: (d) => d.transitions === 0 && arrived(d.read),
  });
  return rest.read;
}
