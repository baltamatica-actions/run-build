# Run Baltamatica Build

Run standardized Baltamatica build tasks.

```yaml
steps:
  - uses: actions/checkout@v6
  - uses: baltamatica-actions/setup-baltamatica@v1
  - uses: baltamatica-actions/run-build@v1
    with:
      tasks: "test package"
```

The action maps inputs to:

```bash
baltamatica -nodesktop build test package --project .
```

Use `run-command` while a project is still using custom build scripts.
