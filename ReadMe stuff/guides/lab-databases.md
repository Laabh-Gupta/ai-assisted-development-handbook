[Contents](../README.md) · [All examples](../starters/README.md)

# Databases & Data · Hands-on skills

Choose a short task, try a variation and check the result. These original handbook lessons work with local examples. Use the optional SKILL.md files with a compatible coding assistant after reviewing the instructions.

## Contents

| Topic | Skills |
| --- | --- |
| [Relational integrity](#relational-integrity) | [Choosing a stable primary key](#choosing-a-stable-primary-key) · [Composite keys for many-to-many relationships](#composite-keys-for-many-to-many-relationships) · [Foreign keys and missing parents](#foreign-keys-and-missing-parents) · [Delete behaviour for related rows](#delete-behaviour-for-related-rows) · [Cross-column check constraints](#cross-column-check-constraints) · [Nullable uniqueness in PostgreSQL](#nullable-uniqueness-in-postgresql) · [Deferring relationship checks until commit](#deferring-relationship-checks-until-commit) · [Exclusion constraints for overlapping reservations](#exclusion-constraints-for-overlapping-reservations) |
| [Relational queries](#relational-queries) | [Matching rows with an inner join](#matching-rows-with-an-inner-join) · [Preserving rows in a filtered outer join](#preserving-rows-in-a-filtered-outer-join) · [Membership checks with EXISTS](#membership-checks-with-exists) · [Finding absent relationships with NOT EXISTS](#finding-absent-relationships-with-not-exists) · [Self joins for reporting lines](#self-joins-for-reporting-lines) · [Cross joins for a complete planning grid](#cross-joins-for-a-complete-planning-grid) · [Full joins for two-sided reconciliation](#full-joins-for-two-sided-reconciliation) · [Recursive queries for folder descendants](#recursive-queries-for-folder-descendants) |
| [SQL aggregates](#sql-aggregates) | [Counting rows versus known values](#counting-rows-versus-known-values) · [Counting distinct visitors](#counting-distinct-visitors) · [Weighted averages across groups](#weighted-averages-across-groups) · [Conditional totals in one query](#conditional-totals-in-one-query) · [Filtering groups with HAVING](#filtering-groups-with-having) · [Predictable order inside a grouped list](#predictable-order-inside-a-grouped-list) · [Safe ratios when a group has no observations](#safe-ratios-when-a-group-has-no-observations) · [Subtotals with grouping sets](#subtotals-with-grouping-sets) |
| [SQL window functions](#sql-window-functions) | [Row numbers within each group](#row-numbers-within-each-group) · [Ranking tied scores with and without gaps](#ranking-tied-scores-with-and-without-gaps) · [Running totals with an explicit row frame](#running-totals-with-an-explicit-row-frame) · [Previous-row changes with LAG](#previous-row-changes-with-lag) · [Intervals to the next event with LEAD](#intervals-to-the-next-event-with-lead) · [Trailing moving averages](#trailing-moving-averages) · [Latest row per entity](#latest-row-per-entity) · [Window shares of a group total](#window-shares-of-a-group-total) |
| [Transactions and concurrency](#transactions-and-concurrency) | [Partial rollback with savepoints](#partial-rollback-with-savepoints) · [Row locks for scarce inventory](#row-locks-for-scarce-inventory) · [Skipping locked jobs in a work queue](#skipping-locked-jobs-in-a-work-queue) · [Statement snapshots and repeatable reads](#statement-snapshots-and-repeatable-reads) · [Consistent lock acquisition order](#consistent-lock-acquisition-order) · [Atomic increments under concurrency](#atomic-increments-under-concurrency) · [Retrying a serialisation failure](#retrying-a-serialisation-failure) · [Lock waits versus statement timeouts](#lock-waits-versus-statement-timeouts) |
| [Indexes and access paths](#indexes-and-access-paths) | [Ordering columns in a composite index](#ordering-columns-in-a-composite-index) · [Partial indexes for active records](#partial-indexes-for-active-records) · [Indexes on calculated expressions](#indexes-on-calculated-expressions) · [Covering indexes and heap visits](#covering-indexes-and-heap-visits) · [Indexes for sorted first-page queries](#indexes-for-sorted-first-page-queries) · [Estimating index selectivity](#estimating-index-selectivity) · [Balancing index benefits against writes](#balancing-index-benefits-against-writes) · [Block range indexes for ordered data](#block-range-indexes-for-ordered-data) |
| [Working with JSON data](#working-with-json-data) | [Extracting JSON values as text or JSON](#extracting-json-values-as-text-or-json) · [Distinguishing a missing JSON key from JSON null](#distinguishing-a-missing-json-key-from-json-null) · [Querying nested JSON paths](#querying-nested-json-paths) · [Expanding a JSON array into rows](#expanding-a-json-array-into-rows) · [JSON containment for nested filters](#json-containment-for-nested-filters) · [Updating one nested JSON value](#updating-one-nested-json-value) · [Building nested JSON from related rows](#building-nested-json-from-related-rows) · [Sorting JSON numbers by value](#sorting-json-numbers-by-value) |
| [Searchable documents](#searchable-documents) | [Normalising words for full-text search](#normalising-words-for-full-text-search) · [Stop words and empty search queries](#stop-words-and-empty-search-queries) · [Phrase matching by word position](#phrase-matching-by-word-position) · [Combining required and excluded search terms](#combining-required-and-excluded-search-terms) · [Boosting titles in document ranking](#boosting-titles-in-document-ranking) · [Prefix queries for autocomplete](#prefix-queries-for-autocomplete) · [Choosing full-text versus substring search](#choosing-full-text-versus-substring-search) · [Keeping a stored search vector current](#keeping-a-stored-search-vector-current) |
| [Data cleaning and reshaping](#data-cleaning-and-reshaping) | [Preserving leading zeroes during import](#preserving-leading-zeroes-during-import) · [Recognising missing-value markers](#recognising-missing-value-markers) · [Keeping the right duplicate record](#keeping-the-right-duplicate-record) · [Validating merge cardinality](#validating-merge-cardinality) · [Unpivoting wide spreadsheets](#unpivoting-wide-spreadsheets) · [Pivot tables with duplicate coordinates](#pivot-tables-with-duplicate-coordinates) · [Filling short gaps within groups](#filling-short-gaps-within-groups) · [Safe numeric conversion with rejected rows](#safe-numeric-conversion-with-rejected-rows) |
| [Embedded SQLite](#embedded-sqlite) | [SQLite type affinity and strict tables](#sqlite-type-affinity-and-strict-tables) · [SQLite row IDs and automatic numbering](#sqlite-row-ids-and-automatic-numbering) · [Enabling SQLite foreign-key checks per connection](#enabling-sqlite-foreign-key-checks-per-connection) · [Targeted SQLite upserts](#targeted-sqlite-upserts) · [SQLite WAL readers and writers](#sqlite-wal-readers-and-writers) · [SQLite busy timeouts](#sqlite-busy-timeouts) · [Scope of an in-memory SQLite database](#scope-of-an-in-memory-sqlite-database) · [SQLite date storage conventions](#sqlite-date-storage-conventions) |
| [Warehouse design](#warehouse-design) | [Declaring the grain of a fact table](#declaring-the-grain-of-a-fact-table) · [Role-playing calendar dimensions](#role-playing-calendar-dimensions) · [Tracking changes in a dimension](#tracking-changes-in-a-dimension) · [Surrogate keys for combined sources](#surrogate-keys-for-combined-sources) · [Unknown dimension members](#unknown-dimension-members) · [Late events in an incremental load](#late-events-in-an-incremental-load) · [Snapshot and flow measures](#snapshot-and-flow-measures) · [Weighted many-to-many bridges](#weighted-many-to-many-bridges) |

## Relational integrity

### Choosing a stable primary key

**Handbook skill** · Give each stored record an identity that survives an edit to its label.

**How it works** · A name can change and two people can share the same one. A stable identifier lets related records continue to point to the correct row after a rename.

**Technical detail** · Use a durable unique primary key and store mutable display labels separately. Refer to the identifier from other tables and return it with edits.

**Example** · A local orchestra changes a performer’s stage name while preserving concert history.

**Verify** · The booking linked by identifier should still resolve after a rename. The stored key must remain the same.

**Find it** · How can I change a name without losing links between tables?

**Workshop** · lab-databases-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-stable-primary-key) · [Commands and code](../starters/lab-databases-01.md#choosing-a-stable-primary-key) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-stable-primary-key/SKILL.md) · [PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [↑ Contents](#contents)

### Composite keys for many-to-many relationships

**Handbook skill** · Store one relationship per pair while allowing both sides to repeat.

**How it works** · A learner can join many courses and a course can have many learners. Making either column unique would block valid enrolments. The pair identifies one enrolment.

**Technical detail** · Define a junction table with foreign keys to both parent tables and a primary key over both columns. Store relationship-specific fields on that row.

**Example** · A workshop system already contains enrolments for learner 3 in courses A and B.

**Verify** · Learner 4 can join course A. Repeating learner 3 in course A should fail without changing existing relationships.

**Find it** · How do I model students joining multiple courses without duplicates?

**Workshop** · lab-databases-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/composite-keys-for-many-to-many-relationships) · [Commands and code](../starters/lab-databases-01.md#composite-keys-for-many-to-many-relationships) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/composite-keys-for-many-to-many-relationships/SKILL.md) · [PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [↑ Contents](#contents)

### Foreign keys and missing parents

**Handbook skill** · Stop a child record from referring to a parent that does not exist.

**How it works** · A valid-looking identifier can still point nowhere. A foreign key lets the database enforce the relationship across all write paths.

**Technical detail** · Declare the reference against a primary or unique key. Add NOT NULL for mandatory relationships and index the child side when the workload requires it.

**Example** · An art collection accepts a painting only if its room exists.

**Verify** · A missing room should prevent insertion. An existing room should allow this relationship check to pass.

**Find it** · Keep records from pointing to a deleted or unknown parent row.

**Workshop** · lab-databases-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/foreign-keys-and-missing-parents) · [Commands and code](../starters/lab-databases-01.md#foreign-keys-and-missing-parents) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/foreign-keys-and-missing-parents/SKILL.md) · [PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [↑ Contents](#contents)

### Delete behaviour for related rows

**Handbook skill** · Choose what happens to children when a parent record is removed.

**How it works** · Some children belong entirely to one parent. Other records have their own history and should block a removal or keep an empty reference.

**Technical detail** · Choose RESTRICT, CASCADE or SET NULL based on ownership. Check nullable columns, review affected row counts and exercise changes only against disposable fixtures.

**Example** · A mock folder contains three stored note references and is marked for removal.

**Verify** · Restrict should keep the parent while children exist. Set null keeps the notes. Cascade removes dependent notes in this model.

**Find it** · Will deleting a parent also delete the children or leave them unattached?

**Workshop** · lab-databases-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/delete-behaviour-for-related-rows) · [Commands and code](../starters/lab-databases-01.md#delete-behaviour-for-related-rows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/delete-behaviour-for-related-rows/SKILL.md) · [PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [↑ Contents](#contents)

### Cross-column check constraints

**Handbook skill** · Prevent a single row from containing an impossible combination of values.

**How it works** · A start and end time can each be valid independently and still describe a negative interval. A row-level constraint can compare them before saving.

**Technical detail** · Put the relationship in a CHECK expression using columns from the same row. Add NOT NULL where unknown values would otherwise pass the check.

**Example** · A rehearsal room booking needs a finish hour strictly after its start hour on the same day.

**Verify** · Equal hours and a finish before the start must be rejected. A one-hour interval should pass.

**Find it** · Database should reject an end time earlier than the start.

**Workshop** · lab-databases-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cross-column-check-constraints) · [Commands and code](../starters/lab-databases-01.md#cross-column-check-constraints) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cross-column-check-constraints/SKILL.md) · [PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [↑ Contents](#contents)

### Nullable uniqueness in PostgreSQL

**Handbook skill** · Decide whether multiple missing values should count as duplicates.

**How it works** · An optional seat number may be unknown for many people. A unique constraint usually treats missing values as distinct, which may or may not match the intended rule.

**Technical detail** · Define a policy for missing values. PostgreSQL supports UNIQUE NULLS NOT DISTINCT in modern releases when one missing value must count like a duplicate.

**Example** · One attendee already has no assigned locker and another has locker 12.

**Verify** · An existing nonempty locker number must conflict in both modes. A missing value follows the selected policy.

**Find it** · Why can my unique database column contain multiple nulls?

**Workshop** · lab-databases-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/nullable-uniqueness-in-postgresql) · [Commands and code](../starters/lab-databases-01.md#nullable-uniqueness-in-postgresql) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/nullable-uniqueness-in-postgresql/SKILL.md) · [PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [↑ Contents](#contents)

### Deferring relationship checks until commit

**Handbook skill** · Allow temporary gaps while related rows are created in one transaction.

**How it works** · A child may be prepared before its parent in a single load. A deferrable foreign key can postpone checking until the transaction is ready to commit.

**Technical detail** · Declare only the necessary constraints deferrable and choose the check point explicitly. Roll back if the relationship is still invalid at commit.

**Example** · An archival import receives the page for a volume before the volume record itself.

**Verify** · Deferral allows a later parent in the same transaction. It must never allow an orphan to commit.

**Find it** · Insert child and parent in any order within a single database transaction.

**Workshop** · lab-databases-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/deferring-relationship-checks-until-commit) · [Commands and code](../starters/lab-databases-01.md#deferring-relationship-checks-until-commit) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/deferring-relationship-checks-until-commit/SKILL.md) · [PostgreSQL · Constraint timing](https://www.postgresql.org/docs/current/sql-set-constraints.html) · [↑ Contents](#contents)

### Exclusion constraints for overlapping reservations

**Handbook skill** · Prevent two bookings for the same resource from overlapping in time.

**How it works** · Uniqueness of a start time misses overlaps with different starts. A range comparison can protect every time within each interval and allow back-to-back use.

**Technical detail** · In PostgreSQL combine resource equality with range overlap in a GiST exclusion constraint. Check operator support such as btree_gist for integer keys and require nonempty intervals.

**Example** · A studio room is reserved from 10 to 12. Another booking lasts two hours.

**Verify** · Same-room overlap must conflict. A booking starting at 12 or in a different room should pass.

**Find it** · Prevent bookings from overlapping even if they have different start times.

**Workshop** · lab-databases-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/exclusion-constraints-for-overlapping-reservations) · [Commands and code](../starters/lab-databases-01.md#exclusion-constraints-for-overlapping-reservations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/exclusion-constraints-for-overlapping-reservations/SKILL.md) · [PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html) · [↑ Contents](#contents)

## Relational queries

### Matching rows with an inner join

**Handbook skill** · Pair related records and see why a parent may appear several times.

**How it works** · An inner join returns one row per match. An artist with two tracks appears twice, while an artist with no recorded track disappears from the result.

**Technical detail** · Join on the intended keys and check the cardinality on both sides. State what a result row represents before counting or summing anything.

**Example** · A music archive pairs performers with their recorded tracks.

**Verify** · Two recordings by the same performer should produce two rows. An unmatched performer should be absent.

**Find it** · Why did an inner join create more rows than artists?

**Workshop** · lab-databases-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/matching-rows-with-an-inner-join) · [Commands and code](../starters/lab-databases-02.md#matching-rows-with-an-inner-join) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/matching-rows-with-an-inner-join/SKILL.md) · [PostgreSQL · Table expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html) · [↑ Contents](#contents)

### Preserving rows in a filtered outer join

**Handbook skill** · Keep a list of parents even when no matching child passes a filter.

**How it works** · Putting a child condition in WHERE can remove an unmatched parent after a left join. Moving it into ON changes which children match while retaining the parent.

**Technical detail** · Apply optional-child predicates in the join condition. Count a non-null child identifier when a parent with no matching children should report zero.

**Example** · A library shows every branch and the number of open loans. West has only closed loans.

**Verify** · With the condition in ON, West should remain present with zero open loans. The WHERE variant should omit it.

**Find it** · Left join is dropping rows when I add a where clause.

**Workshop** · lab-databases-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preserving-rows-in-a-filtered-outer-join) · [Commands and code](../starters/lab-databases-02.md#preserving-rows-in-a-filtered-outer-join) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preserving-rows-in-a-filtered-outer-join/SKILL.md) · [PostgreSQL · Table expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html) · [↑ Contents](#contents)

### Membership checks with EXISTS

**Handbook skill** · Find parents that have at least one matching child without multiplying rows.

**How it works** · A join can repeat the same person for each matching purchase. A yes-or-no existence check returns the person once regardless of the number of purchases.

**Technical detail** · Use a correlated EXISTS subquery on the parent key. Ensure the subquery matches that parent and includes all conditions required by the business question.

**Example** · A museum wants a mailing list of members who visited at least once.

**Verify** · Extra visits from someone already on the list should not increase the number of recipients.

**Find it** · Get each customer once if they have any orders.

**Workshop** · lab-databases-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/membership-checks-with-exists) · [Commands and code](../starters/lab-databases-02.md#membership-checks-with-exists) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/membership-checks-with-exists/SKILL.md) · [PostgreSQL · Subqueries and EXISTS](https://www.postgresql.org/docs/current/functions-subquery.html) · [↑ Contents](#contents)

### Finding absent relationships with NOT EXISTS

**Handbook skill** · List records with no partner even when the other column has missing values.

**How it works** · A NOT IN list containing a null can leave a comparison unknown. A correlated absence check tests whether there is an actual matching row.

**Technical detail** · Use a correlated NOT EXISTS predicate for missing relationships. Include a fixture with an unassigned child and a nonmatching parent to confirm the intended treatment.

**Example** · An equipment desk finds cameras without loans. One loan has no assigned camera yet.

**Verify** · Cameras 2 and 3 should remain available to the absence check even with an unassigned loan.

**Find it** · Why does NOT IN return no rows when the subquery has null?

**Workshop** · lab-databases-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-absent-relationships-with-not-exists) · [Commands and code](../starters/lab-databases-02.md#finding-absent-relationships-with-not-exists) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-absent-relationships-with-not-exists/SKILL.md) · [PostgreSQL · Subqueries and EXISTS](https://www.postgresql.org/docs/current/functions-subquery.html) · [↑ Contents](#contents)

### Self joins for reporting lines

**Handbook skill** · Match each person to another record in the same table.

**How it works** · An employee and a manager can share one data structure. Joining the table to itself gives each row a readable manager name without storing the name twice.

**Technical detail** · Alias the table according to each role. Use a left join when top-level members with no manager should still appear.

**Example** · A small theatre lists three crew members and their immediate lead.

**Verify** · The top lead should appear once with no manager in the left join. Other names should resolve from the same table.

**Find it** · Show each employee with their manager from one SQL table.

**Workshop** · lab-databases-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/self-joins-for-reporting-lines) · [Commands and code](../starters/lab-databases-02.md#self-joins-for-reporting-lines) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/self-joins-for-reporting-lines/SKILL.md) · [PostgreSQL · Table expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html) · [↑ Contents](#contents)

### Cross joins for a complete planning grid

**Handbook skill** · Generate all combinations before marking which ones have activity.

**How it works** · A report made only from existing bookings cannot show every empty slot. Pairing a small day list with a small room list creates the full grid first.

**Technical detail** · Use CROSS JOIN for a deliberate Cartesian product and left join actual activity by both keys. Check the product size before using large input sets.

**Example** · A rehearsal planner creates one row for every room and day including unused slots.

**Verify** · Three rooms over two days must generate six unique pairs even when there are no bookings.

**Find it** · Show every combination of dates and rooms including empty ones.

**Workshop** · lab-databases-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/cross-joins-for-a-complete-planning-grid) · [Commands and code](../starters/lab-databases-02.md#cross-joins-for-a-complete-planning-grid) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/cross-joins-for-a-complete-planning-grid/SKILL.md) · [PostgreSQL · Table expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html) · [↑ Contents](#contents)

### Full joins for two-sided reconciliation

**Handbook skill** · Find items that exist in either of two systems and mark disagreements.

**How it works** · Checking one list against another in just one direction can miss records found only on the second side. A full join preserves unmatched rows from both.

**Technical detail** · Match on a validated unique key. Use COALESCE for the displayed identifier and classify missing sides separately from differing values.

**Example** · A warehouse compares its manifest with the boxes scanned at arrival.

**Verify** · A manifest-only box and a scan-only box should both be visible and labelled differently.

**Find it** · Find missing rows on both sides when comparing two data exports.

**Workshop** · lab-databases-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/full-joins-for-two-sided-reconciliation) · [Commands and code](../starters/lab-databases-02.md#full-joins-for-two-sided-reconciliation) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/full-joins-for-two-sided-reconciliation/SKILL.md) · [PostgreSQL · Table expressions](https://www.postgresql.org/docs/current/queries-table-expressions.html) · [↑ Contents](#contents)

### Recursive queries for folder descendants

**Handbook skill** · Read every descendant of a selected folder without guessing the tree depth.

**How it works** · A fixed number of joins only follows a fixed number of levels. A recursive query repeatedly finds children until there are no more eligible rows.

**Technical detail** · Use a recursive common table expression with a clear starting row and a child join. Guard against cycles and include a deliberate depth policy for untrusted hierarchies.

**Example** · A publishing archive contains issues, their sections and individual pages.

**Verify** · Choosing an inner folder must exclude unrelated siblings. At depth zero only the starting node should appear.

**Find it** · Query all children and grandchildren in a hierarchical table.

**Workshop** · lab-databases-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recursive-queries-for-folder-descendants) · [Commands and code](../starters/lab-databases-02.md#recursive-queries-for-folder-descendants) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recursive-queries-for-folder-descendants/SKILL.md) · [PostgreSQL · Recursive queries](https://www.postgresql.org/docs/current/queries-with.html) · [↑ Contents](#contents)

## SQL aggregates

### Counting rows versus known values

**Handbook skill** · Tell the difference between the number of records and the number of recorded answers.

**How it works** · An unanswered survey is still a row. Counting the optional answer column skips missing entries, while a score of zero is an actual recorded answer.

**Technical detail** · Use COUNT(*) for rows and COUNT(column) for non-null values. Subtract the second from the first to obtain a missing-value count.

**Example** · A workshop receives ten feedback forms, including blanks and one zero score.

**Verify** · At nine blanks there should be ten submitted forms and one recorded score, even if that score is zero.

**Find it** · Why does count column give a smaller number than count star?

**Workshop** · lab-databases-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/counting-rows-versus-known-values) · [Commands and code](../starters/lab-databases-03.md#counting-rows-versus-known-values) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/counting-rows-versus-known-values/SKILL.md) · [PostgreSQL · Aggregate functions](https://www.postgresql.org/docs/current/functions-aggregate.html) · [↑ Contents](#contents)

### Counting distinct visitors

**Handbook skill** · Measure unique participants separately from the number of visits.

**How it works** · One reader can open the same page multiple times. Counting events as people inflates participation and hides whether visits are concentrated.

**Technical detail** · Use COUNT(DISTINCT visitor_id) over the same time filter as the event count. Document how anonymous or missing identities affect the answer.

**Example** · A library kiosk logs repeat visits and some entries without a member ID.

**Verify** · A repeat visit must increase events only. An anonymous row cannot establish a new known member.

**Find it** · Count unique users without counting repeat visits twice.

**Workshop** · lab-databases-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/counting-distinct-visitors) · [Commands and code](../starters/lab-databases-03.md#counting-distinct-visitors) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/counting-distinct-visitors/SKILL.md) · [PostgreSQL · Aggregate expressions](https://www.postgresql.org/docs/current/sql-expressions.html) · [↑ Contents](#contents)

### Weighted averages across groups

**Handbook skill** · Combine group averages without giving a tiny class the weight of a large one.

**How it works** · An average of two averages assumes equal group sizes. If one group has many more observations, use each group’s count to reconstruct its contribution.

**Technical detail** · Sum each average multiplied by its count, then divide by total count with decimal arithmetic and a zero-denominator guard. Prefer original sums when available.

**Example** · One tour averages four minutes per stop and another averages ten minutes with a different number of stops.

**Verify** · With equal counts the two averages agree. Adding longer stops should pull the weighted result toward ten.

**Find it** · Can I average averages when group sizes are different?

**Workshop** · lab-databases-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/weighted-averages-across-groups) · [Commands and code](../starters/lab-databases-03.md#weighted-averages-across-groups) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/weighted-averages-across-groups/SKILL.md) · [PostgreSQL · Aggregate functions](https://www.postgresql.org/docs/current/functions-aggregate.html) · [↑ Contents](#contents)

### Conditional totals in one query

**Handbook skill** · Summarise several categories side by side from one input set.

**How it works** · A report often needs separate measures for different outcomes. Filtered aggregates let each measure select its own rows while using the same grouping keys.

**Technical detail** · Use a FILTER clause on each aggregate in supporting databases or an equivalent conditional expression. Distinguish a count of rows from the sum of their amounts.

**Example** · A kiln report separates accepted pots, repaired pots and rejected pots in one firing.

**Verify** · All three categories should account for the whole batch with no overlap. Zero repairs should yield zero repaired items.

**Find it** · Count records with different statuses in a single SQL statement.

**Workshop** · lab-databases-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/conditional-totals-in-one-query) · [Commands and code](../starters/lab-databases-03.md#conditional-totals-in-one-query) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/conditional-totals-in-one-query/SKILL.md) · [PostgreSQL · Aggregate expressions](https://www.postgresql.org/docs/current/sql-expressions.html) · [↑ Contents](#contents)

### Filtering groups with HAVING

**Handbook skill** · Choose qualifying groups after totals have been calculated.

**How it works** · A row filter acts before aggregation. A group filter can decide whether several small rows together meet a threshold even when no individual row qualifies.

**Technical detail** · Place row-level conditions in WHERE, group by the intended key and put aggregate conditions in HAVING. Test exact threshold equality.

**Example** · A theatre needs shows with enough seats booked across multiple separate orders.

**Verify** · Two orders for four and six seats should meet a ten-seat threshold together.

**Find it** · Filter groups based on the sum instead of each individual value.

**Workshop** · lab-databases-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/filtering-groups-with-having) · [Commands and code](../starters/lab-databases-03.md#filtering-groups-with-having) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/filtering-groups-with-having/SKILL.md) · [PostgreSQL · Grouping sets and HAVING](https://www.postgresql.org/docs/current/queries-table-expressions.html) · [↑ Contents](#contents)

### Predictable order inside a grouped list

**Handbook skill** · Keep the entries of a combined text list in a deliberate order.

**How it works** · Sorting the final rows of a report does not specify how the values are arranged inside each combined cell. The aggregate needs its own ordering rule.

**Technical detail** · Place the sort expression and a stable tie-breaker in string_agg or the equivalent aggregate. Decide how to handle missing entries and separators in values.

**Example** · A gallery prints contributors either in credit order or alphabetical order.

**Verify** · The input sequence stays the same. The output must follow the chosen inner order every time.

**Find it** · My SQL string aggregation puts names in a random order.

**Workshop** · lab-databases-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/predictable-order-inside-a-grouped-list) · [Commands and code](../starters/lab-databases-03.md#predictable-order-inside-a-grouped-list) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/predictable-order-inside-a-grouped-list/SKILL.md) · [PostgreSQL · Aggregate functions](https://www.postgresql.org/docs/current/functions-aggregate.html) · [↑ Contents](#contents)

### Safe ratios when a group has no observations

**Handbook skill** · Avoid dividing by zero and distinguish no data from a measured zero.

**How it works** · A collection with no attempts has no observed success rate. Reporting zero percent would suggest that every attempt failed even though nobody tried.

**Technical detail** · Use NULLIF on a potentially zero denominator, cast for fractional division and render an explanatory label for an unknown rate.

**Example** · A print lab reports successful jobs for machines that may have been idle.

**Verify** · No attempts should show no data. One failed attempt and no successes should show zero percent.

**Find it** · Avoid divide by zero errors in a SQL percentage report.

**Workshop** · lab-databases-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/safe-ratios-when-a-group-has-no-observations) · [Commands and code](../starters/lab-databases-03.md#safe-ratios-when-a-group-has-no-observations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/safe-ratios-when-a-group-has-no-observations/SKILL.md) · [PostgreSQL · Handling zero with NULLIF](https://www.postgresql.org/docs/current/functions-conditional.html) · [↑ Contents](#contents)

### Subtotals with grouping sets

**Handbook skill** · Show detail rows and wider totals without rerunning every grouping separately.

**How it works** · A regional report may need sales by outlet, totals by region and an overall row. Explicit grouping sets identify each desired level in one query.

**Technical detail** · Specify the required grouping sets and use GROUPING to distinguish subtotal placeholders from actual missing dimension values. Label each level before rendering.

**Example** · A theatre chain reports tickets by location and by region.

**Verify** · The overall row should sum the three original outlet rows only. Subtotals should never be counted twice.

**Find it** · SQL report with subtotals and grand total in one query.

**Workshop** · lab-databases-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/subtotals-with-grouping-sets) · [Commands and code](../starters/lab-databases-03.md#subtotals-with-grouping-sets) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/subtotals-with-grouping-sets/SKILL.md) · [PostgreSQL · Grouping sets and HAVING](https://www.postgresql.org/docs/current/queries-table-expressions.html) · [↑ Contents](#contents)

## SQL window functions

### Row numbers within each group

**Handbook skill** · Number records independently inside each category while keeping every row.

**How it works** · A global row number gives one long sequence. Partitioning the window starts a new sequence each time the category changes without collapsing detail rows.

**Technical detail** · Use ROW_NUMBER over the partition key and a deterministic ordering with a unique tie-breaker. Specify the final display order separately.

**Example** · A mail centre numbers parcels within each delivery van.

**Verify** · Van B should restart at one only when the partition is active. The number of parcels must stay the same.

**Find it** · Reset row numbers for every group in my query.

**Workshop** · lab-databases-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/row-numbers-within-each-group) · [Commands and code](../starters/lab-databases-04.md#row-numbers-within-each-group) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/row-numbers-within-each-group/SKILL.md) · [PostgreSQL · Window functions](https://www.postgresql.org/docs/current/functions-window.html) · [↑ Contents](#contents)

### Ranking tied scores with and without gaps

**Handbook skill** · Choose how a leaderboard counts the position following a tie.

**How it works** · When two participants share first place, the next place might be second or third depending on the scoring convention. The ranking function expresses that decision.

**Technical detail** · Use RANK for skipped positions and DENSE_RANK for consecutive ranks. Keep the unique display tie-breaker outside the rank calculation when ties must remain equal.

**Example** · A puzzle league publishes four scores including a tie at the top.

**Verify** · Two equal top scores should produce 1, 1, 3 with rank and 1, 1, 2 with dense rank.

**Find it** · Why does my SQL ranking skip a number after a tie?

**Workshop** · lab-databases-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ranking-tied-scores-with-and-without-gaps) · [Commands and code](../starters/lab-databases-04.md#ranking-tied-scores-with-and-without-gaps) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ranking-tied-scores-with-and-without-gaps/SKILL.md) · [PostgreSQL · Window functions](https://www.postgresql.org/docs/current/functions-window.html) · [↑ Contents](#contents)

### Running totals with an explicit row frame

**Handbook skill** · Add each transaction to the total in a stable order.

**How it works** · Several entries can share a date. A peer-based window may include all entries on that date at once, while a row frame can show the balance after each entry.

**Technical detail** · Use SUM with ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW and a unique ordering column for a row-by-row balance.

**Example** · A craft store records two deliveries on Monday and a sale on Tuesday.

**Verify** · The first row in the row-based result includes only the first delivery. The last total should agree in both calculations.

**Find it** · Why does my running sum jump for rows with the same date?

**Workshop** · lab-databases-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/running-totals-with-an-explicit-row-frame) · [Commands and code](../starters/lab-databases-04.md#running-totals-with-an-explicit-row-frame) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/running-totals-with-an-explicit-row-frame/SKILL.md) · [PostgreSQL · Window functions](https://www.postgresql.org/docs/current/functions-window.html) · [↑ Contents](#contents)

### Previous-row changes with LAG

**Handbook skill** · Compare each reading with the one that came before it.

**How it works** · A list of readings can show the level but hide when it changed sharply. LAG brings the previous observation beside each current row for subtraction.

**Technical detail** · Partition by device and order by timestamp plus a stable reading ID. Keep the first difference missing unless a meaningful baseline is known.

**Example** · A reservoir sensor reports four consecutive depth readings.

**Verify** · The first row should have no prior change. Editing one internal reading affects its own difference and the next one.

**Find it** · Calculate a difference between consecutive SQL records.

**Workshop** · lab-databases-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/previous-row-changes-with-lag) · [Commands and code](../starters/lab-databases-04.md#previous-row-changes-with-lag) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/previous-row-changes-with-lag/SKILL.md) · [PostgreSQL · Window functions](https://www.postgresql.org/docs/current/functions-window.html) · [↑ Contents](#contents)

### Intervals to the next event with LEAD

**Handbook skill** · Measure how long each status lasted before the next update.

**How it works** · An event log often stores only the moment a state began. The next row supplies the missing end time for each completed interval.

**Technical detail** · Use LEAD on a stable event order per entity and subtract the current timestamp. Handle the last open interval explicitly with a documented observation time.

**Example** · A parcel spends time at intake, sorting and dispatch during one shift.

**Verify** · Closed intervals should meet without overlap. The last row should remain open until an observation time is supplied.

**Find it** · SQL calculate time until the next event for each record.

**Workshop** · lab-databases-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/intervals-to-the-next-event-with-lead) · [Commands and code](../starters/lab-databases-04.md#intervals-to-the-next-event-with-lead) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/intervals-to-the-next-event-with-lead/SKILL.md) · [PostgreSQL · Window functions](https://www.postgresql.org/docs/current/functions-window.html) · [↑ Contents](#contents)

### Trailing moving averages

**Handbook skill** · Smooth short fluctuations while retaining the underlying observations.

**How it works** · A rolling mean uses the latest few readings at each position. A wider window smooths brief peaks more strongly but also reacts more slowly to changes.

**Technical detail** · Use an explicit preceding row frame. Decide whether partial windows at the beginning should be displayed and distinguish row counts from calendar intervals.

**Example** · A theatre measures ticket scans in six equal time slots with one busy interval.

**Verify** · A window of one must match the original row. The first row uses one value under this partial-window policy.

**Find it** · How do I get a rolling average for the last few SQL rows?

**Workshop** · lab-databases-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/trailing-moving-averages) · [Commands and code](../starters/lab-databases-04.md#trailing-moving-averages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/trailing-moving-averages/SKILL.md) · [PostgreSQL · Window functions](https://www.postgresql.org/docs/current/functions-window.html) · [↑ Contents](#contents)

### Latest row per entity

**Handbook skill** · Select the most recent complete row for every device.

**How it works** · A maximum timestamp tells you when the newest observation happened but does not by itself return all fields from that observation. A ranked row keeps them together.

**Technical detail** · Assign row numbers partitioned by the entity and order by timestamp descending plus an explicit tie-breaker. Filter to the first row in an outer query.

**Example** · A weather display needs the latest wind direction from each of two stations.

**Verify** · Each station should return one complete row. When times tie the larger observation ID should win in this example.

**Find it** · Get the most recent full record for each user or device in SQL.

**Workshop** · lab-databases-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/latest-row-per-entity) · [Commands and code](../starters/lab-databases-04.md#latest-row-per-entity) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/latest-row-per-entity/SKILL.md) · [PostgreSQL · Window functions](https://www.postgresql.org/docs/current/functions-window.html) · [↑ Contents](#contents)

### Window shares of a group total

**Handbook skill** · Add each row’s percentage of its group without losing the individual rows.

**How it works** · Dividing by the overall total answers a different question from dividing by a team’s own total. A partitioned SUM places the relevant denominator beside each value.

**Technical detail** · Use decimal division and protect a zero group total with NULLIF. Omit an ordering clause when every row needs the full partition total.

**Example** · An arts centre compares how rehearsal hours are split within two rooms.

**Verify** · Room-based shares should add to roughly 100 percent in each room. The centre-based view should sum to 100 percent overall.

**Find it** · Show SQL percentage of category total next to each row.

**Workshop** · lab-databases-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/window-shares-of-a-group-total) · [Commands and code](../starters/lab-databases-04.md#window-shares-of-a-group-total) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/window-shares-of-a-group-total/SKILL.md) · [PostgreSQL · Window functions](https://www.postgresql.org/docs/current/functions-window.html) · [↑ Contents](#contents)

## Transactions and concurrency

### Partial rollback with savepoints

**Handbook skill** · Undo a failed section while keeping earlier work inside a transaction.

**How it works** · A savepoint gives a transaction a named recovery point. An optional stage can fail without forcing the caller to discard every earlier valid change.

**Technical detail** · Create the savepoint before optional work, roll back to it after a recoverable failure and release it when no longer needed. The outer commit still decides durability.

**Example** · A festival import saves a programme and then tries to attach an optional poster description.

**Verify** · A recovered failure keeps the programme only. A full rollback persists neither change.

**Find it** · How can I undo one part of a transaction without losing everything?

**Workshop** · lab-databases-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/partial-rollback-with-savepoints) · [Commands and code](../starters/lab-databases-05.md#partial-rollback-with-savepoints) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/partial-rollback-with-savepoints/SKILL.md) · [PostgreSQL · Savepoints](https://www.postgresql.org/docs/current/sql-savepoint.html) · [↑ Contents](#contents)

### Row locks for scarce inventory

**Handbook skill** · Coordinate two writers that need to inspect and update the same stock row.

**How it works** · Two workers can both see the last available item. Locking before a dependent decision lets the second worker see the first worker’s committed result.

**Technical detail** · Use SELECT FOR UPDATE inside a short transaction, recheck the available quantity after waiting and commit promptly. Consider a conditional update for a simple decrement.

**Example** · Two warehouse pickers request the same limited stock of sketchbooks.

**Verify** · The second picker should never reserve more than the remaining quantity, and stock must never become negative.

**Find it** · How do I stop two transactions from taking the last item?

**Workshop** · lab-databases-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/row-locks-for-scarce-inventory) · [Commands and code](../starters/lab-databases-05.md#row-locks-for-scarce-inventory) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/row-locks-for-scarce-inventory/SKILL.md) · [PostgreSQL · Row locks and deadlocks](https://www.postgresql.org/docs/current/explicit-locking.html) · [↑ Contents](#contents)

### Skipping locked jobs in a work queue

**Handbook skill** · Let a second worker choose another ready task instead of waiting.

**How it works** · With multiple consumers the first job may already be claimed. Skipping locked rows improves throughput when strict processing order is unnecessary.

**Technical detail** · Select and claim work within one transaction using a stable order and FOR UPDATE SKIP LOCKED. Track skipped or abandoned work and avoid using this view for complete reports.

**Example** · One lab worker holds ticket 101 while another looks for a ready ticket.

**Verify** · The skipping worker should claim the first unlocked ticket or report no available work when all are busy.

**Find it** · Multiple database queue workers keep waiting for the same row.

**Workshop** · lab-databases-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/skipping-locked-jobs-in-a-work-queue) · [Commands and code](../starters/lab-databases-05.md#skipping-locked-jobs-in-a-work-queue) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/skipping-locked-jobs-in-a-work-queue/SKILL.md) · [PostgreSQL · Row locking](https://www.postgresql.org/docs/current/sql-select.html) · [↑ Contents](#contents)

### Statement snapshots and repeatable reads

**Handbook skill** · Understand why reading the same table twice can produce different totals.

**How it works** · Another transaction may commit between two reads. PostgreSQL’s default read committed mode takes a new view for each statement while repeatable read keeps a transaction snapshot.

**Technical detail** · Choose the isolation level before the first query. Keep snapshot-based reports bounded in time and handle any required retries for conflicting writes.

**Example** · A stock report counts parcels twice while a second session adds five more.

**Verify** · The repeatable read fixture should return the same count twice. Read committed should see the later commit on its second query.

**Find it** · Why did the same SELECT show a different result inside a transaction?

**Workshop** · lab-databases-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/statement-snapshots-and-repeatable-reads) · [Commands and code](../starters/lab-databases-05.md#statement-snapshots-and-repeatable-reads) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/statement-snapshots-and-repeatable-reads/SKILL.md) · [PostgreSQL · Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html) · [↑ Contents](#contents)

### Consistent lock acquisition order

**Handbook skill** · Prevent two transactions from waiting on each other’s resources in reverse order.

**How it works** · A worker holding row A while waiting for B can stall against a worker that holds B and needs A. Acquiring shared resources in a common order removes this particular cycle.

**Technical detail** · Sort the relevant keys before acquiring locks in every write path. Keep transactions short and handle a database-selected deadlock victim with a bounded full retry where safe.

**Example** · Two editors need the same pair of room records in opposite business order.

**Verify** · With the same acquisition order one editor can wait but neither holds the other’s required second lock in this example.

**Find it** · Transactions deadlock when two rows are updated in opposite order.

**Workshop** · lab-databases-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/consistent-lock-acquisition-order) · [Commands and code](../starters/lab-databases-05.md#consistent-lock-acquisition-order) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/consistent-lock-acquisition-order/SKILL.md) · [PostgreSQL · Row locks and deadlocks](https://www.postgresql.org/docs/current/explicit-locking.html) · [↑ Contents](#contents)

### Atomic increments under concurrency

**Handbook skill** · Add two concurrent changes without losing one of them.

**How it works** · Reading a total, adding locally and writing a replacement can overwrite another caller’s update. A relative increment lets the database apply both changes to the row.

**Technical detail** · Use a single UPDATE setting the column to its current value plus a bound delta. Account for retry semantics when processing the same operation twice.

**Example** · Two doors count visitors to the same exhibition starting at 50.

**Verify** · The atomic path must end at 50 plus both arrivals. The stale path should reveal which update is missing.

**Find it** · Two parallel counter requests overwrite each other in SQL.

**Workshop** · lab-databases-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/atomic-increments-under-concurrency) · [Commands and code](../starters/lab-databases-05.md#atomic-increments-under-concurrency) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/atomic-increments-under-concurrency/SKILL.md) · [PostgreSQL · Transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html) · [↑ Contents](#contents)

### Retrying a serialisation failure

**Handbook skill** · Recalculate a business decision after the database rejects a conflicting transaction.

**How it works** · A concurrent change can invalidate a decision made earlier in a transaction. Retrying only the final statement reuses the old assumptions.

**Technical detail** · Retry the complete transaction for recognised transient serialisation errors using bounded attempts. Re-read current state and keep irreversible external actions outside the retry loop.

**Example** · Two coordinators each try to release one of the last available support staff while keeping at least one person on duty.

**Verify** · With two staff at first, the second release should be declined after a retry sees only one remaining person.

**Find it** · PostgreSQL serialization failure should I retry the whole transaction?

**Workshop** · lab-databases-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/retrying-a-serialisation-failure) · [Commands and code](../starters/lab-databases-05.md#retrying-a-serialisation-failure) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/retrying-a-serialisation-failure/SKILL.md) · [PostgreSQL · Retrying transactions](https://www.postgresql.org/docs/current/mvcc-serialization-failure-handling.html) · [↑ Contents](#contents)

### Lock waits versus statement timeouts

**Handbook skill** · Limit how long a query waits for a lock separately from its whole execution time.

**How it works** · A fast operation can spend most of its time waiting for another transaction. A lock timeout identifies that delay separately from the complete statement deadline.

**Technical detail** · Use transaction-local settings when supported and keep the lock limit shorter than the overall deadline where useful. Handle the resulting failed transaction correctly.

**Example** · A schedule update is allowed 200 milliseconds for one lock and 600 milliseconds for the full statement.

**Verify** · A short wait with slow execution should hit the statement limit. A long initial wait should hit the lock limit first.

**Find it** · Is my SQL slow because it is waiting for a lock or doing work?

**Workshop** · lab-databases-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/lock-waits-versus-statement-timeouts) · [Commands and code](../starters/lab-databases-05.md#lock-waits-versus-statement-timeouts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/lock-waits-versus-statement-timeouts/SKILL.md) · [PostgreSQL · Statement and lock timeouts](https://www.postgresql.org/docs/current/runtime-config-client.html) · [↑ Contents](#contents)

## Indexes and access paths

### Ordering columns in a composite index

**Handbook skill** · Choose which filters should come first in a multi-column B-tree.

**How it works** · An index orders rows by its first key and then by the next key inside each group. A query with a leading equality and a later range can often inspect a narrower interval.

**Technical detail** · Compare candidate column orders with representative plans. Account for sorting, selectivity and planner features such as skip scans before keeping an index.

**Example** · A studio searches one of ten workshops for bookings in the final seven days of a 30-day period.

**Verify** · Both orders should return the same matches. The estimated candidate span should reflect the leading column.

**Find it** · Should date or account id come first in a combined database index?

**Workshop** · lab-databases-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/ordering-columns-in-a-composite-index) · [Commands and code](../starters/lab-databases-06.md#ordering-columns-in-a-composite-index) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/ordering-columns-in-a-composite-index/SKILL.md) · [PostgreSQL · Multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html) · [↑ Contents](#contents)

### Partial indexes for active records

**Handbook skill** · Index a frequently used subset without storing entries for every historical row.

**How it works** · When most tickets are closed, a small index on the open ones can cost less to maintain. Only queries that imply the index predicate can benefit from it.

**Technical detail** · Choose a stable predicate matching a real query. Confirm with EXPLAIN that the planner can establish the condition, including for prepared statements.

**Example** · A help desk has 10,000 tickets and a small queue awaiting a reply.

**Verify** · The partial index should contain only the open subset. It cannot answer an unfiltered request by itself.

**Find it** · Can I index only rows with status open in Postgres?

**Workshop** · lab-databases-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/partial-indexes-for-active-records) · [Commands and code](../starters/lab-databases-06.md#partial-indexes-for-active-records) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/partial-indexes-for-active-records/SKILL.md) · [PostgreSQL · Partial indexes](https://www.postgresql.org/docs/current/indexes-partial.html) · [↑ Contents](#contents)

### Indexes on calculated expressions

**Handbook skill** · Make a frequently used transformed lookup eligible for an index.

**How it works** · An index of the original names stores their original spelling. A search on a transformed value may need an index on that same expression.

**Technical detail** · Choose a stable indexable expression supported by the database and match it in the query. Review locale behaviour and measure extra write cost.

**Example** · A record shop looks up album codes in lowercase while preserving their printed case.

**Verify** · The expression index should match the lowercase query. A plain equality search uses a different expression.

**Find it** · Why is my normal index ignored when I call lower on the column?

**Workshop** · lab-databases-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/indexes-on-calculated-expressions) · [Commands and code](../starters/lab-databases-06.md#indexes-on-calculated-expressions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/indexes-on-calculated-expressions/SKILL.md) · [PostgreSQL · Indexes on expressions](https://www.postgresql.org/docs/current/indexes-expressional.html) · [↑ Contents](#contents)

### Covering indexes and heap visits

**Handbook skill** · See when an index contains all the columns a query needs.

**How it works** · An index can carry extra return values along with its search key. PostgreSQL may still need to visit the table to verify row visibility even when all fields are present.

**Technical detail** · Use INCLUDE only for suitable payload columns. Inspect index-only scans and heap fetches in a measured plan and account for write amplification.

**Example** · A dispatch desk looks up tracking codes and wants the delivery status for 40 matching parcels.

**Verify** · With the field missing, all sample matches need table data. With full visibility and coverage the estimate reaches zero heap fetches.

**Find it** · Why does my index only scan still fetch rows from the table?

**Workshop** · lab-databases-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/covering-indexes-and-heap-visits) · [Commands and code](../starters/lab-databases-06.md#covering-indexes-and-heap-visits) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/covering-indexes-and-heap-visits/SKILL.md) · [PostgreSQL · Index-only scans](https://www.postgresql.org/docs/current/indexes-index-only-scans.html) · [↑ Contents](#contents)

### Indexes for sorted first-page queries

**Handbook skill** · Fetch the first few ordered rows without sorting an entire result when possible.

**How it works** · A matching B-tree can provide a requested order and stop after enough entries. An order that mixes ascending and descending fields needs particular care.

**Technical detail** · Compare the complete ORDER BY, null placement and tie-breaker with available index order and its reverse. Verify the actual plan with a realistic LIMIT.

**Example** · An auction page shows the highest offers first and the oldest among equal offers.

**Verify** · The mixed order must preserve earlier times within each price. Reversing both columns would reverse ties as well.

**Find it** · Index a query that sorts price descending then time ascending.

**Workshop** · lab-databases-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/indexes-for-sorted-first-page-queries) · [Commands and code](../starters/lab-databases-06.md#indexes-for-sorted-first-page-queries) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/indexes-for-sorted-first-page-queries/SKILL.md) · [PostgreSQL · Indexes for sorting](https://www.postgresql.org/docs/current/indexes-ordering.html) · [↑ Contents](#contents)

### Estimating index selectivity

**Handbook skill** · Judge how much of a table a filter actually needs to read.

**How it works** · An index can be useful for a few rows but expensive when most records match and the table is scattered. The smallest returned count alone cannot prove a winning plan.

**Technical detail** · Measure the fraction of qualifying rows and compare estimated and observed counts with distribution statistics. Check page access and the projection as well.

**Example** · An archive filters a 20,000-row catalogue by a rare collection code or a common town.

**Verify** · One percent should produce 200 matching rows and 99 percent 19,800. The example must not promise a fixed planner cutoff.

**Find it** · Why does Postgres choose a sequential scan when an index exists?

**Workshop** · lab-databases-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-index-selectivity) · [Commands and code](../starters/lab-databases-06.md#estimating-index-selectivity) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-index-selectivity/SKILL.md) · [PostgreSQL · Planner statistics](https://www.postgresql.org/docs/current/planner-stats.html) · [↑ Contents](#contents)

### Balancing index benefits against writes

**Handbook skill** · Estimate how additional indexes change the work required on inserts.

**How it works** · Every maintained index needs an entry for an inserted row that it covers. Rarely used indexes can add storage and write effort with little read benefit.

**Technical detail** · Inventory index usage across a representative period. Review constraints and uncommon critical queries before considering a change. Benchmark inserts and updates separately.

**Example** · A telemetry service writes samples to a table with several full indexes.

**Verify** · Zero secondary indexes should still leave the primary index cost. Each full secondary index adds one entry per inserted row.

**Find it** · How much extra work does each database index add when inserting?

**Workshop** · lab-databases-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/balancing-index-benefits-against-writes) · [Commands and code](../starters/lab-databases-06.md#balancing-index-benefits-against-writes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/balancing-index-benefits-against-writes/SKILL.md) · [PostgreSQL · Indexes](https://www.postgresql.org/docs/current/indexes.html) · [↑ Contents](#contents)

### Block range indexes for ordered data

**Handbook skill** · Estimate how well physical ordering lets the database skip whole ranges.

**How it works** · A BRIN index summarises ranges of table pages. If timestamps follow storage order, many ranges can be ruled out. Shuffled rows often create wide summaries that overlap the same query.

**Technical detail** · Inspect correlation and representative range summaries before choosing BRIN and pages_per_range. Measure lossy rechecks and the number of pages actually visited.

**Example** · A sensor archive groups readings into four physical ranges with a day minimum and maximum.

**Verify** · A day inside a summary is only a candidate. A summary outside the day can be safely excluded in the model.

**Find it** · When is a BRIN index good for a huge timestamp table?

**Workshop** · lab-databases-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/block-range-indexes-for-ordered-data) · [Commands and code](../starters/lab-databases-06.md#block-range-indexes-for-ordered-data) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/block-range-indexes-for-ordered-data/SKILL.md) · [PostgreSQL · Block range indexes](https://www.postgresql.org/docs/current/brin.html) · [↑ Contents](#contents)

## Working with JSON data

### Extracting JSON values as text or JSON

**Handbook skill** · Keep a stored number or string in the right form when reading a document.

**How it works** · A JSON field is a value with a type. Extracting it as text is useful for display, but can change how comparison and arithmetic work later in the query.

**Technical detail** · In PostgreSQL use the arrow operator for JSON values and the double-arrow form for text. Cast validated strings explicitly for numeric operations.

**Example** · A weather record contains a numeric temperature and a station name.

**Verify** · The JSON string should keep its quotes while text extraction returns its contents. Numeric text still has a text type.

**Find it** · When do I use the single or double arrow in a Postgres JSON query?

**Workshop** · lab-databases-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/extracting-json-values-as-text-or-json) · [Commands and code](../starters/lab-databases-07.md#extracting-json-values-as-text-or-json) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/extracting-json-values-as-text-or-json/SKILL.md) · [PostgreSQL · JSON functions](https://www.postgresql.org/docs/current/functions-json.html) · [↑ Contents](#contents)

### Distinguishing a missing JSON key from JSON null

**Handbook skill** · Check whether a property was omitted or explicitly marked unknown.

**How it works** · Text extraction can produce an SQL null for either a missing field or a JSON null. A separate existence check distinguishes the original documents.

**Technical detail** · Check top-level key existence with the jsonb question-mark operator and inspect jsonb_typeof on the JSON value before collapsing to text.

**Example** · A camera profile sometimes omits a lens field and sometimes records an unknown lens.

**Verify** · An explicit null should have a key and a JSON type of null. An omitted field has no key at all.

**Find it** · Is this JSON property missing or did someone store null?

**Workshop** · lab-databases-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-a-missing-json-key-from-json-null) · [Commands and code](../starters/lab-databases-07.md#distinguishing-a-missing-json-key-from-json-null) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-a-missing-json-key-from-json-null/SKILL.md) · [PostgreSQL · JSON functions](https://www.postgresql.org/docs/current/functions-json.html) · [↑ Contents](#contents)

### Querying nested JSON paths

**Handbook skill** · Read a specific nested property without unpacking an entire document.

**How it works** · A path lists the object keys and array positions leading to a value. A wrong array index can produce a missing result even when the rest of the path is right.

**Technical detail** · Use a bound path with jsonb_extract_path_text or the path extraction operator. Handle absent keys and unexpected shapes in a deliberate way.

**Example** · An itinerary contains two stops and a nested city field within each address.

**Verify** · Index zero returns the first city. An absent stop should yield a missing value without being confused with a blank city.

**Find it** · Extract a property inside a JSON array stored in a database column.

**Workshop** · lab-databases-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/querying-nested-json-paths) · [Commands and code](../starters/lab-databases-07.md#querying-nested-json-paths) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/querying-nested-json-paths/SKILL.md) · [PostgreSQL · JSON functions](https://www.postgresql.org/docs/current/functions-json.html) · [↑ Contents](#contents)

### Expanding a JSON array into rows

**Handbook skill** · Turn nested line items into queryable table rows.

**How it works** · A receipt may be stored as one document even though it contains many products. Expanding the list allows each product to participate in a sum or join.

**Technical detail** · Use jsonb_array_elements with a lateral join and WITH ORDINALITY when original positions matter. Decide whether receipts with an empty array should survive.

**Example** · A bakery receipt contains a changing number of different pastries.

**Verify** · The expansion should preserve order. An empty array should generate no child rows in this cross join.

**Find it** · Turn a JSON list into one SQL row per element.

**Workshop** · lab-databases-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/expanding-a-json-array-into-rows) · [Commands and code](../starters/lab-databases-07.md#expanding-a-json-array-into-rows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/expanding-a-json-array-into-rows/SKILL.md) · [PostgreSQL · JSON functions](https://www.postgresql.org/docs/current/functions-json.html) · [↑ Contents](#contents)

### JSON containment for nested filters

**Handbook skill** · Find documents containing a required set of related properties.

**How it works** · A containment condition describes the shape that must be present while allowing extra fields. Testing several unrelated pieces can miss whether they belong to the same nested object.

**Technical detail** · Use jsonb containment with a structured candidate built from bound values. Check whether multiple conditions must match the same array element.

**Example** · A bike shop wants a single variant that is both green and medium.

**Verify** · A green small and a blue medium must not qualify as one green medium variant.

**Find it** · Search a JSON array for an object that has both these keys.

**Workshop** · lab-databases-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/json-containment-for-nested-filters) · [Commands and code](../starters/lab-databases-07.md#json-containment-for-nested-filters) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/json-containment-for-nested-filters/SKILL.md) · [PostgreSQL · JSON functions](https://www.postgresql.org/docs/current/functions-json.html) · [↑ Contents](#contents)

### Updating one nested JSON value

**Handbook skill** · Change a setting without dropping neighbouring keys.

**How it works** · Replacing a whole preferences document can erase other settings. A targeted path update preserves siblings when the expected parent object already exists.

**Technical detail** · Use jsonb_set with the intended path and a correctly typed replacement. Validate intermediate containers and handle missing parents explicitly.

**Example** · A reader changes the font size inside a stored theme with an existing contrast setting.

**Verify** · The contrast choice should survive a valid update. An absent parent should be handled deliberately before setting the nested key.

**Find it** · Update a nested key in Postgres JSON without replacing everything.

**Workshop** · lab-databases-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/updating-one-nested-json-value) · [Commands and code](../starters/lab-databases-07.md#updating-one-nested-json-value) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/updating-one-nested-json-value/SKILL.md) · [PostgreSQL · JSON functions](https://www.postgresql.org/docs/current/functions-json.html) · [↑ Contents](#contents)

### Building nested JSON from related rows

**Handbook skill** · Return one parent with its children in a predictable array.

**How it works** · Flattened joins can repeat parent fields many times. Aggregating the children into a single array can make the response easier to consume and reduce duplication.

**Technical detail** · Construct child objects with jsonb_build_object, order inside jsonb_agg and exclude null placeholders from a left join. Coalesce an empty group to an empty array.

**Example** · A lesson response embeds its exercises underneath one chapter name.

**Verify** · An empty chapter should return an empty list, with no fabricated child containing a null ID.

**Find it** · Return nested JSON with all children in a SQL query.

**Workshop** · lab-databases-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/building-nested-json-from-related-rows) · [Commands and code](../starters/lab-databases-07.md#building-nested-json-from-related-rows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/building-nested-json-from-related-rows/SKILL.md) · [PostgreSQL · JSON functions](https://www.postgresql.org/docs/current/functions-json.html) · [↑ Contents](#contents)

### Sorting JSON numbers by value

**Handbook skill** · Avoid putting a price of 100 before a price of 20.

**How it works** · Extracting a number as a string makes the database compare characters. A numeric cast changes the order back to arithmetic magnitude.

**Technical detail** · Validate the JSON type before casting and define an explicit position for missing or invalid entries. Use a typed column for frequently filtered measures.

**Example** · A tool list contains weights of 3, 20 and 100 grams stored in JSON.

**Verify** · Numeric order should place 3 before 20 before 100, with any missing reading last.

**Find it** · PostgreSQL JSON numbers sort like words instead of by size.

**Workshop** · lab-databases-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sorting-json-numbers-by-value) · [Commands and code](../starters/lab-databases-07.md#sorting-json-numbers-by-value) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sorting-json-numbers-by-value/SKILL.md) · [PostgreSQL · JSON functions](https://www.postgresql.org/docs/current/functions-json.html) · [↑ Contents](#contents)

## Searchable documents

### Normalising words for full-text search

**Handbook skill** · Match related word forms using the search language’s dictionary.

**How it works** · A literal text comparison treats running and runs as different words. A search dictionary can reduce related forms to a shared searchable token.

**Technical detail** · Use a consistent text search configuration for both documents and queries. Test common terms and actual product names before choosing a stemming dictionary.

**Example** · A sports archive compares a query for run with three short captions.

**Verify** · The English fixture should connect running and runs with run. A prefix in an unrelated word must not count.

**Find it** · Search should find running when somebody types run.

**Workshop** · lab-databases-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/normalising-words-for-full-text-search) · [Commands and code](../starters/lab-databases-08.md#normalising-words-for-full-text-search) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/normalising-words-for-full-text-search/SKILL.md) · [PostgreSQL · Text search](https://www.postgresql.org/docs/current/textsearch.html) · [↑ Contents](#contents)

### Stop words and empty search queries

**Handbook skill** · Handle a phrase that produces no searchable words.

**How it works** · A language dictionary may drop frequently occurring words. If every term disappears, an empty result can look like evidence that no documents exist.

**Technical detail** · Inspect the parsed query before executing it. Offer a useful suggestion or an explicit alternate match mode when no meaningful tokens remain.

**Example** · A journal reader searches the archive for a phrase made entirely of common words.

**Verify** · An empty token set must result in a suggestion. A meaningful word should be preserved.

**Find it** · Search for the and of gives no matches even though those words exist.

**Workshop** · lab-databases-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/stop-words-and-empty-search-queries) · [Commands and code](../starters/lab-databases-08.md#stop-words-and-empty-search-queries) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/stop-words-and-empty-search-queries/SKILL.md) · [PostgreSQL · Text search](https://www.postgresql.org/docs/current/textsearch.html) · [↑ Contents](#contents)

### Phrase matching by word position

**Handbook skill** · Tell apart a phrase and the same words scattered through a page.

**How it works** · An unordered search can find all the requested words even if they occur far apart or in reverse. A phrase search uses position and order to narrow the result.

**Technical detail** · Keep positional information in the search vector. Use phraseto_tsquery for a phrase and check how the chosen dictionary handles intervening words.

**Example** · A birdwatching archive needs red kite as a phrase to identify a species.

**Verify** · A red balloon near a kite should pass the word test but fail the adjacent phrase requirement.

**Find it** · Search only for words next to each other in order.

**Workshop** · lab-databases-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/phrase-matching-by-word-position) · [Commands and code](../starters/lab-databases-08.md#phrase-matching-by-word-position) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/phrase-matching-by-word-position/SKILL.md) · [PostgreSQL · Text search](https://www.postgresql.org/docs/current/textsearch.html) · [↑ Contents](#contents)

### Combining required and excluded search terms

**Handbook skill** · Narrow a database search without losing a clearly requested word.

**How it works** · A user may want all recipes with rice except those with milk. A structured text query can express the inclusion and the exclusion separately.

**Technical detail** · Use a supported query parser and bound input. Distinguish web-style syntax from explicit operators and present the active exclusions beside results.

**Example** · A menu reader looks for rice dishes while leaving out milk or coconut.

**Verify** · Every result must contain rice and none should contain the selected excluded term. A plain rice dish should always remain.

**Find it** · Find pages containing this word but exclude another term.

**Workshop** · lab-databases-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/combining-required-and-excluded-search-terms) · [Commands and code](../starters/lab-databases-08.md#combining-required-and-excluded-search-terms) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/combining-required-and-excluded-search-terms/SKILL.md) · [PostgreSQL · Text search](https://www.postgresql.org/docs/current/textsearch.html) · [↑ Contents](#contents)

### Boosting titles in document ranking

**Handbook skill** · Make a precise title hit compete fairly with repeated body mentions.

**How it works** · A word in a heading can carry more information than several incidental mentions buried in the article. Weighting fields gives the ranking a way to express that preference.

**Technical detail** · Build a vector from separately weighted title and body terms. Compare rankings on representative queries and avoid presenting an arbitrary score as a probability.

**Example** · A craft guide ranks a page titled Marbling against a general page with three body mentions.

**Verify** · At a weight of three both examples tie in the toy score. A larger weight should favour the heading.

**Find it** · Search results should prefer matches in titles more than in body text.

**Workshop** · lab-databases-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/boosting-titles-in-document-ranking) · [Commands and code](../starters/lab-databases-08.md#boosting-titles-in-document-ranking) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/boosting-titles-in-document-ranking/SKILL.md) · [PostgreSQL · Text search](https://www.postgresql.org/docs/current/textsearch.html) · [↑ Contents](#contents)

### Prefix queries for autocomplete

**Handbook skill** · Find words beginning with a partially typed term.

**How it works** · A full-word search for cer can miss ceramics. A token prefix can match words that start with those letters while excluding matches buried inside other words.

**Technical detail** · Build prefix queries from validated normalised terms using a supported parser. Bound very short prefixes, limit results and keep query operators out of raw input.

**Example** · A class finder suggests courses from the first letters of a craft name.

**Verify** · The prefix cer should include ceramic and ceramics. It must not include concert just because those letters appear inside it.

**Find it** · Use PostgreSQL search to match the beginning of a word.

**Workshop** · lab-databases-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/prefix-queries-for-autocomplete) · [Commands and code](../starters/lab-databases-08.md#prefix-queries-for-autocomplete) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/prefix-queries-for-autocomplete/SKILL.md) · [PostgreSQL · Text search](https://www.postgresql.org/docs/current/textsearch.html) · [↑ Contents](#contents)

### Choosing full-text versus substring search

**Handbook skill** · Select a search method that fits a word, code or fragment.

**How it works** · An indexed word search expects searchable tokens. A fragment from the middle of a part number often needs a different strategy that can inspect characters inside a token.

**Technical detail** · Separate word search from literal fragment matching. For frequent substring queries evaluate a suitable trigram index and escape wildcard characters for literal input.

**Example** · A repair catalogue contains part code AX520Z and a short phrase naming the part.

**Verify** · A middle fragment should match in substring mode. A whole-token match should still find motor.

**Find it** · My full text search cannot find digits inside a product code.

**Workshop** · lab-databases-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-full-text-versus-substring-search) · [Commands and code](../starters/lab-databases-08.md#choosing-full-text-versus-substring-search) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-full-text-versus-substring-search/SKILL.md) · [PostgreSQL · Text search](https://www.postgresql.org/docs/current/textsearch.html) · [↑ Contents](#contents)

### Keeping a stored search vector current

**Handbook skill** · Make newly edited text searchable without a forgotten reindex step.

**How it works** · A saved index document can become stale if only one write path remembers to refresh it. Deriving the vector alongside its source keeps updates consistent.

**Technical detail** · Use a stored generated column with a fixed text search configuration where appropriate. Check immutability requirements, index the vector and test every write path.

**Example** · A guide originally titled Beaches is renamed to Wetlands in an admin editor.

**Verify** · A current index should respond to the new term as soon as the change commits. A stale copy exposes the mismatch.

**Find it** · Updated article titles are missing from search until I rebuild the index.

**Workshop** · lab-databases-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-a-stored-search-vector-current) · [Commands and code](../starters/lab-databases-08.md#keeping-a-stored-search-vector-current) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-a-stored-search-vector-current/SKILL.md) · [PostgreSQL · Text search](https://www.postgresql.org/docs/current/textsearch.html) · [↑ Contents](#contents)

## Data cleaning and reshaping

### Preserving leading zeroes during import

**Handbook skill** · Keep codes such as branch numbers and postal districts as text.

**How it works** · Automatic number detection can discard the zeros that distinguish two identifiers. Converting the result back to text afterwards cannot always restore the original format.

**Technical detail** · Set string types for identifier columns at ingestion and specify the missing-value policy. Check length, round trips and duplicate keys before joining datasets.

**Example** · Three store codes arrive in a CSV, including 007 and 7 as distinct branches.

**Verify** · A text import must preserve both forms exactly. The numeric preview should expose an accidental collision.

**Find it** · My CSV import drops leading zeros from IDs.

**Workshop** · lab-databases-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preserving-leading-zeroes-during-import) · [Commands and code](../starters/lab-databases-09.md#preserving-leading-zeroes-during-import) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preserving-leading-zeroes-during-import/SKILL.md) · [pandas · Input types and missing values](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html) · [↑ Contents](#contents)

### Recognising missing-value markers

**Handbook skill** · Keep genuine labels separate from the symbols a supplier uses for missing data.

**How it works** · A spreadsheet can use NA as a region code and a dash for a missing answer. A default importer may quietly reinterpret one or both values.

**Technical detail** · Set explicit per-column missing markers and review the reader’s default missing-value rules. Compare missing and distinct counts with the source owner.

**Example** · A sales export uses NA for North America and a dash for unknown territory.

**Verify** · The reviewed policy should keep NA as a region, mark the dash missing and preserve Europe.

**Find it** · Why does pandas turn an actual NA code into a missing value?

**Workshop** · lab-databases-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recognising-missing-value-markers) · [Commands and code](../starters/lab-databases-09.md#recognising-missing-value-markers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recognising-missing-value-markers/SKILL.md) · [pandas · Input types and missing values](https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html) · [↑ Contents](#contents)

### Keeping the right duplicate record

**Handbook skill** · Resolve repeated identifiers with a declared business rule.

**How it works** · Two rows with one identifier can represent revisions or genuine repeated events. Dropping whichever happens to appear last can keep an older version.

**Technical detail** · Define a business key, sort by the authoritative timestamp and a deterministic tie-breaker, then select the winning row. Retain rejected versions for audit where appropriate.

**Example** · A supplier sends the newest catalogue price before yesterday’s older price.

**Verify** · The revision-based result must remain the same regardless of arrival order.

**Find it** · Remove duplicate rows but keep the newest update even when the file is out of order.

**Workshop** · lab-databases-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-the-right-duplicate-record) · [Commands and code](../starters/lab-databases-09.md#keeping-the-right-duplicate-record) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-the-right-duplicate-record/SKILL.md) · [pandas · Selecting duplicates to retain](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.drop_duplicates.html) · [↑ Contents](#contents)

### Validating merge cardinality

**Handbook skill** · Detect unexpected row multiplication before a data merge reaches a report.

**How it works** · If both tables have repeated join keys, each matching pair becomes an output row. A harmless-looking merge can multiply sales and inflate totals.

**Technical detail** · Declare the expected relationship with the merge validation option. Check unmatched keys separately and resolve dimension duplicates at their source.

**Example** · A report joins multiple ticket purchases to a venue directory with an accidental duplicate venue.

**Verify** · A many-to-one validation must reject duplicated venue keys even when the purchase records are valid.

**Find it** · Why does merging two dataframes double my sales totals?

**Workshop** · lab-databases-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/validating-merge-cardinality) · [Commands and code](../starters/lab-databases-09.md#validating-merge-cardinality) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/validating-merge-cardinality/SKILL.md) · [pandas · Validating a merge](https://pandas.pydata.org/docs/reference/api/pandas.merge.html) · [↑ Contents](#contents)

### Unpivoting wide spreadsheets

**Handbook skill** · Turn repeated month columns into a tidy list of dated measurements.

**How it works** · A new column every month makes grouping and plotting harder. Moving the column labels into a single month field gives each measurement its own row.

**Technical detail** · Use melt with stable ID columns, a controlled set of measure columns and clear output names. Verify the expected number of rows, including missing observations.

**Example** · A vegetable co-op records two growers with one column per monthly delivery.

**Verify** · Two growers and three months should create six measurements while retaining the grower names.

**Find it** · Convert January February March columns into rows in pandas.

**Workshop** · lab-databases-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/unpivoting-wide-spreadsheets) · [Commands and code](../starters/lab-databases-09.md#unpivoting-wide-spreadsheets) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/unpivoting-wide-spreadsheets/SKILL.md) · [pandas · Unpivoting a table](https://pandas.pydata.org/docs/reference/api/pandas.melt.html) · [↑ Contents](#contents)

### Pivot tables with duplicate coordinates

**Handbook skill** · Choose how multiple rows should combine into a single report cell.

**How it works** · A simple pivot needs one value per row and column pair. If an outlet reports two shifts on one day, a total and an average answer different questions.

**Technical detail** · Use pivot_table with an explicit aggregation function or reject duplicate coordinates if they are invalid. Check the calculation on one repeated pair by hand.

**Example** · A garden centre records two Monday shifts and one Tuesday shift at the same till.

**Verify** · The single Tuesday shift must stay unchanged. Monday should combine both observations according to the selected function.

**Find it** · Fix duplicate index entries when pivoting a dataframe.

**Workshop** · lab-databases-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/pivot-tables-with-duplicate-coordinates) · [Commands and code](../starters/lab-databases-09.md#pivot-tables-with-duplicate-coordinates) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/pivot-tables-with-duplicate-coordinates/SKILL.md) · [pandas · Pivot tables](https://pandas.pydata.org/docs/reference/api/pandas.pivot_table.html) · [↑ Contents](#contents)

### Filling short gaps within groups

**Handbook skill** · Carry a recent observation forward without crossing into another device or an extended gap.

**How it works** · A previous reading can be a reasonable short-lived substitute in some datasets. A global fill can assign one device’s reading to a different device.

**Technical detail** · Sort by entity and time, group by entity and apply a bounded forward fill. Record imputed values separately and consider elapsed time for irregular sampling.

**Example** · Two display panels report brightness every minute, with two missing readings and a new device.

**Verify** · A new device’s first missing value must stay unknown until it reports. A long run should stop filling at the limit.

**Find it** · How do I forward fill only a few missing values per group?

**Workshop** · lab-databases-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/filling-short-gaps-within-groups) · [Commands and code](../starters/lab-databases-09.md#filling-short-gaps-within-groups) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/filling-short-gaps-within-groups/SKILL.md) · [pandas · Forward fills within groups](https://pandas.pydata.org/docs/reference/api/pandas.api.typing.DataFrameGroupBy.ffill.html) · [↑ Contents](#contents)

### Safe numeric conversion with rejected rows

**Handbook skill** · Identify invalid measurements instead of silently replacing them with zero.

**How it works** · A text column can contain blank cells and accidental words. A failed parse has a different meaning from an actual zero or a missing value in the original file.

**Technical detail** · Preserve the raw column and parse to a separate numeric column. Flag newly missing values after conversion, then review valid ranges before reporting aggregates.

**Example** · An orchard records a sample weight as 8, zero, a blank or a mistyped unit.

**Verify** · A real zero should remain valid. A blank should be missing and a text mistake should enter the review count.

**Find it** · Convert a messy column to numbers and list rows that failed to parse.

**Workshop** · lab-databases-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/safe-numeric-conversion-with-rejected-rows) · [Commands and code](../starters/lab-databases-09.md#safe-numeric-conversion-with-rejected-rows) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/safe-numeric-conversion-with-rejected-rows/SKILL.md) · [pandas · Numeric conversion](https://pandas.pydata.org/docs/reference/api/pandas.to_numeric.html) · [↑ Contents](#contents)

## Embedded SQLite

### SQLite type affinity and strict tables

**Handbook skill** · See when SQLite will accept an unexpected storage type.

**How it works** · A normal column’s declared type guides conversion but can still allow other storage classes. Strict tables reject values that cannot be converted to the declared type without loss.

**Technical detail** · Choose STRICT tables when the runtime supports them and the application needs stronger type checks. Inspect typeof on representative imported values and validate business limits separately.

**Example** · A field app imports a bag count from a small text file.

**Verify** · A numeric string representing an exact integer can be converted. A word must fail in a strict integer column.

**Find it** · Why does SQLite store words in my integer column?

**Workshop** · lab-databases-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sqlite-type-affinity-and-strict-tables) · [Commands and code](../starters/lab-databases-10.md#sqlite-type-affinity-and-strict-tables) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sqlite-type-affinity-and-strict-tables/SKILL.md) · [SQLite · Strict tables](https://www.sqlite.org/stricttables.html) · [↑ Contents](#contents)

### SQLite row IDs and automatic numbering

**Handbook skill** · Choose whether reusing an old integer identifier is acceptable.

**How it works** · An INTEGER PRIMARY KEY can use the row ID allocator. After the highest row disappears the ordinary allocator may reuse its number for a later insert.

**Technical detail** · Use AUTOINCREMENT only if previously committed row IDs must never be reused under automatic allocation. Do not rely on either approach for gap-free numbering.

**Example** · A sticker register once had labels 1 through 5. The highest label is removed before another is added.

**Verify** · In the sample the next ordinary ID can be 5 after removal. The autoincrement example should move past the historic maximum.

**Find it** · SQLite uses a deleted ID again when I insert a new row.

**Workshop** · lab-databases-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sqlite-row-ids-and-automatic-numbering) · [Commands and code](../starters/lab-databases-10.md#sqlite-row-ids-and-automatic-numbering) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sqlite-row-ids-and-automatic-numbering/SKILL.md) · [SQLite · Row IDs and automatic numbering](https://www.sqlite.org/autoinc.html) · [↑ Contents](#contents)

### Enabling SQLite foreign-key checks per connection

**Handbook skill** · Make sure every connection enforces the relationships in a local database.

**How it works** · A table definition can declare a relationship while a connection is configured without enforcement. Another connection can behave differently in the same process.

**Technical detail** · Enable foreign_keys immediately after opening each supported connection and read the setting back before starting a transaction. Check existing data separately with foreign_key_check.

**Example** · Two app windows open one catalogue and attempt to reference a missing category.

**Verify** · Both connections should reject the missing parent when enabled. Opening a fresh connection needs its own verified setting.

**Find it** · Why do my SQLite foreign keys work in one program but not another?

**Workshop** · lab-databases-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/enabling-sqlite-foreign-key-checks-per-connection) · [Commands and code](../starters/lab-databases-10.md#enabling-sqlite-foreign-key-checks-per-connection) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/enabling-sqlite-foreign-key-checks-per-connection/SKILL.md) · [SQLite · PRAGMA foreign_keys](https://www.sqlite.org/pragma.html#pragma_foreign_keys) · [↑ Contents](#contents)

### Targeted SQLite upserts

**Handbook skill** · Update a known record on a key conflict without replacing the whole row.

**How it works** · A synchronisation job may see an already stored key. A targeted upsert can change the supplied field while preserving other columns and the row identity.

**Technical detail** · Specify the conflict target and assign only intended fields from excluded. Include a version condition when old updates must not replace newer values.

**Example** · A trail counter receives a new total and revision for station X while preserving a local note.

**Verify** · An older or identical revision should leave revision 4 intact. A newer one should update the count without deleting the note.

**Find it** · Insert if missing or update only when newer in SQLite.

**Workshop** · lab-databases-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/targeted-sqlite-upserts) · [Commands and code](../starters/lab-databases-10.md#targeted-sqlite-upserts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/targeted-sqlite-upserts/SKILL.md) · [SQLite · Upsert](https://www.sqlite.org/lang_upsert.html) · [↑ Contents](#contents)

### SQLite WAL readers and writers

**Handbook skill** · Understand which operations can overlap in write-ahead log mode.

**How it works** · A reader can keep its snapshot while a writer commits to the log. Another writer still needs its turn, and prolonged readers can delay checkpoint progress.

**Technical detail** · Enable WAL only on suitable storage. Keep write transactions short and monitor checkpoint progress when a long-lived reader retains old pages.

**Example** · A local journal has one open reader while two windows try to edit.

**Verify** · An existing snapshot should keep its prior view. A fresh read after commit should see the new version and the next writer can proceed.

**Find it** · Does SQLite WAL allow multiple writers at the same time?

**Workshop** · lab-databases-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sqlite-wal-readers-and-writers) · [Commands and code](../starters/lab-databases-10.md#sqlite-wal-readers-and-writers) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sqlite-wal-readers-and-writers/SKILL.md) · [SQLite · Write-ahead logging](https://www.sqlite.org/wal.html) · [↑ Contents](#contents)

### SQLite busy timeouts

**Handbook skill** · Give a short conflicting write a bounded opportunity to finish.

**How it works** · A second writer may encounter a temporary lock. A busy handler can wait for a while, but an extremely long wait can make the application appear frozen.

**Technical detail** · Set a busy timeout per connection that fits the caller’s deadline. Handle SQLITE_BUSY explicitly and keep transactions short. A busy handler may be bypassed in some conflicts.

**Example** · A note editor tries to save while another short transaction holds a lock.

**Verify** · An immediately available lock should not need a retry. A much longer conflict should yield a recoverable busy message.

**Find it** · SQLite database is locked what does the busy timeout do?

**Workshop** · lab-databases-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sqlite-busy-timeouts) · [Commands and code](../starters/lab-databases-10.md#sqlite-busy-timeouts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sqlite-busy-timeouts/SKILL.md) · [SQLite · PRAGMA busy_timeout](https://www.sqlite.org/pragma.html#pragma_busy_timeout) · [↑ Contents](#contents)

### Scope of an in-memory SQLite database

**Handbook skill** · Keep isolated test connections from unexpectedly losing their tables.

**How it works** · Each ordinary in-memory connection opens a separate database. Creating tables through one and querying through a second can look like data vanished.

**Technical detail** · Reuse the same in-memory connection for one isolated test or create a dedicated temporary database file for tests requiring several connections. Close resources deliberately.

**Example** · A test creates a sample product table and then invokes a repository query.

**Verify** · A fresh plain in-memory connection should not see the original table. A new connection to the same file should see committed data.

**Find it** · My SQLite memory database says no such table in tests.

**Workshop** · lab-databases-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scope-of-an-in-memory-sqlite-database) · [Commands and code](../starters/lab-databases-10.md#scope-of-an-in-memory-sqlite-database) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scope-of-an-in-memory-sqlite-database/SKILL.md) · [SQLite · In-memory databases](https://www.sqlite.org/inmemorydb.html) · [↑ Contents](#contents)

### SQLite date storage conventions

**Handbook skill** · Use a consistent representation so sorting dates gives a real time order.

**How it works** · SQLite supports multiple date representations. Mixing local strings with UTC timestamps or different text widths can make ordinary ordering misleading.

**Technical detail** · Choose fixed-width UTC strings or a documented integer epoch unit for a column. Use the corresponding date functions and test chronological ordering across months.

**Example** · A library stores two due dates in February and October.

**Verify** · With four-digit years and two-digit months, February should sort before October. Unpadded month strings reveal the risk.

**Find it** · SQLite sorts October before February in a text date column.

**Workshop** · lab-databases-10

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/sqlite-date-storage-conventions) · [Commands and code](../starters/lab-databases-10.md#sqlite-date-storage-conventions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/sqlite-date-storage-conventions/SKILL.md) · [SQLite · Date and time functions](https://www.sqlite.org/lang_datefunc.html) · [↑ Contents](#contents)

## Warehouse design

### Declaring the grain of a fact table

**Handbook skill** · Say exactly what one row measures before you add up figures.

**How it works** · A single order can contain several products. If the full delivery charge appears on every product row, adding the column will count the delivery once for each item.

**Technical detail** · Define one row per order for delivery totals. Keep a separate line table for item quantities and join after aggregation at the same grain.

**Example** · A bike shop charges six credits to deliver one order containing several parts.

**Verify** · One order with four lines should still cost six credits to deliver. A repeated header total will report 24.

**Find it** · Why did delivery fees multiply when I joined order items?

**Workshop** · lab-databases-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/declaring-the-grain-of-a-fact-table) · [Commands and code](../starters/lab-databases-11.md#declaring-the-grain-of-a-fact-table) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/declaring-the-grain-of-a-fact-table/SKILL.md) · [Microsoft · Star schema guidance](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema) · [↑ Contents](#contents)

### Role-playing calendar dimensions

**Handbook skill** · Report the same booking by different dates without building separate calendars.

**How it works** · A reservation has both a booking date and a visit date. One calendar can describe both roles if each query clearly selects which date to follow.

**Technical detail** · Join the calendar with explicit role aliases such as booked and visited. Give each exposed filter a name that tells readers which date it uses.

**Example** · A gallery sells tickets in March for tours that run in April.

**Verify** · The month of the visit must contain all three tickets. Switching to the booking month should split them across March and April.

**Find it** · Why do next month’s visitors show up in March sales?

**Workshop** · lab-databases-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/role-playing-calendar-dimensions) · [Commands and code](../starters/lab-databases-11.md#role-playing-calendar-dimensions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/role-playing-calendar-dimensions/SKILL.md) · [Microsoft · Star schema guidance](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema) · [↑ Contents](#contents)

### Tracking changes in a dimension

**Handbook skill** · Decide whether an updated label should rewrite old reports or keep their history.

**How it works** · A shop that moves to a different district will appear in the new district for every sale if its row is overwritten. A dated version preserves its old location.

**Technical detail** · Use a Type 1 overwrite to correct errors. For Type 2 history, close the old interval, add a new key and assign each event by its effective date.

**Example** · A flower shop moves from Pier to Hill on 1 July.

**Verify** · With dated versions, a June receipt stays at Pier and a receipt on 1 July belongs to Hill. Verify there is no overlap.

**Find it** · How do I show which branch a shop used to belong to?

**Workshop** · lab-databases-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracking-changes-in-a-dimension) · [Commands and code](../starters/lab-databases-11.md#tracking-changes-in-a-dimension) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracking-changes-in-a-dimension/SKILL.md) · [Microsoft · Star schema guidance](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema) · [↑ Contents](#contents)

### Surrogate keys for combined sources

**Handbook skill** · Keep records distinct when two systems use the same local number.

**How it works** · A cinema and a museum can both call their first member 101. A warehouse assigns a separate internal number after checking which system supplied the record.

**Technical detail** · Persist a mapping with a unique constraint on source and local ID. Look up the stored key on every load and define a separate process for matching people across systems.

**Example** · Two clubs send a member list to one events team.

**Verify** · Each club’s member 101 needs an independent key. Replaying the same source file must reuse the assigned keys.

**Find it** · Two imports have the same ID for different people.

**Workshop** · lab-databases-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/surrogate-keys-for-combined-sources) · [Commands and code](../starters/lab-databases-11.md#surrogate-keys-for-combined-sources) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/surrogate-keys-for-combined-sources/SKILL.md) · [Microsoft · Star schema guidance](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema) · [↑ Contents](#contents)

### Unknown dimension members

**Handbook skill** · Keep an event visible while details about its category are missing.

**How it works** · An inner join can hide a real delivery when its route has yet to arrive. A designated unknown route lets reports include the package and signal the missing detail.

**Technical detail** · Reserve a dimension key for unknown items. Retain the original route reference for a later match and track the unmatched count separately.

**Example** · A courier logs parcels before the route file finishes loading.

**Verify** · When the file is missing, the unknown bucket should keep the total at 24. After matching, every parcel has a route.

**Find it** · Why did my report drop records with a missing category?

**Workshop** · lab-databases-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/unknown-dimension-members) · [Commands and code](../starters/lab-databases-11.md#unknown-dimension-members) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/unknown-dimension-members/SKILL.md) · [Microsoft · Star schema guidance](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema) · [↑ Contents](#contents)

### Late events in an incremental load

**Handbook skill** · Catch earlier activity that arrives after a report was last updated.

**How it works** · A nightly job may receive a Monday sale on Wednesday. Filtering only by the date of sale misses it when the job resumes from Tuesday.

**Technical detail** · Advance a durable ingestion cursor only after a successful merge. Use a stable event ID to handle repeats and recalculate the affected event-day partition.

**Example** · A station uploads old ticket scans when its connection returns.

**Verify** · A Monday scan uploaded on Wednesday must change Monday’s total exactly once, including when the import is retried.

**Find it** · How can a daily report include late records without duplicates?

**Workshop** · lab-databases-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/late-events-in-an-incremental-load) · [Commands and code](../starters/lab-databases-11.md#late-events-in-an-incremental-load) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/late-events-in-an-incremental-load/SKILL.md) · [Microsoft · Star schema guidance](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema) · [↑ Contents](#contents)

### Snapshot and flow measures

**Handbook skill** · Choose the right calculation for quantities measured at a moment in time.

**How it works** · Adding daily stock counts can count the same box several times. Deliveries are changes over the day, while closing stock describes a single instant.

**Technical detail** · Mark which measures can be added over time. Use the final valid snapshot for a closing balance and document how to handle a missing day.

**Example** · A bakery records new flour bags and the number left each night.

**Verify** · Three deliveries of two, one and four bags total seven. The final stock must equal the last count of nine bags.

**Find it** · Should I sum daily stock levels to get the end of week total?

**Workshop** · lab-databases-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/snapshot-and-flow-measures) · [Commands and code](../starters/lab-databases-11.md#snapshot-and-flow-measures) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/snapshot-and-flow-measures/SKILL.md) · [Microsoft · Star schema guidance](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema) · [↑ Contents](#contents)

### Weighted many-to-many bridges

**Handbook skill** · Share a total among several categories without multiplying it.

**How it works** · A project with two partner teams appears twice when joined to its team list. Giving each team a share lets their subtotals add back to the project total.

**Technical detail** · Store one bridge row per pair and validate that weights sum to one per project. Define how rounding remainders are assigned when allocating whole units.

**Example** · A festival splits 80 hours of work between sound and lighting.

**Verify** · A 25 percent share must allocate 20 hours to sound and 60 to lighting. The two figures must always add to 80.

**Find it** · How do I divide one job between two teams without counting it twice?

**Workshop** · lab-databases-11

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/weighted-many-to-many-bridges) · [Commands and code](../starters/lab-databases-11.md#weighted-many-to-many-bridges) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/weighted-many-to-many-bridges/SKILL.md) · [Microsoft · Star schema guidance](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema) · [↑ Contents](#contents)
