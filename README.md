# SurgPrep Student Cheatsheet

This folder contains the standalone HTML version of the SurgPrep student surgery cheatsheet.

## Files

- `index.html` - UI, layout, styling, and interaction
- `study-data.js` - parts, specialties, featuredOperations, and all surgery study cards
- `README.md` - quick maintenance notes for future updates

## Version 1 Intent

- Part A is the main study target
- Part A opens with Featured ASC Operations and then expands by specialty
- Part B stays intentionally light and future-facing
- The guide is optimized for quick screen study, not print-first review

## How to add a new surgery

1. Add the operation object to `study-data.js`.
2. Use an existing `specialtyId` or add a new Part A specialty entry.
3. Fill in every required field:
   - `id`
   - `specialtyId`
   - `name`
   - `shortReason`
   - `anatomy`
   - `contraindications`
   - `approaches`
   - `complications`
   - `surgeonQuestions`
   - `pearls`
4. If the case is a high-priority ASC case, add its `id` to `featuredOperations`.

## Minimum surgery data contract

- `id`: unique string used for lookup and featuredOperations references
- `specialtyId`: must match an existing Part A specialty entry
- `name`: student-facing operation label
- `shortReason`: one quick-scan sentence explaining why the case is done
- `anatomy`: array of short anatomy prompts
- `contraindications`: array of contraindications or caution situations
- `approaches`: array of typical operative approaches
- `complications`: array of important complications
- `surgeonQuestions`: array of likely surgeon-style questions
- `pearls`: array of concise student pearls or common mistakes

## Maintenance notes

- Keep operation names cleaned up but recognizable to students.
- Add future expansion ideas to Part B without turning it into the main workload for this version.
- Preserve the specialty jump links if you rename Part A specialties.
