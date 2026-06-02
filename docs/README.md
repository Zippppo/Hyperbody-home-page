# HyperBody Project Website

This folder is a static GitHub Pages-ready project site for the HyperBody paper.

## Local Preview

```powershell
python -m http.server 8080 --directory docs
```

Then open:

```text
http://localhost:8080
```

## GitHub Pages

In the repository settings, set Pages source to:

```text
Branch: main
Folder: /docs
```

Update paper, code, dataset, and author links in `index.html` after the public metadata is ready.
