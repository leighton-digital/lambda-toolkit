import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const script = fileURLToPath(
  new URL('./configure-typedoc.mjs', import.meta.url),
);

test('preserves links to and from relocated TypeDoc interfaces', async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'lambda-toolkit-docs-'));
  t.after(() => rm(root, { recursive: true, force: true }));

  const files = {
    'README.md': '# Home',
    'CODE_OF_CONDUCT.md': '',
    'CONTRIBUTING.md': '',
    'CONTRIBUTORS.md': '',
    LICENSE: '',
    'PUBLISHING.md': '',
    'SECURITY.md': '',
    'docs/reference/01-Documentation/modules.md': '## Modules',
    'docs/reference/01-Documentation/dns/domain/domain/functions/domain.md':
      '[Params](../interfaces/Params.md#name)\n\n```md\n[Example](../interfaces/Params.md)\n```\n\n`[Example](../interfaces/Params.md)`',
    'docs/reference/01-Documentation/dns/domain/domain/interfaces/Params.md':
      '[Region](../../../types/enumerations/Region.md)',
    'docs/reference/01-Documentation/dns/types/enumerations/Region.md':
      '# Region',
  };
  await mkdir(path.join(root, 'docs-site/src/pages'), { recursive: true });
  for (const [file, content] of Object.entries(files)) {
    const target = path.join(root, file);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, content);
  }

  await execFileAsync(process.execPath, [script], { cwd: root });

  const docs = path.join(root, 'docs/reference/01-Documentation/dns');
  assert.equal(
    await readFile(
      path.join(docs, 'domain/domain/functions/domain.md'),
      'utf8',
    ),
    '[Params](../../interfaces/Params.md#name)\n\n```md\n[Example](../interfaces/Params.md)\n```\n\n`[Example](../interfaces/Params.md)`',
  );
  assert.equal(
    await readFile(path.join(docs, 'domain/interfaces/Params.md'), 'utf8'),
    '[Region](../../types/enumerations/Region.md)',
  );
});
