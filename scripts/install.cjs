const { isDeepStrictEqual } = require('node:util');
const fs = require('node:fs');
const { createRequire } = require('node:module');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const name = 'lareferencia-dspace-theme';
const themeDir = path.resolve(process.argv[2]);
const frontend = path.resolve(themeDir, '../../..');
const angularFile = path.join(frontend, 'angular.json');
const themePath = 'src/themes/' + name;

function registerStyles(source) {
    const angular = JSON.parse(source);
    const targets = angular.projects?.['dspace-angular']?.architect;
    if (!Array.isArray(targets?.build?.options?.styles)) {
        throw new Error('Cannot find the DSpace Angular build styles in angular.json.');
    }
    const style = {
        input: themePath + '/styles/theme.scss',
        inject: false,
        bundleName: name + '-theme',
    };
    let changed = false;
    for (const target of [targets.build, targets.test]) {
        const styles = target?.options?.styles;
        if (!Array.isArray(styles)) continue;

        const matches = (entry) => entry === style.input
            || entry?.input === style.input || entry?.bundleName === style.bundleName;
        const index = styles.findIndex(matches);
        const next = styles.filter((entry) => !matches(entry));
        next.splice(index < 0 ? next.length : index, 0, style);
        if (!isDeepStrictEqual(styles, next)) {
            target.options.styles = next;
            changed = true;
        }
    }
    return changed ? JSON.stringify(angular, null, 2) + '\n' : source;
}

function registerComponents(source, entrypoint, exported, registry, alias) {
    const modulePath = './' + name + '/' + entrypoint;
    const existing = source.match(new RegExp(
        `^[ \\t]*import\\s*\\{\\s*${exported}(?:\\s+as\\s+(\\w+))?\\s*,?\\s*\\}\\s*from\\s*['"]\\./${name}/${entrypoint}['"]`,
        'm',
    ));
    const binding = existing ? (existing[1] ?? exported) : alias;
    const declaration = new RegExp(`(export const ${registry}\\s*=\\s*\\[)`);
    if (!declaration.test(source)) throw new Error(`Cannot find the ${registry} registry.`);
    const spread = new RegExp(`^[ \\t]*\\.\\.\\.${binding}\\b`, 'm');
    const registered = spread.test(source.split(declaration)[2].split('];')[0])
        ? source
        : source.replace(declaration, `$1\n  ...${binding},`);
    return existing
        ? registered
        : `import { ${exported} as ${alias} } from '${modulePath}';\n` + registered;
}

function faviconTags() {
    return Object.entries({ ico: 'image/x-icon', png: 'image/png', svg: 'image/svg+xml' })
        .filter(([extension]) => fs.existsSync(path.join(themeDir, 'assets/images/favicons', 'favicon.' + extension)))
        .map(([extension, type]) => ({
            tagName: 'link',
            attributes: { rel: 'icon', href: `assets/${name}/images/favicons/favicon.${extension}`, type },
        }));
}

function registerYaml(source, yaml, icons) {
    const doc = yaml.parseDocument(source);
    if (doc.errors.length) throw doc.errors[0];
    if (doc.contents && !yaml.isMap(doc.contents)) throw new Error('Expected a YAML configuration mapping.');
    const themes = doc.get('themes', true);
    if (themes != null && !yaml.isSeq(themes) && !(yaml.isScalar(themes) && themes.value === null)) {
        throw new Error('Expected themes to be a YAML sequence.');
    }

    const defined = yaml.isSeq(themes);
    const sequence = defined ? themes : doc.createNode([]);
    const entries = sequence.items;
    const isGlobal = (node) => yaml.isMap(node) && ['handle', 'regex', 'uuid'].every((key) => node.get(key) == null);
    const belongsToTheme = (node) => isGlobal(node) && node.get('name') === name;
    const existing = entries.find(belongsToTheme);
    const theme = existing ?? doc.createNode({ name, prefetch: true });
    const original = theme.toJSON();
    theme.set('prefetch', true);

    const headTags = theme.get('headTags') ?? [];
    if (!Array.isArray(headTags) && !yaml.isSeq(headTags)) throw new Error('Expected theme headTags to be a YAML sequence.');
    const tags = yaml.isSeq(headTags) ? headTags.toJSON() : headTags;
    if (icons.length) {
        theme.set('headTags', [...tags.filter((tag) => tag?.attributes?.rel !== 'icon'), ...icons]);
    }
    const next = entries.filter((node) => !belongsToTheme(node));
    const firstGlobal = next.findIndex(isGlobal);
    next.splice(firstGlobal < 0 ? next.length : firstGlobal, 0, theme);
    if (defined && isDeepStrictEqual(original, theme.toJSON())
        && entries.length === next.length && entries.every((node, index) => node === next[index])) {
        return source;
    }

    sequence.items = next;
    if (!defined) doc.set('themes', sequence);

    // Replace only the existing themes block so unrelated config retains its original formatting.
    if (defined && !doc.contents.flow) {
        const pair = doc.contents.items.find(({ key }) => key?.value === 'themes');
        const start = pair.key.range[0];
        const end = themes.range[2];
        const block = new yaml.Document({});
        const key = pair.key.clone();
        key.commentBefore = undefined;
        key.spaceBefore = false;
        block.contents.items = [new yaml.Pair(key, sequence)];
        const eol = source.includes('\r\n') ? '\r\n' : '\n';
        const replacement = block.toString({ lineWidth: 0 }).replace(/\n/g, eol);
        const remainder = source[end - 1] === '\n' ? source.slice(end) : source.slice(end).replace(/^\r?\n/, '');
        return source.slice(0, start) + replacement + remainder;
    }
    return doc.toString({ lineWidth: 0 });
}

function registerTranslations(addChange, json5, jsonc) {
    const sourceDir = path.join(themePath, 'assets/i18n');
    const targetDir = 'src/assets/i18n';
    for (const file of fs.readdirSync(sourceDir)) {
        const target = path.join(targetDir, file);
        if (!file.endsWith('.json5') || !fs.existsSync(target)) continue;

        const translations = json5.parse(fs.readFileSync(path.join(sourceDir, file), 'utf8'));
        const source = fs.readFileSync(target, 'utf8');
        const current = json5.parse(source);
        const entries = Object.entries(translations);
        const updates = entries.filter(([key, value]) => !isDeepStrictEqual(value, current[key]));
        if (!updates.length) continue;

        // DSpace's catalogs normally use JSON with comments and trailing commas.
        // Update those in place and also accept catalogs that use the full JSON5 syntax.
        const errors = [];
        jsonc.parseTree(source, errors, { allowTrailingComma: true });
        let merged;
        if (errors.length) {
            merged = json5.stringify({ ...current, ...translations }, { space: 2, quote: '"' }) + '\n';
        } else {
            const formattingOptions = { insertSpaces: true, tabSize: 2, eol: source.includes('\r\n') ? '\r\n' : '\n' };
            merged = updates.reduce((text, [key, value]) => jsonc.applyEdits(
                text, jsonc.modify(text, [key], value, { formattingOptions }),
            ), source);
        }
        if (!isDeepStrictEqual(json5.parse(merged), { ...current, ...translations })) {
            throw new Error(`Cannot safely merge the translations in ${target}.`);
        }
        addChange(target, merged);
    }
}

function saveChanges(changes) {
    const pending = [];
    try {
        for (const [file, change] of changes) {
            const temporary = file + '.' + randomUUID() + '.tmp';
            pending.push({ file, temporary, ...change });
            fs.writeFileSync(temporary, change.after, { flag: 'wx', mode: change.mode });
        }
        for (const entry of pending) {
            fs.renameSync(entry.temporary, entry.file);
            entry.written = true;
            console.log(`Updated ${path.relative(process.cwd(), entry.file)}`);
        }
    } catch (error) {
        for (const { file, before, written } of pending) {
            if (!written) continue;
            if (before === null) fs.unlinkSync(file);
            else fs.writeFileSync(file, before);
        }
        throw error;
    } finally {
        for (const { temporary } of pending) fs.rmSync(temporary, { force: true });
    }
}

function install() {
    if (themeDir !== path.join(frontend, themePath) || !fs.existsSync(angularFile)) {
        throw new Error(`Place the theme in <dspace-angular>/${themePath} before running install.sh.`);
    }
    process.chdir(frontend);
    const requireFrontend = createRequire(path.join(frontend, 'package.json'));
    let yaml;
    let json5;
    let jsonc;
    try {
        yaml = requireFrontend('yaml');
        json5 = requireFrontend('json5');
        jsonc = requireFrontend('jsonc-parser');
    } catch {
        throw new Error('Run npm ci from the DSpace Angular root before installing the theme.');
    }

    const realFrontend = fs.realpathSync(frontend);
    const changes = new Map();
    const addChange = (file, after) => {
        const exists = fs.existsSync(file);
        const resolved = exists ? fs.realpathSync(file) : path.join(fs.realpathSync(path.dirname(file)), path.basename(file));
        if (!resolved.startsWith(realFrontend + path.sep)) throw new Error(`File points outside DSpace Angular: ${file}`);
        const before = exists ? fs.readFileSync(resolved, 'utf8') : null;
        if (before !== after) changes.set(resolved, { before, after, mode: exists ? fs.statSync(resolved).mode : 0o644 });
    };

    addChange(angularFile, registerStyles(fs.readFileSync(angularFile, 'utf8')));
    for (const [file, entry, exported, registry, alias] of [
        ['eager-themes-components.ts', 'eager-theme-components', 'COMPONENTS', 'EAGER_THEME_COMPONENTS', 'LAREFERENCIA_EAGER_COMPONENTS'],
        ['themes-listable-components.ts', 'lazy-listable-components', 'LISTABLE_COMPONENTS', 'THEME_LISTABLE_COMPONENTS', 'LAREFERENCIA_LISTABLE_COMPONENTS'],
    ]) {
        const filename = path.join('src/themes', file);
        if (file === 'themes-listable-components.ts' && !fs.existsSync(filename)) continue;
        addChange(filename, registerComponents(fs.readFileSync(filename, 'utf8'), entry, exported, registry, alias));
    }

    const configs = fs.readdirSync('config').filter((file) => /^config(?:\.[^.]+)*\.ya?ml$/.test(file)).sort();
    if (!configs.some((file) => /^config\.ya?ml$/.test(file))) configs.push('config.yml');
    const icons = faviconTags();
    for (const file of configs) {
        const filename = path.join('config', file);
        const source = fs.existsSync(filename) ? fs.readFileSync(filename, 'utf8') : '';
        try {
            addChange(filename, registerYaml(source, yaml, icons));
        } catch (error) {
            throw new Error(`${filename}: ${error.message}`, { cause: error });
        }
    }

    registerTranslations(addChange, json5, jsonc);
    saveChanges(changes);
    console.log(changes.size ? `Installed ${name}.` : `${name} is already installed.`);
}

try {
    install();
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
