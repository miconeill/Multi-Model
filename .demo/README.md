# Demo Notes — 🔄 Multi-Model
## Feature: /model — Switch models mid-session

This scenario demonstrates /model for switching between models mid-session.
Show how different models excel at different tasks within the same project.

## Setup
1. cd into the repo
2. Verify available models: /model (shows the picker)

## Demo Script
## Demo Steps

1. **Set the scene**: "I have a journaling app. Let me show how I use different models for different tasks."

2. **Creative task — use a creative/powerful model**:
   ```
   /model claude-sonnet-4-5
   ```
   Then:
   ```
   Implement generateWeeklySummary in src/lib/ai.ts. Make it insightful and well-structured — 
   it should read like a thoughtful weekly review, not just a list.
   ```

3. **Speed task — switch to fast model**:
   ```
   /model claude-haiku-4-5
   ```
   Then:
   ```
   Add input validation to the entry creation route. Title required, content min 10 chars.
   ```
   - "For mechanical tasks, the fast model is perfect."

4. **Reasoning task — switch to powerful model**:
   ```
   /model claude-opus-4-5
   ```
   Then:
   ```
   Design the data model for a "goals" feature — weekly goals linked to entries, 
   with progress tracking and streak calculation. Think through edge cases.
   ```

5. **Compare**: "Different models for different needs — speed, creativity, and deep reasoning."

## Talking Points
- "Not every task needs the most powerful model"
- "Fast models for mechanical work — validation, CRUD, renames"
- "Creative models for prose, UX copy, summaries"
- "Reasoning models for architecture and design decisions"
- "Switching is instant — /model and you're on a different model"

## Gotchas
- Check which models are actually available before the demo
- Don't compare models on the SAME task (that's contentious) — show them excelling at DIFFERENT tasks
- If a model isn't available, /model shows what is
- Some models may have different names — check with /model first
