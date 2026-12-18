#!/usr/bin/env bash
set -euo pipefail

upstream_ref=$1
candidate_bundle=$2
base=$(git rev-parse HEAD)

if ! git -c merge.autoStash=false merge --no-edit --no-ff "$upstream_ref"; then
  git diff --name-only --diff-filter=U
  if git rev-parse --verify -q MERGE_HEAD >/dev/null; then
    git merge --abort
  fi
  echo "::error::上游合并失败。请手动处理冲突，初始分支和已发布文件保持原状。"
  exit 1
fi

# Workflow updates require owner review and cannot be pushed with GITHUB_TOKEN.
if ! git diff --quiet "$base" HEAD -- .github/workflows .github/scripts; then
  echo "::error::上游修改了 GitHub Actions 配置，请审核后手动同步。"
  exit 1
fi

git diff --check "$base" HEAD
candidate=$(git rev-parse HEAD)
version=$(node -p 'require("./package.json").version')
if [[ ! "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "::error::无法识别上游版本号。"
  exit 1
fi

git branch -f zh-candidate "$candidate"
git bundle create "$candidate_bundle" refs/heads/zh-candidate
printf 'base=%s\ncandidate=%s\ntag=zh-v%s-%s\nversion=%s\n' \
  "$base" "$candidate" "$version" "${candidate:0:12}" "$version" >> "$GITHUB_OUTPUT"
