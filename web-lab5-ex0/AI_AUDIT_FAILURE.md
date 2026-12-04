# AI Failure Audit

## AI-Generated Verification Errors

### Missing esbuild JSX Loader

- **Issue.** An AI-generated Node.js verification script failed before executing assertions.
- **Root Cause.** The script passed JSX source to `transformSync` without specifying a loader. esbuild applied the default JavaScript loader.
- **Resolution.** The verification command set `{ loader: 'jsx' }`.
- **Verification Result.** The corrected loader enabled the pagination assertions to execute.

### PowerShell Character Encoding

- **Issue.** An AI-generated assertion failed when comparing rendered Vietnamese text.
- **Root Cause.** PowerShell replaced accented characters with question marks when piping the verification script to Node.js via standard input.
- **Resolution.** The script checked the structure of the empty state and used ASCII assertions for the page indicator and initial state. Application source remained unchanged.
- **Verification Result.** The corrected checks passed for the 6/6/1 page distribution, empty state, page boundaries, stable keys, initial rendering, and theme reducer.

### PowerShell Quotation Handling

- **Issue.** An AI-generated HTTP verification command failed with a JavaScript syntax error.
- **Root Cause.** PowerShell argument handling removed quotation marks from JavaScript string literals passed through `node -e`.
- **Resolution.** The HTTP check was repeated with `curl.exe`.
- **Verification Result.** The application root and JSX module both returned HTTP 200.

## Environment Issues

### Sandbox Permissions

- **Issue.** npm installation encountered `EACCES` when connecting to the registry. The initial Vite development server run failed during esbuild dependency optimization.
- **Root Cause.** Sandbox restrictions blocked registry access and directory reads required by esbuild.
- **Resolution.** Both operations were repeated with approved permissions.
- **Verification Result.** npm installation completed and the Vite development server started successfully.

## Manual Browser Verification

The student confirmed that Exercises 0.1 and 0.2 passed manual browser verification.
