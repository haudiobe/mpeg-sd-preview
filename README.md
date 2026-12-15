# MPEG Scene Description contributor environment: preview

> **Retired on 2026-12-15.** The official website is https://mpeggroup.github.io/Scene-Description/
> (source: [MPEGGroup/Scene-Description](https://github.com/MPEGGroup/Scene-Description)). The landing page of
> this preview now links there; the other pages are an unmaintained older copy.

**Proposal for WG 3 discussion — not an adopted MPEG procedure.**

Preview: https://haudiobe.github.io/mpeg-sd-preview/

This repository holds a static copy of the proposed contributor environment for MPEG-I Scene Description
(ISO/IEC 23090-14), so that the Scene Description AHG can look at it in a browser. It is not the MPEGGroup website,
it is not approved by ISO/IEC JTC 1/SC 29/WG 3, and the ISO/IEC text and the WG 3 procedures remain authoritative.

| | |
|---|---|
| Source | [MPEGGroup/Scene-Description](https://github.com/MPEGGroup/Scene-Description), draft [pull request #27](https://github.com/MPEGGroup/Scene-Description/pull/27) |
| Source commit | [`c949efd01e5b4ea43ae8dbd8de360d4a9a0141a3`](https://github.com/MPEGGroup/Scene-Description/commit/c949efd01e5b4ea43ae8dbd8de360d4a9a0141a3) |
| Built with | `tools/preview.py --portable --check` of that commit (no rebuild for this deployment) |
| Served from | branch `main`, folder `docs/` (GitHub Pages, branch source; no Actions workflow) |

Discussion belongs in pull request #27, not here; issues are disabled in this repository.

## What was changed for the deployment

The site in `docs/` is the portable build of the source commit. Only the following was changed:

- the notice bar on every page names the source commit and pull request #27 (it said "local preview");
- the dashboard (`site/index.html`) has the same notice and a link back to the landing page, styled by a rule
  appended to `site/dashboard.css`;
- every page has `<meta name="robots" content="noindex">`, so that search engines do not list the preview as an
  MPEG source;
- six links to repository folders (`docs/`, `docs/status/`, `tools/`, `templates/`, `migration/edition1/`), which
  GitHub shows as a folder but a static host cannot serve, point to the same folders on GitHub at the source
  commit;
- GitHub Pages does not serve folders whose name starts with a dot, so `.github/` (issue forms, pull-request
  templates, labels, project board) is served as `github/`, and the relative links to it are adjusted;
- `VIEWING.txt` (instructions for opening the copy from disk) and the build marker are left out; `.nojekyll` is
  added so the files are served as they are.

Every other file is byte-identical to the source commit. `SHA256SUMS` lists the deployed files.

## Content

Only public material: the register, the generated pages, the public extension packages and links. MPEG GitLab,
members-only documents and ISO/IEC texts are linked, not copied. Before deployment the whole of `docs/` was checked
with `tools/publication_check.py` of the source commit, with and without the WG 3 restricted record (0 findings),
and for e-mail addresses, local paths, credentials and members-only content.

Known and not changed here, because the upstream extension packages are not edited by the proposal: the package
READMEs carry an author contact address and twelve root-absolute schema links that do not resolve outside GitHub.

## Licence

The files keep the licence information of the source repository (SPDX headers and REUSE metadata there). Licensing
of the proposed documentation is itself a WG 3 decision listed in pull request #27.

See [DEPLOYMENT.md](DEPLOYMENT.md) for how this preview is updated and removed, and for the proposed procedure for
an official deployment.
