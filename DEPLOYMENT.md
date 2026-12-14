# Deployment: this preview, the controlled bootstrap and a future official deployment

**Proposal for WG 3 discussion — not an adopted MPEG procedure.** Sections 2 and 3 describe what is proposed in
[MPEGGroup/Scene-Description#27](https://github.com/MPEGGroup/Scene-Description/pull/27) (`docs/automation.md`,
"Repository settings proposed for after adoption"). Nothing in them has been applied to MPEGGroup.

## 1 This preview

| | |
|---|---|
| Purpose | Let the Scene Description AHG of 2026-12-14 see the proposal in a browser |
| Owner | haudiobe (personal account); not an MPEGGroup or WG 3 resource |
| Hosting | GitHub Pages, branch source `main` / `docs`; no GitHub Actions workflow, no secrets |
| Effect on MPEGGroup | None: the MPEGGroup/Scene-Description repository, its Pages configuration and pull request #27 (draft, quality gate unchanged) are not touched |

### Update (only to show a newer commit of pull request #27)

1. Build the portable site from the named commit of pull request #27:
   `python -I tools/preview.py --out <new folder> --branch "<commit>" --portable --check`.
2. Apply the deployment changes listed in [README.md](README.md) (notice with the new commit, robots tag,
   dashboard notice, folder links), and nothing else.
3. Check the whole artifact before publishing:
   - `python -I tools/publication_check.py --root <artifact> --restricted <WG 3 restricted record>` and without
     `--restricted`: both 0 findings;
   - every non-HTML file byte-identical to the commit; every HTML page differs from the build only by the
     deployment changes; every relative link resolves inside the artifact;
   - scan for e-mail addresses, local paths, credentials and members-only content, and review each match.
4. Replace `docs/`, regenerate `SHA256SUMS`, commit with the source commit in the message, push to `main`
   (normal push, never forced).
5. Check the deployed site in a browser: notice, navigation, filters, dashboard filters, demonstration sequence.

### Removal

When the AHG no longer needs it, or when an official deployment exists: disable Pages for this repository, then
archive or delete the repository. Nothing elsewhere depends on it.

## 2 Controlled bootstrap of pull request #27 (proposed; part of the deployment decision)

The PR quality gate (`.github/workflows/pr-quality-gate.yml`) runs its tools from the **trusted base commit**, not
from the pull request, so that a pull request cannot change the checks that judge it. On pull request #27, which
introduces `tools/`, the base commit has no tools, so the gate fails closed ("tools/requirements.txt not found").
This is expected. The gate, its base-commit checkout and its fail-closed behaviour are not changed for the bootstrap.

How the first pull request is merged is a WG 3 decision, recorded with the deployment decision. Proposed sequence
for that decision:

1. **Settings first** (MPEGGroup owners, before any merge):
   - GitHub Pages source set to "GitHub Actions". A branch build from `main:/docs`, which is the current setting,
     would publish `docs/` as soon as it is merged, without approval.
   - Actions either disabled until the settings below are in place, or their immediate start accepted explicitly.
   - Default workflow token permission "read"; Actions may not create or approve pull requests.
2. **Evidence instead of the gate for the bootstrap pull request:** the checks that the gate would run are run on
   the head commit of pull request #27 (the CI workflow of the pull request itself, which passes, and a local run of
   the gate's tools), and the results are attached to the pull request. The reviewers named in the deployment
   decision review them.
3. **Merge of the bootstrap pull request** by an administrator, as the one recorded exception to the required
   quality-gate check, with the decision reference in the merge record. The required check itself stays configured.
4. **Confirm the gate on the next pull request:** a small follow-up pull request must show the gate running from
   the new trusted base and passing (and a deliberately stale page, for example, being refused). Only then are the
   branch protection rules completed: CI and PR quality gate required, one approving review, CODEOWNERS review,
   stale approvals dismissed, approval of the most recent push.
5. **CODEOWNERS teams and the `github-pages` environment** (required reviewers = gate approvers, deployment branch
   `main` only) are created by the MPEGGroup owners.

An alternative for the WG 3 decision is to land only `tools/` and its tests first, in a bootstrap pull request
reviewed by hand, and then let the gate judge the rest of pull request #27 normally. Either way the exception is
made once, by people, and recorded.

## 3 Future official GitHub Pages deployment (proposed)

Only after WG 3 has adopted the environment and the settings of section 2 are in place:

1. The register and the generated pages are merged to `main` through pull requests that pass CI and the quality
   gate.
2. A maintainer starts `dashboard.yml` manually with `deploy: true` on `main`.
3. The run builds the artifact and waits for approval of the `github-pages` environment. A gate approver checks the
   build output (publication check, generated pages up to date) and approves.
4. `actions/deploy-pages` publishes it; the run records the URL and the deployed commit.
5. No workflow deploys on its own: there is no deployment on push and no scheduled deployment.

Open points for the decision:

- As proposed, `dashboard.yml` deploys `site/`, the interactive dashboard. Publishing the complete rendered site,
  as in this preview, would mean the workflow builds with `tools/preview.py`. That is a change to the proposal and
  needs its own review.
- The address: the default `https://mpeggroup.github.io/Scene-Description/` or a WG 3 domain.
- Who the gate approvers are, and how the existing Pages content of MPEGGroup/Scene-Description is preserved or
  replaced when the source changes from the branch build to GitHub Actions.
