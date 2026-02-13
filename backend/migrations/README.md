# Migrations Directory

This directory contains database migration scripts for the professional refactoring of the JustEducation database schema.

## Migration Order

Run migrations in numerical order:

1. **001_populate_states.js** - Creates State collection from existing college data
2. **002_populate_cities.js** - Creates City collection with State references
3. **003_populate_courses.js** - (Future) Creates Course collection
4. **004_populate_specializations.js** - (Future) Creates Specialization collection
5. **005_migrate_college_programs.js** - (Future) Creates CollegeProgram junction table
6. **006_update_college_refs.js** - (Future) Updates College model with new references

## How to Run

```bash
# From backend directory

# Run individual migration
node migrations/001_populate_states.js

# Run all migrations in order
npm run migrate

# Rollback (restore from backup)
npm run migrate:rollback
```

## Output Files

Migrations create mapping files in this directory:
- `state_mapping.json` - Maps state names to ObjectIds
- `city_mapping.json` - Maps "city|state" keys to ObjectIds

These files are used by subsequent migrations to maintain relationships.

## Safety

- Always backup database before running migrations
- Migrations are idempotent (safe to run multiple times)
- Existing data is preserved (skipped if already exists)

## Created

2026-02-11
