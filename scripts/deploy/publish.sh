#!/usr/bin/env bash
# ai.tansr.com 发布。rsync 到 releases/<sha>/，再由远端 switch 原子切换 current。
#
# 用法:scripts/deploy/publish.sh <dist 目录> <upload-host> <switch-host> <sha>
# 远端强制命令复用资料站的 docs-rsync-only / docs-switch，但授权时写死
# DOCS_ROOT=/srv/tansr-aisite，因此上传键只能写这个目录。
# 环境:AISITE_ROOT(缺省 /srv/tansr-aisite，须与远端强制命令里的 DOCS_ROOT 一致)
set -euo pipefail

AISITE_ROOT="${AISITE_ROOT:-/srv/tansr-aisite}"
SSH_OPTS="${SSH_OPTS:-}"

log() { printf '[publish] %s\n' "$*" >&2; }
die() { printf '[publish] FAIL %s\n' "$*" >&2; exit "${2:-1}"; }

[[ $# -eq 4 ]] || die "用法:publish.sh <dist 目录> <upload-host> <switch-host> <sha>" 2
DIST="$1"
UPLOAD_HOST="$2"
SWITCH_HOST="$3"
SHA="$4"

[[ -d "$DIST" ]] || die "dist 目录不存在:$DIST" 2
[[ -f "$DIST/index.html" ]] || die "dist 缺 index.html:$DIST" 2
[[ -n "$UPLOAD_HOST" && -n "$SWITCH_HOST" ]] || die "upload-host 或 switch-host 为空" 2
[[ "$SHA" =~ ^[0-9a-f]{7,40}$ ]] || die "sha 须为 7–40 位小写十六进制:$SHA" 2

# shellcheck disable=SC2206
SSH_ARGS=( $SSH_OPTS )
RELEASE_DIR="$AISITE_ROOT/releases/$SHA"

log "rsync $DIST/ -> $UPLOAD_HOST:$RELEASE_DIR/"
rsync -az --delete --chmod=D755,F644 "${DIST%/}/" "$UPLOAD_HOST:$RELEASE_DIR/" || die "rsync 失败，未切换 current"

log "switch current -> releases/$SHA"
ssh "${SSH_ARGS[@]}" "$SWITCH_HOST" "switch $SHA" || die "切换失败(releases/$SHA 已上传，可重试 switch)"

log "已发布 $SHA -> $AISITE_ROOT/current"
