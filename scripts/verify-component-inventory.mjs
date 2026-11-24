import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import ts from 'typescript';

const root = resolve(import.meta.dirname, '..');
const source = join(root, 'packages/nativekit/src');
const readme = join(root, 'README.md');
const start = '<!-- nativekit-component-inventory:start -->';
const end = '<!-- nativekit-component-inventory:end -->';

const uiCategories = {
  accordion: 'Disclosure',
  actionsheet: 'Overlays',
  'alert-dialog': 'Feedback',
  alert: 'Feedback',
  avatar: 'People',
  badge: 'Feedback',
  box: 'Layout',
  button: 'Buttons',
  card: 'Layout',
  center: 'Layout',
  checkbox: 'Forms',
  divider: 'Layout',
  drawer: 'Overlays',
  fab: 'Buttons',
  'flat-list': 'Data display',
  'form-control': 'Forms',
  'gluestack-ui-provider': 'Providers',
  grid: 'Layout',
  hstack: 'Layout',
  image: 'Media',
  input: 'Forms',
  link: 'Navigation',
  menu: 'Overlays',
  modal: 'Overlays',
  popover: 'Overlays',
  portal: 'Overlays',
  progress: 'Feedback',
  radio: 'Forms',
  select: 'Forms',
  skeleton: 'Feedback',
  slider: 'Forms',
  spinner: 'Feedback',
  switch: 'Forms',
  tabs: 'Navigation',
  text: 'Typography',
  textarea: 'Forms',
  toast: 'Feedback',
  vstack: 'Layout',
};

const uiDescriptions = {
  accordion: 'Accessible collapsible disclosure content.',
  actionsheet: 'Bottom-sheet overlay with items and virtualized list options.',
  'alert-dialog': 'Modal confirmation and alert dialog primitives.',
  alert: 'Inline alert container, icon and text.',
  avatar: 'Avatar image, fallback, badge and group primitives.',
  badge: 'Compact status and category labels.',
  box: 'Generic styled view container.',
  button: 'Primitive Button, ButtonText, ButtonIcon, ButtonSpinner and ButtonGroup.',
  card: 'Styled content surface.',
  center: 'Centered layout container.',
  checkbox: 'Checkbox, group, indicator, icon and label.',
  divider: 'Semantic separator.',
  drawer: 'Edge-anchored modal panel.',
  fab: 'Floating action button.',
  'flat-list': 'FlatList wrapper with NativeWind class mapping.',
  'form-control': 'Label, helper and validation primitives.',
  'gluestack-ui-provider': 'Gluestack theme and overlay context provider.',
  grid: 'Grid and grid-item layout primitives.',
  hstack: 'Horizontal stack layout.',
  image: 'Styled image primitive.',
  input: 'Input, field, icon and slot primitives.',
  link: 'Link and link-text primitives.',
  menu: 'Accessible menu, items, labels and separators.',
  modal: 'Base modal and composable content regions.',
  popover: 'Anchored popover and content regions.',
  portal: 'Portal host for overlays.',
  progress: 'Progress root and filled track.',
  radio: 'Radio group, options, indicators, icons and labels.',
  select: 'Select trigger, input, options and sheet-backed list.',
  skeleton: 'Skeleton block and text placeholders.',
  slider: 'Slider root, track, fill and thumb.',
  spinner: 'Activity indicator primitive.',
  switch: 'Toggle switch primitive.',
  tabs: 'Tabs root, list, triggers, content and indicator.',
  text: 'Styled text primitive.',
  textarea: 'Textarea and input primitives.',
  toast: 'Toast message, title and description.',
  vstack: 'Vertical stack layout.',
};

const uiComposition = {
  button: 'NativeKit Button and IconButton',
  card: 'NativeKit Card and Surface',
  input: 'TextField, PasswordField and TOTPInput',
  select: 'SelectField and MultiSelectField',
  modal: 'Dialog and BottomSheet',
  'alert-dialog': 'Dialog',
  avatar: 'NativeKit Avatar and PersonCard',
  progress: 'ProgressBar and AnimatedProgressBar',
  tabs: 'Tabs, NavigationBar and AnimatedTabs',
};

const categoryLabels = {
  buttons: 'Buttons',
  inputs: 'Inputs',
  navigation: 'Navigation',
  layouts: 'Layouts',
  'data-display': 'Data display',
  feedback: 'Feedback',
  overlays: 'Overlays',
  people: 'People',
  identity: 'Identity',
  motion: 'Motion',
  widgets: 'Widgets',
  theme: 'Theme',
};
const statefulUiFamilies = new Set([
  'accordion', 'actionsheet', 'alert-dialog', 'button', 'checkbox', 'drawer',
  'input', 'menu', 'modal', 'popover', 'progress', 'radio', 'select',
  'slider', 'switch', 'tabs', 'textarea', 'toast',
]);
const componentGuidance = {
  ActionGroup: {
    description: 'Presents related independent action buttons with separate callbacks.',
    use: 'Offer related commands without implying a selected option.',
  },
  AdaptiveShell: {
    description: 'Responsive application shell with host-provided navigation and header content.',
    use: 'Compose the main content frame across compact and expanded widths.',
  },
  BottomSheet: {
    description: 'Modal, bottom-anchored surface with optional title, footer and size.',
    use: 'Present a focused mobile overlay or short choice flow.',
  },
  Button: {
    description: 'Theme-aware action button with standardized variants, density, shape and loading state.',
    use: 'Submit a form or request a host-owned action.',
  },
  Card: {
    description: 'Theme-aware content container with flat, outlined, raised, interactive and selectable variants.',
    use: 'Group related content in a card surface.',
  },
  Dialog: {
    description: 'Modal confirmation, alert, destructive-action or form dialog.',
    use: 'Request explicit user confirmation before a host-owned action.',
  },
  IconButton: {
    description: 'Compact action button that requires an accessible label for its icon.',
    use: 'Expose a single icon-only command accessibly.',
  },
  NavigationBar: {
    description: 'Controlled horizontal or vertical navigation items with selected state.',
    use: 'Render compact route or section navigation driven by the host.',
  },
  TOTPInput: {
    description: 'Controlled six-digit authenticator input with native autofill hints and numeric filtering.',
    use: 'Collect a TOTP code without persisting or logging it.',
    restrictions: 'Treat codes as secrets; the host authenticates them and owns secure submission.',
  },
  OTPInput: {
    description: 'Compatibility alias for TOTPInput.',
    use: 'Use TOTPInput for new code-entry fields.',
    restrictions: 'Treat codes as secrets; the host authenticates them and owns secure submission.',
  },
  PaletteSelector: {
    description: 'Controlled palette swatch picker that changes the host-provided theme preference.',
    use: 'Let users select an available semantic color palette.',
  },
  PasswordField: {
    description: 'Labeled password input with a show/hide control.',
    use: 'Collect a password in transient UI state.',
    restrictions: 'Never log or send password values to analytics; the host owns secure authentication.',
  },
  ThemeModeSelector: {
    description: 'Controlled system, light and dark appearance selector.',
    use: 'Let users choose the app theme mode while the host owns persistence.',
  },
  SelectField: {
    description: 'Controlled searchable single-choice field presented in a sheet.',
    use: 'Choose one option from a short or long list.',
  },
  MultiSelectField: {
    description: 'Controlled searchable multi-choice field with optional selection limit.',
    use: 'Choose several options from a list.',
  },
  Surface: {
    description: 'Semantic surface container with token-driven level, padding and radius.',
    use: 'Provide a themed surface without interactive card behavior.',
  },
  TextField: {
    description: 'Labeled native text input with hints, validation, focus and semantic variants.',
    use: 'Collect a single line of controlled text.',
  },
  ToggleGroup: {
    description: 'Controlled accessible selector for mutually exclusive or multiple related values.',
    use: 'Let users select one or several related options.',
  },
  VirtualizedDataTable: {
    description: 'FlatList-backed table with local search, sorting, selection and pagination.',
    use: 'Display a large local dataset; pass server-filtered pages for remote data.',
    restrictions: 'Remote paging and authoritative data remain host/backend responsibilities.',
  },
  WelcomeScreen: {
    description: 'Non-opinionated welcome layout with app-provided copy, brand and actions.',
    use: 'Build a generic product entry screen without embedding authentication or routing.',
  },
};

function parse(file) {
  return ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS
  );
}

function isExported(node) {
  return node.modifiers?.some(
    (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword
  ) ?? false;
}

function exportedValues(file) {
  const result = [];
  for (const statement of parse(file).statements) {
    if (ts.isExportDeclaration(statement) && statement.exportClause) {
      if (ts.isNamedExports(statement.exportClause)) {
        for (const element of statement.exportClause.elements) {
          result.push(element.name.text);
        }
      }
    } else if (!isExported(statement)) {
      continue;
    } else if (
      (ts.isFunctionDeclaration(statement) || ts.isClassDeclaration(statement)) &&
      statement.name
    ) {
      result.push(statement.name.text);
    } else if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (ts.isIdentifier(declaration.name)) result.push(declaration.name.text);
      }
    }
  }
  return [...new Set(result)].filter((name) => /^[A-Z]/.test(name));
}

function exportedNames(file) {
  const result = new Set();
  for (const statement of parse(file).statements) {
    if (ts.isExportDeclaration(statement)) {
      if (statement.exportClause && ts.isNamedExports(statement.exportClause)) {
        for (const element of statement.exportClause.elements) result.add(element.name.text);
      }
      continue;
    }
    if (!isExported(statement)) continue;
    if (
      (ts.isFunctionDeclaration(statement) || ts.isClassDeclaration(statement) ||
        ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement) ||
        ts.isEnumDeclaration(statement)) && statement.name
    ) {
      result.add(statement.name.text);
    } else if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (ts.isIdentifier(declaration.name)) result.add(declaration.name.text);
      }
    }
  }
  return [...result].sort();
}

function variantAxes(files) {
  const axes = new Set();
  for (const file of files) {
    const visit = (node) => {
      if (
        ts.isCallExpression(node) &&
        node.arguments.length > 0 &&
        ts.isObjectLiteralExpression(node.arguments[0])
      ) {
        const variants = node.arguments[0].properties.find(
          (property) =>
            ts.isPropertyAssignment(property) &&
            property.name.getText().replaceAll("'", '').replaceAll('"', '') ===
              'variants'
        );
        if (variants && ts.isPropertyAssignment(variants) &&
            ts.isObjectLiteralExpression(variants.initializer)) {
          for (const property of variants.initializer.properties) {
            if (ts.isPropertyAssignment(property)) {
              axes.add(property.name.getText().replaceAll("'", '').replaceAll('"', ''));
            }
          }
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(parse(file));
  }
  return [...axes].sort();
}

function displayName(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2');
}

function declarationFor(file, name) {
  const sf = parse(file);
  return sf.statements.find((statement) =>
    isExported(statement) &&
    ((statement.name?.text === name) ||
      (ts.isVariableStatement(statement) &&
        statement.declarationList.declarations.some(
          (declaration) => ts.isIdentifier(declaration.name) && declaration.name.text === name
        )))
  );
}

function propNamesFromType(typeNode, sourceFile, seen = new Set()) {
  if (!typeNode) return [];
  if (ts.isParenthesizedTypeNode(typeNode)) {
    return propNamesFromType(typeNode.type, sourceFile, seen);
  }
  if (ts.isIntersectionTypeNode(typeNode) || ts.isUnionTypeNode(typeNode)) {
    return [...new Set(typeNode.types.flatMap((part) =>
      propNamesFromType(part, sourceFile, seen)
    ))];
  }
  if (ts.isTypeLiteralNode(typeNode)) {
    return typeNode.members.flatMap((member) =>
      member.name && (ts.isPropertySignature(member) || ts.isMethodSignature(member))
        ? [member.name.getText(sourceFile).replaceAll("'", '').replaceAll('"', '')]
        : []
    );
  }
  if (ts.isTypeReferenceNode(typeNode) && ts.isIdentifier(typeNode.typeName)) {
    const referencedName = typeNode.typeName.text;
    if (seen.has(referencedName)) return [];
    seen.add(referencedName);
    const declaration = sourceFile.statements.find((statement) =>
      (ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement)) &&
      statement.name.text === referencedName
    );
    if (declaration && ts.isInterfaceDeclaration(declaration)) {
      return declaration.members.flatMap((member) =>
        member.name && (ts.isPropertySignature(member) || ts.isMethodSignature(member))
          ? [member.name.getText(sourceFile).replaceAll("'", '').replaceAll('"', '')]
          : []
      );
    }
    if (declaration && ts.isTypeAliasDeclaration(declaration)) {
      return propNamesFromType(declaration.type, sourceFile, seen);
    }
  }
  return [];
}

function componentMetadata(file, name) {
  const sf = parse(file);
  const declaration = declarationFor(file, name);
  let docs = '';
  let parameterType;
  let implementation = '';
  if (declaration && ts.isFunctionDeclaration(declaration)) {
    docs = (declaration.jsDoc ?? []).map((doc) =>
      typeof doc.comment === 'string' ? doc.comment : ''
    ).join(' ').trim();
    parameterType = declaration.parameters[0]?.type;
    implementation = declaration.getText(sf);
  } else if (declaration && ts.isVariableStatement(declaration)) {
    const variable = declaration.declarationList.declarations.find(
      (item) => ts.isIdentifier(item.name) && item.name.text === name
    );
    if (variable) {
      parameterType = variable.type;
      if (variable.initializer && (ts.isArrowFunction(variable.initializer) ||
          ts.isFunctionExpression(variable.initializer))) {
        parameterType ??= variable.initializer.parameters[0]?.type;
        docs = (variable.initializer.jsDoc ?? []).map((doc) =>
          typeof doc.comment === 'string' ? doc.comment : ''
        ).join(' ').trim();
      }
      implementation = variable.initializer?.getText(sf) ?? variable.getText(sf);
    }
  }
  const props = propNamesFromType(parameterType, sf).slice(0, 18);
  const imports = [];
  for (const statement of sf.statements) {
    if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier) ||
        !statement.moduleSpecifier.text.includes('/ui/')) continue;
    const clause = statement.importClause;
    if (clause?.namedBindings && ts.isNamedImports(clause.namedBindings)) {
      for (const element of clause.namedBindings.elements) {
        if (implementation.includes(element.name.text)) {
          imports.push(element.propertyName?.text ?? element.name.text);
        }
      }
    }
  }
  return {
    description: componentGuidance[name]?.description || docs || `${displayName(name)} component.`,
    props: props.length ? props.join(', ') : 'See the exported TypeScript props.',
    primitiveDependencies: [...new Set(imports)].sort(),
    recommendedUse: componentGuidance[name]?.use,
    restrictions: componentGuidance[name]?.restrictions,
  };
}

function escapeCell(value) {
  return String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
}

function discoverUi() {
  const directory = join(source, 'ui');
  const actualFamilies = readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((family) => existsSync(join(directory, family, 'index.tsx')) ||
      existsSync(join(directory, family, 'index.ts'))
    )
    .sort();
  const unclassified = actualFamilies.filter((family) => !uiCategories[family]);
  const missing = Object.keys(uiCategories).filter((family) => !actualFamilies.includes(family));
  if (unclassified.length || missing.length) {
    throw new Error(
      `UI family mapping mismatch. Unclassified: ${unclassified.join(', ') || 'none'}; missing: ${missing.join(', ') || 'none'}.`
    );
  }
  const families = Object.keys(uiCategories).sort();
  const rows = [];
  for (const family of families) {
    const familyDir = join(directory, family);
    const entry = ['index.tsx', 'index.ts']
      .map((name) => join(familyDir, name))
      .find(existsSync);
    if (!entry) throw new Error(`Missing UI family entry: ${familyDir}/index.tsx`);
    const files = readdirSync(familyDir)
      .filter((name) => /\.(ts|tsx)$/.test(name) && !name.endsWith('.d.ts'))
      .map((name) => join(familyDir, name));
    const members = exportedValues(entry).join(', ') || family;
    const axes = variantAxes(files);
    rows.push([
      `**${displayName(family)}**`,
      uiCategories[family],
      `${uiDescriptions[family]} Compound exports: ${members}.`,
      `\`@uvse/nativekit/ui/${family}\``,
      axes.length ? axes.join(', ') : 'None declared',
      statefulUiFamilies.has(family)
        ? 'Controlled values/callbacks where provided; inspect family props for default values.'
        : 'Stateless presentation.',
      uiComposition[family] ?? 'Use this primitive to build a focused composition.',
      'Available in source; build and device validation are tracked separately.',
      files.map((file) => relative(familyDir, file)).join(', '),
    ]);
  }
  return rows;
}

function discoverComposed() {
  const directory = join(source, 'components');
  const categories = readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  const rows = [];
  const names = new Map();
  for (const category of categories) {
    const files = readdirSync(join(directory, category))
      .filter((name) => /\.(ts|tsx)$/.test(name) && name !== 'index.ts')
      .map((name) => join(directory, category, name));
    for (const file of files) {
      for (const name of exportedValues(file)) {
        if (names.has(name)) {
          throw new Error(
            `Duplicate composed component export ${name}: ${names.get(name)} and ${file}`
          );
        }
        names.set(name, file);
        const metadata = componentMetadata(file, name);
        const useCase = metadata.description;
        const restriction = category === 'identity'
          ? 'No secrets or consent evidence are persisted; the host supplies secure adapters.'
          : category === 'people'
            ? 'Presentation only; identity, permissions and data loading remain app-owned.'
            : category === 'inputs'
              ? 'The host validates and submits application data.'
              : 'No backend action or authorization is implied.';
        rows.push([
          `**${name}**`,
          categoryLabels[category] ?? category,
          useCase,
          `\`@uvse/nativekit/components/${category}\``,
          metadata.primitiveDependencies.length
            ? metadata.primitiveDependencies.join(', ')
            : 'No direct Gluestack family import.',
          metadata.props,
          metadata.recommendedUse ?? `Use for ${useCase.replace(/\.$/, '').toLowerCase()}.`,
          metadata.restrictions ?? restriction,
        ]);
      }
    }
  }
  rows.sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]));
  return { categories, rows };
}

function resolveModule(from, specifier) {
  if (!specifier.startsWith('.')) return undefined;
  const base = resolve(dirname(from), specifier);
  return [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts'), join(base, 'index.tsx')]
    .find(existsSync);
}

function collectPublicNames(entry, seen = new Set()) {
  if (seen.has(entry)) return new Set();
  seen.add(entry);
  const names = new Set(exportedNames(entry));
  for (const statement of parse(entry).statements) {
    if (!ts.isExportDeclaration(statement) || !statement.moduleSpecifier ||
        !ts.isStringLiteral(statement.moduleSpecifier)) continue;
    const target = resolveModule(entry, statement.moduleSpecifier.text);
    if (!target) continue;
    for (const name of collectPublicNames(target, seen)) names.add(name);
  }
  return names;
}

function sourceModules(directory) {
  return readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const file = join(directory, entry.name);
      return entry.isDirectory()
        ? sourceModules(file)
        : /\.(ts|tsx)$/.test(file) && !file.endsWith('.d.ts') ? [file] : [];
    })
    .sort();
}

function renderTable(headers, rows) {
  const lines = [
    `| ${headers.join(' | ')} |`,
    `| ${headers.map(() => '---').join(' | ')} |`,
    ...rows.map((row) => `| ${row.map(escapeCell).join(' | ')} |`),
  ];
  return lines.join('\n');
}

function generateBlock() {
  const { categories, rows: composedRows } = discoverComposed();
  const declaredCategories = new Set(
    parse(join(source, 'components/index.ts')).statements
      .filter(ts.isExportDeclaration)
      .map((statement) => statement.moduleSpecifier?.text?.replace('./', ''))
      .filter(Boolean)
  );
  if (declaredCategories.size !== categories.length) {
    throw new Error('components/index.ts contains a missing or stale category export.');
  }
  const componentSymbols = new Map();
  for (const category of categories) {
    if (!declaredCategories.has(category)) {
      throw new Error(`Component category is not exported by components/index.ts: ${category}`);
    }
    if (!existsSync(join(source, 'components', category, 'index.ts'))) {
      throw new Error(`Missing component category barrel: ${category}`);
    }
    for (const name of collectPublicNames(join(source, 'components', category, 'index.ts'))) {
      const previous = componentSymbols.get(name);
      if (previous) {
        throw new Error(`Conflicting component public export ${name}: ${previous} and ${category}`);
      }
      componentSymbols.set(name, category);
    }
  }

  const pkg = JSON.parse(readFileSync(join(root, 'packages/nativekit/package.json'), 'utf8'));
  for (const publicPath of [
    '.', './theme', './ui', './ui/*', './components', './components/*',
    './providers', './utils', './ui-provider', './styles.css',
  ]) {
    if (!pkg.exports?.[publicPath]) {
      throw new Error(`Missing @uvse/nativekit${publicPath === '.' ? '' : publicPath} package export.`);
    }
  }
  const uiRows = discoverUi();
  const publicModuleRows = [[
    'Root convenience barrel',
    '`@uvse/nativekit`',
    'Composed and theme exports plus the UI namespace and primitive ButtonGroup alias.',
    'index.ts, theme.ts, ui-provider.tsx',
  ], ...[
    ['Providers', 'providers', 'providers/index.ts'],
    ['Theme and variants', 'theme', 'theme/index.ts'],
    ['Utilities', 'utils', 'utils/index.ts'],
  ].map(([label, subpath, entry]) => {
    const names = [...collectPublicNames(join(source, entry))];
    return [
      label,
      `\`@uvse/nativekit/${subpath}\``,
      names.length ? names.join(', ') : 'No public exports discovered.',
      sourceModules(join(source, subpath)).map((file) => relative(source, file)).join(', '),
    ];
  })];
  const componentModuleRows = categories.map((category) => {
    const files = sourceModules(join(source, 'components', category));
    const symbols = [...new Set(files.flatMap(exportedNames))].sort();
    return [
      category,
      `\`@uvse/nativekit/components/${category}\``,
      symbols.join(', ') || 'No named exports.',
      files.map((file) => relative(source, file)).join(', '),
    ];
  });
  const optionalPackages = [
    ['nativekit-icons', 'Icon adapters such as Ionicons; platform icon peers remain app-owned.'],
    ['nativekit-charts', 'SVG charts and data visualizations not included in generic core.'],
    ['nativekit-motion', 'Optional Lottie animations with reduced-motion behavior.'],
    ['nativekit-files', 'Upload/download UI; picker, transport and authorization are host-supplied.'],
    ['nativekit-tree', 'Controlled hierarchical selection; selection does not grant authorization.'],
    ['nativekit-patterns', 'Token-aware SVG surface decoration.'],
    ['nativekit-a11y', 'Optional native focus and keyboard integration in a development build.'],
    ['nativekit-workflows', 'Generic workflow transitions; server confirmation remains authoritative.'],
    ['nativekit-brand-uvse', 'Optional UVSE identity mark; generic consumers supply their own brand.'],
  ].map(([directoryName, useCase]) => {
    const manifest = JSON.parse(readFileSync(
      join(root, 'packages', directoryName, 'package.json'),
      'utf8'
    ));
    if (manifest.name !== `@uvse/${directoryName}`) {
      throw new Error(`Unexpected package name in packages/${directoryName}: ${manifest.name}`);
    }
    return [`\`${manifest.name}\``, useCase];
  });
  const sections = [
    '## Foundational UI primitives',
    '',
    'These are source-first Gluestack primitives. Import compound members from the listed family entrypoint; NativeKit compositions are shown where available.',
    '',
    renderTable(
      ['Family and exports', 'Category', 'Description', 'Public import', 'Variant axes', 'State model', 'Composition', 'Status', 'Source files'],
      uiRows
    ),
    '',
    '## NativeKit composed components',
    '',
    'Compositions live above the primitive layer and are grouped by responsibility. Exact public props are exported as TypeScript declarations from each category subpath.',
    '',
    renderTable(
      ['Component', 'Category', 'Responsibility', 'Public import', 'Primitive dependencies', 'Primary props/capabilities', 'Recommended use', 'Restrictions'],
      composedRows
    ),
    '',
    '## Supporting public modules',
    '',
    'These module groups are not renderable components. Export names and source-module paths below are collected from their public barrels and source files.',
    '',
    renderTable(
      ['Layer', 'Public import', 'Exported symbols', 'Source modules'],
      publicModuleRows
    ),
    '',
    renderTable(
      ['Composition category', 'Public import', 'Category exports', 'Source modules'],
      componentModuleRows
    ),
    '',
    '## Optional package directory',
    '',
    renderTable(
      ['Package', 'Use when'],
      optionalPackages
    ),
    '',
    '> Registry rows are generated from the exported source barrels. Run `pnpm verify:component-inventory` after changing component exports; the check fails on missing, stale or duplicate entries and invalid subpaths.',
  ];
  return sections.join('\n');
}

const readmeText = readFileSync(readme, 'utf8');
const startIndex = readmeText.indexOf(start);
const endIndex = readmeText.indexOf(end);
if (startIndex < 0 || endIndex < startIndex) {
  throw new Error(`README must contain ${start} and ${end} markers.`);
}
const generated = generateBlock();
const current = readmeText.slice(startIndex + start.length, endIndex).trim();
if (process.argv.includes('--write')) {
  const next = `${readmeText.slice(0, startIndex + start.length)}\n\n${generated}\n\n${readmeText.slice(endIndex)}`;
  writeFileSync(readme, next);
  console.log('Generated the component registry in README.md.');
} else if (current !== generated) {
  console.error('README component registry is stale. Run pnpm verify:component-inventory:write.');
  process.exitCode = 1;
} else {
  console.log(`Component registry is current (${discoverUi().length} UI families, ${discoverComposed().rows.length} compositions).`);
}
