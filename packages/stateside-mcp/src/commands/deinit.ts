import kleur from "kleur";
import { unregisterAt } from "../claude-config.js";
import type { Scope } from "../paths.js";

interface DeinitOptions {
  scope?: Scope;
}

export async function runDeinit(opts: DeinitOptions): Promise<void> {
  const scope: Scope = opts.scope ?? "user";
  console.log(kleur.bold(`\nstateside-mcp deinit (scope: ${scope})\n`));

  const { removed, path } = await unregisterAt(scope);
  if (removed) {
    console.log(kleur.green(`✓ Removed stateside-mcp from ${path}`));
  } else {
    console.log(kleur.dim(`No stateside-mcp registration found in ${path}`));
  }

  console.log(
    kleur.dim(
      "\nDataset files preserved at ~/.stateside/data.\n" +
        "Use `stateside-mcp uninstall` to also delete data and clear every scope.\n",
    ),
  );
}
