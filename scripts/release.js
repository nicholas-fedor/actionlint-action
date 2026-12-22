import semanticRelease, { getLogger, resolveConfig, resolveEnvCi } from '@semantic-release/core';

const { env, stdout, stderr } = process;
const cwd = process.cwd();
const envCi = resolveEnvCi({ cwd, env });
const context = { cwd, env, envCi, stdout, stderr, logger: getLogger({ stdout, stderr }) };

// Publishing is limited to CI runs that are not for a pull request. Every other run is a dry run.
const dryRun = !envCi.isCi || envCi.isPr;

const { options, plugins } = await resolveConfig(context, { dryRun }, { buildPlugins: true });

try {
    await semanticRelease({ context: { ...context, options }, plugins });
} catch {
    // The release engine has already logged the error with secrets redacted.
    process.exitCode = 1;
}
