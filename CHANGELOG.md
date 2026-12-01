# Changelog

## [0.2.0](https://github.com/chorong-sh/chorong/compare/v0.1.1...v0.2.0) (2026-12-01)


### Features

* **agentbus:** migrate install and notify to pkg/service and pkg/notify ([567db38](https://github.com/chorong-sh/chorong/commit/567db3896becec4cc44ffc16ea98d585ecaec9e2))
* **decide:** hand a thread to a working agent and back ([d37e07c](https://github.com/chorong-sh/chorong/commit/d37e07c235b7c4422c89f4d6afa9200ca716697e))
* **decide:** make decide.el an Emacs package and fix stale paths ([db38528](https://github.com/chorong-sh/chorong/commit/db385282331c1be8ef70c2da862c345ab8a8342c))
* **decide:** manager decision records and daily digest ([1241311](https://github.com/chorong-sh/chorong/commit/1241311fe29b6fb409071891e5c730292bdbda8c))
* **decide:** search past human answers with stable cites and topic tags ([1c0aff4](https://github.com/chorong-sh/chorong/commit/1c0aff4425eca43fa89c3acc5e1771628a99d793))
* **factory:** add factory service and configurable [[notify]] alerts ([7d8c0d4](https://github.com/chorong-sh/chorong/commit/7d8c0d4c7704c5fbbb3c0ed5cdd9f7b0721da0eb))
* **factory:** match native GitHub Effort field in agent_rule ([b8982f1](https://github.com/chorong-sh/chorong/commit/b8982f12024d3fc9b3612097fd09a1c701fc4fbb))
* **gh-approve:** apply viewed marks with --apply-viewed-only ([df06462](https://github.com/chorong-sh/chorong/commit/df064629ffcdc1f6ed1e7f684cc7e2778e38c23e))
* **notify:** add configurable event notification library ([2580903](https://github.com/chorong-sh/chorong/commit/2580903685f05700d6f68476473d50840c7947ab))
* **prsync:** add cross-process in-flight registry and ambiguous tab skip ([82a456b](https://github.com/chorong-sh/chorong/commit/82a456ba77ab2a0923cfba22d4482334d3c6d92e))
* **prsync:** add dispatch_threads=unresolved for author-last threads ([b9cbbfd](https://github.com/chorong-sh/chorong/commit/b9cbbfda9645b6dd3757dfe2b502913e0a4f4c03))
* **prsync:** add loop round dedupe, quiet pause, and rate-limit pause ([75511dc](https://github.com/chorong-sh/chorong/commit/75511dc777de79d09c199a196f21db2abb408783))
* **prsync:** add loop_round_hook and loop_round_log ([8dda784](https://github.com/chorong-sh/chorong/commit/8dda784d7eeb2a4a6f7dbf1a7396fcf6bc7d9439))
* **prsync:** auto catch-up for BEHIND/DIRTY PRs (dispatch_catchup_when) ([40b8ca2](https://github.com/chorong-sh/chorong/commit/40b8ca2e5c45f0e3d6d0f002dd19b5af6e9826b2))
* **prsync:** harden parallel lease instructions and report blocked holders ([76e2893](https://github.com/chorong-sh/chorong/commit/76e289336355d29ac888c0c18d3ba17d9ff47651))
* **release:** add POSIX install.sh script for prebuilt binaries ([c5153a3](https://github.com/chorong-sh/chorong/commit/c5153a37534f220e6eb84e32cffb6d57f5acae92)), closes [#15](https://github.com/chorong-sh/chorong/issues/15)
* **service:** add cross-platform user service and scheduler manager ([eb68fca](https://github.com/chorong-sh/chorong/commit/eb68fca5b073981bced14385c47e1502cc7e750d))


### Bug Fixes

* **agentbus,remotecall:** eliminate parallel ETXTBSY flake and add macOS lsof fallback ([fc46ff6](https://github.com/chorong-sh/chorong/commit/fc46ff646eeb0368a0cf2441b9c2bc581ee2e877))
* **agentbus:** resume in place and keep record on in-pane wake ([6fe7c9a](https://github.com/chorong-sh/chorong/commit/6fe7c9a291ec7dd65ee9212746e6ac099c29b186))
* **decide/inboxrpc:** wait for Watcher.Run exit before TempDir cleanup ([bda27df](https://github.com/chorong-sh/chorong/commit/bda27df81055708c23854fe7a17fdc5763405008))
* **decide:** clarify owner tab label and hide hint when owner has no tab ([93000fe](https://github.com/chorong-sh/chorong/commit/93000fe245bde3211a28718460faf336fcedf1ba))
* **factory:** scope working-agent gate to cwd and respect lease ([195d614](https://github.com/chorong-sh/chorong/commit/195d614e21d57544f404d76ebf750eb88cb6d3e7))
* **release:** flatten single-tool archive README paths ([3fa65d6](https://github.com/chorong-sh/chorong/commit/3fa65d637eaea96567f30e397fd642aae9e16a67))

## [0.1.1](https://github.com/chorong-sh/chorong/compare/v0.1.0...v0.1.1) (2026-11-28)


### Bug Fixes

* **release:** quote GoReleaser ldflags and migrate repo guardrails ([534a73b](https://github.com/chorong-sh/chorong/commit/534a73b3b7c3d2a7431c56b19f62b65c71816344))

## 0.1.0 (2026-11-28)


### Features

* initial Wave 1 migration of chorong CLI tools ([867df71](https://github.com/chorong-sh/chorong/commit/867df71263cf0a873df21faf80bf3372459c01ff))


### Miscellaneous Chores

* release 0.1.0 ([eba7d24](https://github.com/chorong-sh/chorong/commit/eba7d240aad0798290bc96d615ca87ba72c73f99))

## Changelog

All notable changes to Chorong will be documented in this file.
