#!/bin/bash
set -euo pipefail

echo "Setting up PM Workshop environment..."

# install project dependencies
echo "Installing project dependencies..."
npm install

# install claude code globally
echo "Installing Claude Code..."
npm install -g @anthropic-ai/claude-code

# authenticate gh CLI using the GH_TOKEN secret
if [ -n "${GH_TOKEN:-}" ]; then
  echo "Authenticating GitHub CLI..."
  echo "$GH_TOKEN" | gh auth login --with-token
  gh auth status
else
  echo "WARNING: GH_TOKEN not set. You will need to run 'gh auth login' manually."
fi

# set up the PM harness in ~/.claude/
echo "Installing PM harness..."
HARNESS_DIR=".claude-harness"
TARGET_DIR="$HOME/.claude"

mkdir -p "$TARGET_DIR/rules"
mkdir -p "$TARGET_DIR/skills"
mkdir -p "$TARGET_DIR/agents"
mkdir -p "$TARGET_DIR/commands"
mkdir -p "$TARGET_DIR/context"

# copy harness files
for dir in rules skills agents commands; do
  if [ -d "$HARNESS_DIR/$dir" ]; then
    cp "$HARNESS_DIR/$dir/"* "$TARGET_DIR/$dir/" 2>/dev/null || true
  fi
done

# copy the default me.md for workshop participants
if [ -f "$HARNESS_DIR/me.md" ]; then
  cp "$HARNESS_DIR/me.md" "$TARGET_DIR/me.md"
fi

echo ""
echo "Setup complete! You're ready to go."
echo ""
echo "To start: type 'claude' in the terminal"
echo "Then run: /change add a profile card for [your name], [your role], [a fun fact]"
echo ""
