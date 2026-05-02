# Release Checklist

```bash
npm ci
npm run build
npm test
npm run lint
git diff --exit-code -- dist
```

Before promoting a release, verify that the Baltamatica CLI still supports the
documented `build` command, task list syntax, project flag, and build file flag.

If the Baltamatica project/build-file format changes, update `run-build`,
`starter-workflows`, and `workflow-generator` together.
