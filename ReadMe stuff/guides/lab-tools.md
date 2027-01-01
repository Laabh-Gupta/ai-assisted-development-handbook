[Contents](../README.md) · [All examples](../starters/README.md)

# Tools & Workflows · Hands-on skills

Choose a short task, try a variation and check the result. These original handbook lessons work with local examples. Use the optional SKILL.md files with a compatible coding assistant after reviewing the instructions.

## Contents

| Topic | Skills |
| --- | --- |
| [Local Git history](#local-git-history) | [Reading the two columns of Git status](#reading-the-two-columns-of-git-status) · [Comparing staged and unstaged diffs](#comparing-staged-and-unstaged-diffs) · [Staging individual changes in a file](#staging-individual-changes-in-a-file) · [Finding when a line was introduced](#finding-when-a-line-was-introduced) · [Tracing line history through formatting](#tracing-line-history-through-formatting) · [Narrowing a regression with Git bisect](#narrowing-a-regression-with-git-bisect) · [Locating earlier local branch positions](#locating-earlier-local-branch-positions) · [Explaining ignored files](#explaining-ignored-files) |
| [Branching and collaboration](#branching-and-collaboration) | [Interpreting ahead and behind counts](#interpreting-ahead-and-behind-counts) · [Inspecting a remote update with fetch](#inspecting-a-remote-update-with-fetch) · [Finding the merge base for review](#finding-the-merge-base-for-review) · [Recognising a fast-forward merge](#recognising-a-fast-forward-merge) · [Reading a three-way merge conflict](#reading-a-three-way-merge-conflict) · [Backporting a focused change](#backporting-a-focused-change) · [Reverting a change on a shared branch](#reverting-a-change-on-a-shared-branch) · [Comparing two revisions of a patch series](#comparing-two-revisions-of-a-patch-series) |
| [Command line and file paths](#command-line-and-file-paths) | [Quoting paths with spaces in Bash](#quoting-paths-with-spaces-in-bash) · [Using an option terminator](#using-an-option-terminator) · [Matching files with shell globs](#matching-files-with-shell-globs) · [Understanding the working directory](#understanding-the-working-directory) · [Keeping standard output separate from diagnostics](#keeping-standard-output-separate-from-diagnostics) · [Reading pipeline exit status](#reading-pipeline-exit-status) · [Preserving argument boundaries in Bash arrays](#preserving-argument-boundaries-in-bash-arrays) · [Scoped environment variables](#scoped-environment-variables) |
| [npm project maintenance](#npm-project-maintenance) | [Choosing dependency sections in package files](#choosing-dependency-sections-in-package-files) · [Inspecting an installed dependency tree](#inspecting-an-installed-dependency-tree) · [Tracing why a package is installed](#tracing-why-a-package-is-installed) · [Reading current, wanted and latest versions](#reading-current-wanted-and-latest-versions) · [Checking package contents before distribution](#checking-package-contents-before-distribution) · [Passing arguments through npm scripts](#passing-arguments-through-npm-scripts) · [Recognising when npm can deduplicate packages](#recognising-when-npm-can-deduplicate-packages) · [Declaring a peer dependency for a plugin](#declaring-a-peer-dependency-for-a-plugin) |
| [Debugging with browser tools](#debugging-with-browser-tools) | [Reading a request timing breakdown](#reading-a-request-timing-breakdown) · [Conditional JavaScript breakpoints](#conditional-javascript-breakpoints) · [Investigating crossed-out CSS declarations](#investigating-crossed-out-css-declarations) · [Filtering noisy browser console output](#filtering-noisy-browser-console-output) · [Finding blocking work in a performance trace](#finding-blocking-work-in-a-performance-trace) · [Comparing retained objects across heap snapshots](#comparing-retained-objects-across-heap-snapshots) · [Distinguishing device pixels from viewport width](#distinguishing-device-pixels-from-viewport-width) · [Tracing a preference across browser storage](#tracing-a-preference-across-browser-storage) |
| [TypeScript at the boundaries](#typescript-at-the-boundaries) | [Narrowing unknown input before use](#narrowing-unknown-input-before-use) · [Discriminated unions for screen states](#discriminated-unions-for-screen-states) · [Keeping zero and empty strings during fallback](#keeping-zero-and-empty-strings-during-fallback) · [Exhaustive switches with never](#exhaustive-switches-with-never) · [Distinguishing omitted and cleared properties](#distinguishing-omitted-and-cleared-properties) · [Guarding indexed access](#guarding-indexed-access) · [Constraining property names with keyof](#constraining-property-names-with-keyof) · [Validating configuration with satisfies](#validating-configuration-with-satisfies) |
| [Python standard library tools](#python-standard-library-tools) | [Declaring command options with argparse](#declaring-command-options-with-argparse) · [Replacing file extensions with pathlib](#replacing-file-extensions-with-pathlib) · [Parsing quoted CSV fields](#parsing-quoted-csv-fields) · [Serialising readable Unicode JSON](#serialising-readable-unicode-json) · [Counting repeated values with Counter](#counting-repeated-values-with-counter) · [Grouping consecutive records with itertools](#grouping-consecutive-records-with-itertools) · [Managing temporary files with a context manager](#managing-temporary-files-with-a-context-manager) · [Selecting Python logging levels](#selecting-python-logging-levels) |
| [Clear technical documentation](#clear-technical-documentation) | [Writing a task-first heading](#writing-a-task-first-heading) · [Showing prerequisites before a procedure](#showing-prerequisites-before-a-procedure) · [Separating terminal input from output](#separating-terminal-input-from-output) · [Making placeholders unambiguous](#making-placeholders-unambiguous) · [Documenting an error with a recovery check](#documenting-an-error-with-a-recovery-check) · [Choosing a useful link label](#choosing-a-useful-link-label) · [Distinguishing requirements from optional advice](#distinguishing-requirements-from-optional-advice) · [Writing an upgrade note with a before and after](#writing-an-upgrade-note-with-a-before-and-after) |
| [Planning and delivery](#planning-and-delivery) | [Setting a work-in-progress limit](#setting-a-work-in-progress-limit) · [Defining when a task starts and finishes](#defining-when-a-task-starts-and-finishes) · [Inspecting ageing work items](#inspecting-ageing-work-items) · [Measuring throughput by finish date](#measuring-throughput-by-finish-date) · [Estimating delivery from completed work](#estimating-delivery-from-completed-work) · [Tracking blocked time within a task](#tracking-blocked-time-within-a-task) · [Spotting a growing review queue](#spotting-a-growing-review-queue) · [Making a pull policy explicit](#making-a-pull-policy-explicit) |

## Local Git history

### Reading the two columns of Git status

**Handbook skill** · Tell which changes are staged and which edits are still outside the next commit.

**How it works** · The short status format has two positions for an ordinary tracked file. The left compares the staging area with the last commit and the right compares the working file with the staging area.

**Technical detail** · Use git status --short and inspect both columns. Treat untracked and conflicted paths as separate states with their own codes.

**Example** · A writer edits a handbook chapter, stages one revision and then edits it again.

**Verify** · A staged revision with a further working edit must show MM. A clean tracked file should have no entry.

**Find it** · Why does Git say my file is both staged and unstaged?

**Workshop** · lab-tools-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-the-two-columns-of-git-status) · [Commands and code](../starters/lab-tools-01.md#reading-the-two-columns-of-git-status) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-the-two-columns-of-git-status/SKILL.md) · [Git · status](https://git-scm.com/docs/git-status) · [↑ Contents](#contents)

### Comparing staged and unstaged diffs

**Handbook skill** · Choose the comparison that answers what is saved, staged or still being edited.

**How it works** · A tracked file can have three different versions at once. The default diff compares the working file to the index, while a staged diff shows the proposed commit.

**Technical detail** · Inspect git diff, git diff --cached and git diff HEAD for a tracked path in an existing repository. Read the deletion and addition together.

**Example** · A cover title changes from Lake to River in staging and then to Ocean in the editor.

**Verify** · The cached view must show Lake becoming River. The plain diff must start at River and end at Ocean.

**Find it** · Why is git diff empty or different from the change I staged?

**Workshop** · lab-tools-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-staged-and-unstaged-diffs) · [Commands and code](../starters/lab-tools-01.md#comparing-staged-and-unstaged-diffs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-staged-and-unstaged-diffs/SKILL.md) · [Git · diff](https://git-scm.com/docs/git-diff) · [↑ Contents](#contents)

### Staging individual changes in a file

**Handbook skill** · Prepare a focused commit when a file contains two unrelated edits.

**How it works** · Patch staging lets you choose blocks of changes. A wording correction can go into one commit while a larger unfinished rewrite stays in the working copy.

**Technical detail** · Review git add -p on a tracked file. Accept only the intended hunks, inspect the staged diff and check the staged version independently.

**Example** · A guide contains a spelling fix near the top and an unfinished footer at the end.

**Verify** · Staging just the spelling fix must leave the footer in the working copy. Skipping both must leave the proposed commit empty.

**Find it** · How can I commit only some lines of a file?

**Workshop** · lab-tools-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/staging-individual-changes-in-a-file) · [Commands and code](../starters/lab-tools-01.md#staging-individual-changes-in-a-file) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/staging-individual-changes-in-a-file/SKILL.md) · [Git · add](https://git-scm.com/docs/git-add) · [↑ Contents](#contents)

### Finding when a line was introduced

**Handbook skill** · Trace a phrase through history even when commit messages never mention it.

**How it works** · A log search can inspect the patch as well as the commit message. Searching for a change in the occurrence count can reveal the first appearance or removal of a phrase.

**Technical detail** · Use git log -S with a literal string and a scoped path. Use -G for matching changed lines when the number of occurrences stays the same.

**Example** · A team wants to know when the word Sunbird entered a catalogue.

**Verify** · A wording change that keeps one Sunbird occurrence should appear with the line search and disappear from the count search.

**Find it** · Which commit added a string somewhere in this file?

**Workshop** · lab-tools-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-when-a-line-was-introduced) · [Commands and code](../starters/lab-tools-01.md#finding-when-a-line-was-introduced) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-when-a-line-was-introduced/SKILL.md) · [Git · log](https://git-scm.com/docs/git-log) · [↑ Contents](#contents)

### Tracing line history through formatting

**Handbook skill** · Look beyond a whitespace change to find the decision behind a line.

**How it works** · A recent formatter may appear as the last editor even when the value is years old. Ignoring whitespace can reveal the earlier change that set the value.

**Technical detail** · Run git blame on a small line range and compare with -w. Open the identified commit and read its surrounding changes before drawing conclusions.

**Example** · An automatic formatter indents a retry setting whose value was changed earlier.

**Verify** · The default result should identify the formatting commit. With whitespace ignored the earlier value change should appear.

**Find it** · Who changed the setting before the formatter touched every line?

**Workshop** · lab-tools-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracing-line-history-through-formatting) · [Commands and code](../starters/lab-tools-01.md#tracing-line-history-through-formatting) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracing-line-history-through-formatting/SKILL.md) · [Git · blame](https://git-scm.com/docs/git-blame) · [↑ Contents](#contents)

### Narrowing a regression with Git bisect

**Handbook skill** · Use a repeatable check to locate the first revision that introduced a problem.

**How it works** · Starting with a known good and a known bad version lets you test a revision in the middle and discard half the remaining possibilities after each reliable result.

**Technical detail** · Rehearse git bisect in a clean isolated worktree. Mark only reproducible outcomes, skip untestable revisions and finish the session with git bisect reset.

**Example** · A thumbnail test passed in revision zero and fails by revision sixteen.

**Verify** · For a first failure at nine, the checks should end with eight known good and nine known bad.

**Find it** · How do I find the commit that broke a feature without checking them all?

**Workshop** · lab-tools-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/narrowing-a-regression-with-git-bisect) · [Commands and code](../starters/lab-tools-01.md#narrowing-a-regression-with-git-bisect) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/narrowing-a-regression-with-git-bisect/SKILL.md) · [Git · bisect](https://git-scm.com/docs/git-bisect) · [↑ Contents](#contents)

### Locating earlier local branch positions

**Handbook skill** · Find a previous commit after a local branch pointer moves.

**How it works** · A local reference log records recent movements of branch tips and HEAD. An earlier entry can identify a commit that no longer appears at the top of the branch.

**Technical detail** · Inspect git reflog and preview a candidate with git show before taking any recovery action. Entries are local and can expire.

**Example** · An editor remembers a draft just before switching to the release branch.

**Verify** · The position immediately before the branch switch should reveal the sketch draft. Reading the log should leave HEAD unchanged.

**Find it** · Where did my local draft commit go after I switched branches?

**Workshop** · lab-tools-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/locating-earlier-local-branch-positions) · [Commands and code](../starters/lab-tools-01.md#locating-earlier-local-branch-positions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/locating-earlier-local-branch-positions/SKILL.md) · [Git · reflog](https://git-scm.com/docs/git-reflog) · [↑ Contents](#contents)

### Explaining ignored files

**Handbook skill** · Find the exact pattern that hides a new file from Git.

**How it works** · An ignore rule can come from more than one location. Asking Git for the matching rule is quicker than guessing from the nearest configuration file.

**Technical detail** · Use git check-ignore -v on the untracked path. Check whether Git already tracks the file before expecting an ignore rule to affect it.

**Example** · An artist cannot see a newly exported sample in a project’s file list.

**Verify** · The exported file should point to the folder rule and the source SVG should return no match.

**Find it** · Why is a new file missing from git status?

**Workshop** · lab-tools-01

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/explaining-ignored-files) · [Commands and code](../starters/lab-tools-01.md#explaining-ignored-files) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/explaining-ignored-files/SKILL.md) · [Git · check-ignore](https://git-scm.com/docs/git-check-ignore) · [↑ Contents](#contents)

## Branching and collaboration

### Interpreting ahead and behind counts

**Handbook skill** · Read which commits are local and which are only on a tracking branch.

**How it works** · A branch can be ahead and behind at the same time. It means each side contains work the other side cannot reach from its current tip.

**Technical detail** · Refresh the remote-tracking branch and compare git rev-list --left-right --count HEAD...@{upstream} using your shell’s quoting rules. Examine both histories before integrating.

**Example** · A contributor and a teammate started at the same revision and then made separate commits.

**Verify** · Two local commits and one remote commit should show both ahead two and behind one, with shared history excluded.

**Find it** · How can my branch be ahead and behind at the same time?

**Workshop** · lab-tools-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/interpreting-ahead-and-behind-counts) · [Commands and code](../starters/lab-tools-02.md#interpreting-ahead-and-behind-counts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/interpreting-ahead-and-behind-counts/SKILL.md) · [Git · branch](https://git-scm.com/docs/git-branch) · [↑ Contents](#contents)

### Inspecting a remote update with fetch

**Handbook skill** · See what a teammate published while keeping your working branch in place.

**How it works** · Fetching updates your local knowledge of a remote repository. The files on your checked-out branch stay as they were until you choose how to integrate the new commits.

**Technical detail** · Use git fetch origin with the normal tracking configuration, then inspect git log HEAD..origin/main before deciding on integration.

**Example** · A teammate updates a release guide on main while you are reviewing the previous edition.

**Verify** · After the example fetch, origin/main should point to C while the checked-out main stays at A and the editor remains unchanged.

**Find it** · Can I see a teammate’s changes without merging them yet?

**Workshop** · lab-tools-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inspecting-a-remote-update-with-fetch) · [Commands and code](../starters/lab-tools-02.md#inspecting-a-remote-update-with-fetch) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inspecting-a-remote-update-with-fetch/SKILL.md) · [Git · fetch](https://git-scm.com/docs/git-fetch) · [↑ Contents](#contents)

### Finding the merge base for review

**Handbook skill** · Isolate the edits made on a topic branch since it split from the main line.

**How it works** · Comparing two tips directly can include changes introduced only on main. Comparing the topic with their shared starting point helps reviewers focus on the proposed work.

**Technical detail** · Inspect git merge-base main topic. For a single common base, use git diff main...topic to view changes from that base to the topic tip.

**Example** · A writer changes the title on a topic branch while another writer edits the footer on main.

**Verify** · The merge-base comparison should show the title change without proposing a reversal of the footer edit.

**Find it** · Why is my pull request diff different from comparing the two branches?

**Workshop** · lab-tools-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-the-merge-base-for-review) · [Commands and code](../starters/lab-tools-02.md#finding-the-merge-base-for-review) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-the-merge-base-for-review/SKILL.md) · [Git · merge-base](https://git-scm.com/docs/git-merge-base) · [↑ Contents](#contents)

### Recognising a fast-forward merge

**Handbook skill** · Predict whether Git can integrate a branch by moving one pointer.

**How it works** · When the current tip is already an ancestor of the incoming tip, Git can move directly to the newer commit. Divergent work needs a different integration decision.

**Technical detail** · Check ancestry using git merge-base --is-ancestor before relying on git merge --ff-only. Review divergent history with collaborators.

**Example** · A catalogue branch adds two sections after the last shared commit.

**Verify** · With main at A the move to C is possible. A separate D commit on main must make the fast-forward-only request stop.

**Find it** · Why did merge ff only refuse to combine my changes?

**Workshop** · lab-tools-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recognising-a-fast-forward-merge) · [Commands and code](../starters/lab-tools-02.md#recognising-a-fast-forward-merge) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recognising-a-fast-forward-merge/SKILL.md) · [Git · merge](https://git-scm.com/docs/git-merge) · [↑ Contents](#contents)

### Reading a three-way merge conflict

**Handbook skill** · Recover the intent of both edits using the original text as a reference.

**How it works** · A conflict shows two changes that Git could not combine automatically. The common starting point helps you see whether the edits changed different parts of the same line.

**Technical detail** · Inspect the base and both versions with the diff3 conflict style. Edit a combined result, remove the markers and test before marking it resolved.

**Example** · A team renames a gallery and extends the closing time on separate branches.

**Verify** · The merged line should keep the new name and later closing time. Taking either side alone loses one change.

**Find it** · How can I resolve a conflict without losing my teammate’s edit?

**Workshop** · lab-tools-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-a-three-way-merge-conflict) · [Commands and code](../starters/lab-tools-02.md#reading-a-three-way-merge-conflict) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-a-three-way-merge-conflict/SKILL.md) · [Git · merge](https://git-scm.com/docs/git-merge) · [↑ Contents](#contents)

### Backporting a focused change

**Handbook skill** · Bring a small correction to a maintained release without importing an unrelated feature.

**How it works** · A cherry-pick applies the change from a chosen commit onto another line of history. That change can rely on a dependency missing from the older version.

**Technical detail** · Read the patch and its prerequisites first. Use an isolated maintenance branch, record the original commit reference and run the older release’s tests.

**Example** · A release needs a label correction from main but cannot include a new menu.

**Verify** · An independent wording fix should fit the maintenance branch. A missing helper should trigger review before a backport.

**Find it** · How do I bring one fix to an older release without the rest of the branch?

**Workshop** · lab-tools-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/backporting-a-focused-change) · [Commands and code](../starters/lab-tools-02.md#backporting-a-focused-change) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/backporting-a-focused-change/SKILL.md) · [Git · cherry-pick](https://git-scm.com/docs/git-cherry-pick) · [↑ Contents](#contents)

### Reverting a change on a shared branch

**Handbook skill** · Explain how a new commit can undo an earlier change while retaining the record.

**How it works** · A team may already have pulled the change. An inverse commit records the correction in public history and allows later unrelated work to remain in place.

**Technical detail** · Inspect an ordinary non-merge commit and the work that followed it. Prepare its revert on a review branch and verify the resulting behaviour before publication.

**Example** · A new colour theme made the menu hard to read. An independent help link was added later.

**Verify** · The old colour must return while the help link and original theme commit remain present.

**Find it** · How do I undo a published commit without rewriting everyone’s history?

**Workshop** · lab-tools-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reverting-a-change-on-a-shared-branch) · [Commands and code](../starters/lab-tools-02.md#reverting-a-change-on-a-shared-branch) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reverting-a-change-on-a-shared-branch/SKILL.md) · [Git · revert](https://git-scm.com/docs/git-revert) · [↑ Contents](#contents)

### Comparing two revisions of a patch series

**Handbook skill** · See what changed after someone revised a branch during review.

**How it works** · Reordering or rebasing commits can produce a list of unfamiliar IDs. A range comparison pairs similar patches so reviewers can locate actual changes between submissions.

**Technical detail** · Keep the base and tip of each submission. Run git range-diff on the two ranges and inspect unmatched or edited patches alongside the final diff.

**Example** · A contributor resubmits a two-patch export feature with a revised label and optional tests.

**Verify** · The first patch must remain paired, the label must be marked changed and the optional test should appear only in the new series.

**Find it** · How can I review just the differences after a branch was rebased?

**Workshop** · lab-tools-02

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-two-revisions-of-a-patch-series) · [Commands and code](../starters/lab-tools-02.md#comparing-two-revisions-of-a-patch-series) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-two-revisions-of-a-patch-series/SKILL.md) · [Git · range-diff](https://git-scm.com/docs/git-range-diff) · [↑ Contents](#contents)

## Command line and file paths

### Quoting paths with spaces in Bash

**Handbook skill** · Pass a file path as one argument even when its name contains spaces.

**How it works** · An unquoted variable can be split into multiple arguments by the shell. Quoting the expansion preserves one value, including spaces used in a project name.

**Technical detail** · Use double quotes around a path variable and inspect argument boundaries with printf. Keep the actual program and its arguments separate.

**Example** · A designer opens a file inside the Spring Posters folder.

**Verify** · The quoted expression must produce one argument containing the full path. Unquoted expansion splits this sample into two.

**Find it** · Why does my shell command fail on a folder name with a space?

**Workshop** · lab-tools-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/quoting-paths-with-spaces-in-bash) · [Commands and code](../starters/lab-tools-03.md#quoting-paths-with-spaces-in-bash) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/quoting-paths-with-spaces-in-bash/SKILL.md) · [Bash · Shell manual](https://man7.org/linux/man-pages/man1/bash.1.html) · [↑ Contents](#contents)

### Using an option terminator

**Handbook skill** · Handle a filename that begins with a dash without treating it as a flag.

**How it works** · Some utilities interpret names such as -n as command options. Many of them support a double dash that marks the end of the option list.

**Technical detail** · Check whether the target utility accepts -- before positional arguments. For a local relative file, an explicit ./ prefix can also disambiguate it.

**Example** · A converter needs to read a draft whose filename is -notes.txt.

**Verify** · For this sample parser, both the terminator and the relative prefix should select the same file.

**Find it** · How can I open a file whose name starts with a dash?

**Workshop** · lab-tools-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/using-an-option-terminator) · [Commands and code](../starters/lab-tools-03.md#using-an-option-terminator) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/using-an-option-terminator/SKILL.md) · [Bash · Shell manual](https://man7.org/linux/man-pages/man1/bash.1.html) · [↑ Contents](#contents)

### Matching files with shell globs

**Handbook skill** · Predict which paths a wildcard will send to a program.

**How it works** · Bash expands an unquoted wildcard against matching names in the current directory. A leading dot normally keeps a hidden file out of a star match.

**Technical detail** · Preview a glob with printf and decide whether to enable dotglob or nullglob in a controlled scope. Quote the pattern when the receiving program should interpret it itself.

**Example** · An illustrator collects SVG files from a folder with a hidden draft.

**Verify** · The default star pattern must match two visible SVGs. Quoting it passes a single literal pattern.

**Find it** · Why is my wildcard skipping hidden files?

**Workshop** · lab-tools-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/matching-files-with-shell-globs) · [Commands and code](../starters/lab-tools-03.md#matching-files-with-shell-globs) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/matching-files-with-shell-globs/SKILL.md) · [Bash · Shell manual](https://man7.org/linux/man-pages/man1/bash.1.html) · [↑ Contents](#contents)

### Understanding the working directory

**Handbook skill** · Resolve a relative name from the folder where a command starts.

**How it works** · A relative path such as assets/book.svg changes meaning when the command runs from another folder. This often explains a build that works only in one terminal.

**Technical detail** · Inspect pwd at the point of use. Supply an explicit project root or derive it from a known location before composing relative paths.

**Example** · A script expects the book illustration under the project root but sometimes starts inside scripts.

**Verify** · Starting in scripts should produce the wrong nested path unless a stable project root is provided.

**Find it** · Why does my script only work when I run it from one folder?

**Workshop** · lab-tools-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/understanding-the-working-directory) · [Commands and code](../starters/lab-tools-03.md#understanding-the-working-directory) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/understanding-the-working-directory/SKILL.md) · [Bash · Shell manual](https://man7.org/linux/man-pages/man1/bash.1.html) · [↑ Contents](#contents)

### Keeping standard output separate from diagnostics

**Handbook skill** · Let another tool read clean data while people can still see progress messages.

**How it works** · A command can write results to standard output and progress to standard error. Mixing them may turn a valid machine-readable file into unreadable text.

**Technical detail** · Send status messages to file descriptor 2. Redirect standard output separately and combine streams only when a single human-readable log is intended.

**Example** · A report generator prints a JSON object and a line saying it has finished.

**Verify** · The file must parse as one JSON object when progress uses the error stream and only standard output is captured.

**Find it** · Why does piping a script to a JSON parser break on its progress messages?

**Workshop** · lab-tools-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-standard-output-separate-from-diagnostics) · [Commands and code](../starters/lab-tools-03.md#keeping-standard-output-separate-from-diagnostics) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-standard-output-separate-from-diagnostics/SKILL.md) · [Bash · Shell manual](https://man7.org/linux/man-pages/man1/bash.1.html) · [↑ Contents](#contents)

### Reading pipeline exit status

**Handbook skill** · Detect when an early command failed even though the final stage succeeded.

**How it works** · In the usual Bash configuration a pipeline reports the last command’s status. An earlier failure can be hidden by a later formatter that exits successfully.

**Technical detail** · Enable pipefail where appropriate or inspect PIPESTATUS immediately. Account for commands that intentionally return a nonzero status for ordinary outcomes.

**Example** · A sample generator exits with status two while a formatter finishes normally.

**Verify** · With statuses 2, 0 and 0 the default result is zero and pipefail gives two. With a final three the result must be three.

**Find it** · My command failed but the build pipeline says success.

**Workshop** · lab-tools-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-pipeline-exit-status) · [Commands and code](../starters/lab-tools-03.md#reading-pipeline-exit-status) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-pipeline-exit-status/SKILL.md) · [Bash · Shell manual](https://man7.org/linux/man-pages/man1/bash.1.html) · [↑ Contents](#contents)

### Preserving argument boundaries in Bash arrays

**Handbook skill** · Build a command from a list of arguments without losing empty values or spaces.

**How it works** · Combining options into a string and splitting it again cannot reliably recover the original boundaries. A quoted array expansion preserves each element as supplied.

**Technical detail** · Construct an indexed array and use a quoted expansion of each element. Inspect the arguments with printf or a small diagnostic program.

**Example** · A presentation builder accepts a title and an optional empty subtitle.

**Verify** · The array should preserve four arguments, including one empty subtitle. The title must remain a single element.

**Find it** · How do I pass a list of shell arguments without breaking quotes?

**Workshop** · lab-tools-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/preserving-argument-boundaries-in-bash-arrays) · [Commands and code](../starters/lab-tools-03.md#preserving-argument-boundaries-in-bash-arrays) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/preserving-argument-boundaries-in-bash-arrays/SKILL.md) · [Bash · Shell manual](https://man7.org/linux/man-pages/man1/bash.1.html) · [↑ Contents](#contents)

### Scoped environment variables

**Handbook skill** · Give a command a temporary setting without changing later commands.

**How it works** · A program inherits environment entries from its parent process. A one-command assignment can override an exported value for one external program while leaving the surrounding shell unchanged.

**Technical detail** · Use NAME=value before an external command for a local override. Export deliberately when every later child process should inherit the setting.

**Example** · A site builder normally uses English but needs one French preview.

**Verify** · The temporary assignment should give the preview French and the following build English. Export should affect both.

**Find it** · How do I change an environment setting for one command only?

**Workshop** · lab-tools-03

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/scoped-environment-variables) · [Commands and code](../starters/lab-tools-03.md#scoped-environment-variables) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/scoped-environment-variables/SKILL.md) · [Bash · Shell manual](https://man7.org/linux/man-pages/man1/bash.1.html) · [↑ Contents](#contents)

## npm project maintenance

### Choosing dependency sections in package files

**Handbook skill** · Keep runtime requirements available when development tools are omitted.

**How it works** · A server may import a parser while running but use a formatter only during development. A production install that omits development tools will expose a misplaced parser.

**Technical detail** · Trace imports from the deployed entry point. Place runtime dependencies and development-only tools in the appropriate package.json sections and test an isolated runtime installation.

**Example** · A fictional server formats source files during a build and reads dates from incoming requests.

**Verify** · When development tools are omitted, a parser listed only in devDependencies should be absent but the server still needs it.

**Find it** · Why does a package work on my laptop but disappear in production?

**Workshop** · lab-tools-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-dependency-sections-in-package-files) · [Commands and code](../starters/lab-tools-04.md#choosing-dependency-sections-in-package-files) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-dependency-sections-in-package-files/SKILL.md) · [npm · Package files](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/) · [↑ Contents](#contents)

### Inspecting an installed dependency tree

**Handbook skill** · See which packages are direct requirements and which arrive through other packages.

**How it works** · A short package list can hide layers of indirect dependencies. Inspecting the installed logical tree helps explain why a module appears even though it is absent from your own manifest.

**Technical detail** · Start with npm ls --depth=0, then expand a relevant section or inspect the full logical tree. Check missing or invalid entries in the output.

**Example** · A fictitious publishing tool uses a renderer that brings its own layout utilities.

**Verify** · At depth zero only the renderer and linter should appear. Depth two must reveal the type helper under layout.

**Find it** · How do I list the packages that came with another npm package?

**Workshop** · lab-tools-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inspecting-an-installed-dependency-tree) · [Commands and code](../starters/lab-tools-04.md#inspecting-an-installed-dependency-tree) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inspecting-an-installed-dependency-tree/SKILL.md) · [npm · ls](https://docs.npmjs.com/cli/v11/commands/npm-ls) · [↑ Contents](#contents)

### Tracing why a package is installed

**Handbook skill** · Work backwards from a surprising module to the packages that requested it.

**How it works** · A module may be required by several parts of a project. Removing one parent can leave it installed because another parent still needs it.

**Technical detail** · Use npm explain with a package name or installed path and review every requesting chain. Change dependencies through the owning manifest and lockfile.

**Example** · An app uses a fictional colour utility through both a printer and an optional theme editor.

**Verify** · The printer must keep a path to colour-kit after the editor disappears. The remaining chain should be visible.

**Find it** · Which npm dependency is pulling in this unexpected package?

**Workshop** · lab-tools-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracing-why-a-package-is-installed) · [Commands and code](../starters/lab-tools-04.md#tracing-why-a-package-is-installed) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracing-why-a-package-is-installed/SKILL.md) · [npm · explain](https://docs.npmjs.com/cli/v11/commands/npm-explain) · [↑ Contents](#contents)

### Reading current, wanted and latest versions

**Handbook skill** · Distinguish a compatible update from a release outside your declared range.

**How it works** · An installed version may trail both the highest version allowed by a project and the release tagged latest. Those can be three different numbers.

**Technical detail** · Inspect npm outdated and read the requested range in package.json. Review migration guidance before changing a major-version constraint.

**Example** · A sample chart package has releases 2.1.0, 2.1.4, 2.4.0 and 3.0.0, with 3.0.0 tagged latest.

**Verify** · For a caret starting at 2.1.0 the wanted value should be 2.4.0. An exact pin keeps it at 2.1.0.

**Find it** · Why does npm outdated show a newer version than npm lets me install?

**Workshop** · lab-tools-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-current-wanted-and-latest-versions) · [Commands and code](../starters/lab-tools-04.md#reading-current-wanted-and-latest-versions) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-current-wanted-and-latest-versions/SKILL.md) · [npm · outdated](https://docs.npmjs.com/cli/v11/commands/npm-outdated) · [↑ Contents](#contents)

### Checking package contents before distribution

**Handbook skill** · Inspect which files a library would actually put into its archive.

**How it works** · A file can exist on disk yet be missing from a published package. A preview of the packed file list can reveal an absent build or an unwanted working file.

**Technical detail** · Use a narrow files list and review npm pack --dry-run --ignore-scripts after a trusted build. Check the entry point and any type declarations against that list.

**Example** · A date library declares dist/index.js as its entry and intends to distribute only dist and documentation.

**Verify** · An absent dist directory should leave the entry point missing even when the manifest names it. A built entry must appear.

**Find it** · How can I see what npm would publish before I send anything?

**Workshop** · lab-tools-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/checking-package-contents-before-distribution) · [Commands and code](../starters/lab-tools-04.md#checking-package-contents-before-distribution) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/checking-package-contents-before-distribution/SKILL.md) · [npm · pack](https://docs.npmjs.com/cli/v11/commands/npm-pack) · [↑ Contents](#contents)

### Passing arguments through npm scripts

**Handbook skill** · Send flags to the command inside a package script instead of the npm wrapper.

**How it works** · A script runner and the program it starts can both accept options. A separator makes it clear which parser should receive an application-specific flag.

**Technical detail** · Place -- before flags intended for the script. Confirm the child program’s received arguments and keep quoting appropriate for the current shell.

**Example** · A fictitious report script has a --format flag that controls its output.

**Verify** · With the separator present the child should see the flag and chosen value. Verify the child arguments in a local test.

**Find it** · How do I forward a custom flag through npm run?

**Workshop** · lab-tools-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/passing-arguments-through-npm-scripts) · [Commands and code](../starters/lab-tools-04.md#passing-arguments-through-npm-scripts) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/passing-arguments-through-npm-scripts/SKILL.md) · [npm · run](https://docs.npmjs.com/cli/v11/commands/npm-run) · [↑ Contents](#contents)

### Recognising when npm can deduplicate packages

**Handbook skill** · See why two consumers may be able to use the same installed copy.

**How it works** · If two versions satisfy different, incompatible ranges they may both be needed. Compatible ranges can allow a dependency to move up the tree and be shared.

**Technical detail** · Inspect npm dedupe --dry-run and the lockfile diff. Check peer constraints and run tests before accepting a flatter dependency tree.

**Example** · A printer uses helper 2.3.0 while an editor can accept either the same major or only major one.

**Verify** · With a compatible major one shared helper should suffice in this simplified tree. With incompatible majors two must remain.

**Find it** · Why can’t npm remove these duplicate versions of the same package?

**Workshop** · lab-tools-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/recognising-when-npm-can-deduplicate-packages) · [Commands and code](../starters/lab-tools-04.md#recognising-when-npm-can-deduplicate-packages) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/recognising-when-npm-can-deduplicate-packages/SKILL.md) · [npm · dedupe](https://docs.npmjs.com/cli/v11/commands/npm-dedupe) · [↑ Contents](#contents)

### Declaring a peer dependency for a plugin

**Handbook skill** · Tell the host application which versions of its framework a plugin supports.

**How it works** · A host application and an extension often need to agree on a framework version. Peer dependencies communicate that compatibility expectation to the package manager.

**Technical detail** · Declare a tested peer range and keep a development copy for local tests. Verify representative supported hosts and report incompatible combinations clearly.

**Example** · An editor plugin supports host majors two and three with a single shared runtime.

**Verify** · Host two and three should pass the range check. Host four must trigger a compatibility review.

**Find it** · How can I say which version of the host app my plugin works with?

**Workshop** · lab-tools-04

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/declaring-a-peer-dependency-for-a-plugin) · [Commands and code](../starters/lab-tools-04.md#declaring-a-peer-dependency-for-a-plugin) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/declaring-a-peer-dependency-for-a-plugin/SKILL.md) · [npm · Package files](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/) · [↑ Contents](#contents)

## Debugging with browser tools

### Reading a request timing breakdown

**Handbook skill** · Identify which part of a slow browser request is taking the most time.

**How it works** · A page can wait for a response before downloading much data. A small download combined with a long initial wait calls for different investigation from a large slow transfer.

**Technical detail** · Select a request in the Network panel and inspect Timing. Compare connection, waiting and content download phases across repeated runs.

**Example** · A gallery image takes a long time to appear even though the server returns a successful response.

**Verify** · With 600 ms waiting and 80 ms downloading, waiting must dominate. A faster response should leave the download as the largest phase when it exceeds the others.

**Find it** · Why is this small file taking so long to arrive in the browser?

**Workshop** · lab-tools-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/reading-a-request-timing-breakdown) · [Commands and code](../starters/lab-tools-05.md#reading-a-request-timing-breakdown) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/reading-a-request-timing-breakdown/SKILL.md) · [DevTools · network](https://developer.chrome.com/docs/devtools/network) · [↑ Contents](#contents)

### Conditional JavaScript breakpoints

**Handbook skill** · Pause a busy loop only when the value you care about appears.

**How it works** · A normal breakpoint may stop hundreds of times before the problem occurs. A condition can narrow the pause to the first matching record.

**Technical detail** · Set a conditional breakpoint at the line consuming the value. Keep the condition free of side effects and inspect local scope and the call stack when it pauses.

**Example** · A cart total goes wrong at the first line with a negative quantity.

**Verify** · An unconditional breakpoint should pause on row one. A quantity below zero must first trigger on row four.

**Find it** · Can I stop the debugger only when a variable is wrong?

**Workshop** · lab-tools-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/conditional-javascript-breakpoints) · [Commands and code](../starters/lab-tools-05.md#conditional-javascript-breakpoints) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/conditional-javascript-breakpoints/SKILL.md) · [DevTools · javascript/breakpoints](https://developer.chrome.com/docs/devtools/javascript/breakpoints) · [↑ Contents](#contents)

### Investigating crossed-out CSS declarations

**Handbook skill** · Find the winning rule when changing a style appears to have no effect.

**How it works** · The Styles panel keeps overridden declarations visible. Two matching selectors may compete on specificity even when the simpler selector appears later in the file.

**Technical detail** · Inspect the property in Computed and follow it back to Styles. Compare selectors with the same origin, importance and layer before looking at source order.

**Example** · A magazine button stays plum even though a later button rule sets it to teal.

**Verify** · In this equal-layer example the two-class selector must win when present. Disabling it should expose the teal rule.

**Find it** · My CSS property is crossed out and the button ignores my colour.

**Workshop** · lab-tools-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/investigating-crossed-out-css-declarations) · [Commands and code](../starters/lab-tools-05.md#investigating-crossed-out-css-declarations) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/investigating-crossed-out-css-declarations/SKILL.md) · [DevTools · css](https://developer.chrome.com/docs/devtools/css) · [↑ Contents](#contents)

### Filtering noisy browser console output

**Handbook skill** · Find relevant messages by combining a text filter with a severity level.

**How it works** · A page can log many unrelated messages during startup. Filtering by the feature and message level helps reveal the specific event you are investigating.

**Technical detail** · Use a consistent label for related console messages. Filter the Console by text and log level and clear filters before checking for new failures.

**Example** · A checkout developer wants to inspect only warnings from the basket module.

**Verify** · Filtering for basket and Warning should leave exactly one stock message. Clearing both filters should show four lines.

**Find it** · How do I find one warning in a browser console full of logs?

**Workshop** · lab-tools-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/filtering-noisy-browser-console-output) · [Commands and code](../starters/lab-tools-05.md#filtering-noisy-browser-console-output) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/filtering-noisy-browser-console-output/SKILL.md) · [DevTools · console](https://developer.chrome.com/docs/devtools/console) · [↑ Contents](#contents)

### Finding blocking work in a performance trace

**Handbook skill** · See how a long main-thread task can delay a click that arrives during it.

**How it works** · JavaScript already running on the main thread can delay input handling. A trace helps separate time waiting to start from time spent inside the handler.

**Technical detail** · Record a small interaction in Performance. Inspect the input event, the preceding main-thread task and its call tree before moving or splitting work.

**Example** · A photo grid parses a large catalogue just as someone clicks a filter.

**Verify** · A click at 40 ms during a task ending at 160 ms waits 120 ms before this simplified handler can begin.

**Find it** · Why does a button feel slow even though its click handler is fast?

**Workshop** · lab-tools-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/finding-blocking-work-in-a-performance-trace) · [Commands and code](../starters/lab-tools-05.md#finding-blocking-work-in-a-performance-trace) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/finding-blocking-work-in-a-performance-trace/SKILL.md) · [DevTools · performance](https://developer.chrome.com/docs/devtools/performance) · [↑ Contents](#contents)

### Comparing retained objects across heap snapshots

**Handbook skill** · Look for objects that remain reachable after a panel closes repeatedly.

**How it works** · Allocation during an interaction is normal. When the same objects remain reachable after cleanup and collection, a reference can keep a retired panel in memory.

**Technical detail** · Compare snapshots taken at equivalent idle states after repeated open and close cycles. Inspect retaining paths and remove unwanted listeners or references.

**Example** · A preview panel attaches an event listener each time it opens.

**Verify** · After five closed panels the leaky model retains five. With cleanup the count should return to its original baseline.

**Find it** · How do I tell whether my web app is leaking memory when I close a view?

**Workshop** · lab-tools-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/comparing-retained-objects-across-heap-snapshots) · [Commands and code](../starters/lab-tools-05.md#comparing-retained-objects-across-heap-snapshots) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/comparing-retained-objects-across-heap-snapshots/SKILL.md) · [DevTools · memory-problems](https://developer.chrome.com/docs/devtools/memory-problems) · [↑ Contents](#contents)

### Distinguishing device pixels from viewport width

**Handbook skill** · Understand why a high-resolution phone can still show a narrow layout.

**How it works** · Responsive width queries usually use CSS pixels. A higher device pixel ratio can increase image resolution without giving the layout more CSS space.

**Technical detail** · Use Device Mode to set a CSS viewport and device pixel ratio independently. Check a real device for touch behaviour, performance and browser-specific layout.

**Example** · A shop switches to two columns at a 480 CSS pixel viewport.

**Verify** · At 390 CSS pixels and ratio three, the raster width is 1,170 pixels but the example must still use one column.

**Find it** · My phone has lots of pixels so why does it get the mobile layout?

**Workshop** · lab-tools-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-device-pixels-from-viewport-width) · [Commands and code](../starters/lab-tools-05.md#distinguishing-device-pixels-from-viewport-width) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-device-pixels-from-viewport-width/SKILL.md) · [DevTools · device-mode](https://developer.chrome.com/docs/devtools/device-mode) · [↑ Contents](#contents)

### Tracing a preference across browser storage

**Handbook skill** · Find out why a display setting survives some visits but disappears on others.

**How it works** · Page memory, session storage and local storage have different lifetimes. Looking at the storage area alongside the current origin helps explain inconsistent behaviour.

**Technical detail** · Inspect the Application panel for the active origin and test a reload and an independent new tab. Handle unavailable storage and user-cleared data gracefully.

**Example** · A reader chooses a larger font and wants to know when it returns to the default.

**Verify** · A reload should keep session storage. A fresh independent tab should share local storage but start with its own session storage.

**Find it** · Why does my app forget a setting in a new tab?

**Workshop** · lab-tools-05

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracing-a-preference-across-browser-storage) · [Commands and code](../starters/lab-tools-05.md#tracing-a-preference-across-browser-storage) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracing-a-preference-across-browser-storage/SKILL.md) · [DevTools · application](https://developer.chrome.com/docs/devtools/application) · [↑ Contents](#contents)

## TypeScript at the boundaries

### Narrowing unknown input before use

**Handbook skill** · Check an unfamiliar value before asking it to behave like a string.

**How it works** · A type assertion can tell TypeScript to trust your assumption, but it does not change the received data. A runtime check can take a separate path for unexpected values.

**Technical detail** · Treat external values as unknown and narrow them with an appropriate guard. Preserve a useful fallback for unsupported input shapes.

**Example** · A label printer receives a title that might be a string, number or missing value.

**Verify** · The string should become uppercase. A number and a missing value must both select the fallback without attempting a string method.

**Find it** · Why does my TypeScript cast compile and then crash at runtime?

**Workshop** · lab-tools-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/narrowing-unknown-input-before-use) · [Commands and code](../starters/lab-tools-06.md#narrowing-unknown-input-before-use) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/narrowing-unknown-input-before-use/SKILL.md) · [TypeScript · Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [↑ Contents](#contents)

### Discriminated unions for screen states

**Handbook skill** · Give each screen state only the fields it can actually display.

**How it works** · Separate loading, success and failure flags can disagree with each other. One state tag selects a precise shape so a success always carries data and an error carries a message.

**Technical detail** · Use a union of object types with distinct literal tags. Narrow on the tag before reading the data or error fields.

**Example** · A ticket screen needs to show either progress, a seat assignment or a retry message.

**Verify** · The ready state must include a seat. The failed state must include an explanation without showing the previous seat.

**Find it** · How can I stop my UI being loading and failed at the same time?

**Workshop** · lab-tools-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/discriminated-unions-for-screen-states) · [Commands and code](../starters/lab-tools-06.md#discriminated-unions-for-screen-states) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/discriminated-unions-for-screen-states/SKILL.md) · [TypeScript · Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [↑ Contents](#contents)

### Keeping zero and empty strings during fallback

**Handbook skill** · Choose defaults without discarding a meaningful zero or empty label.

**How it works** · A truthiness check treats several useful values as absent. A nullish fallback steps in only when the input is null or missing.

**Technical detail** · Use nullish coalescing when zero, false or an empty string are valid inputs. Validate invalid values separately from defaulting.

**Example** · An animation editor allows a delay of zero for immediate playback.

**Verify** · A delay of zero must stay zero with the nullish operator. Both expressions should use 300 for a missing value.

**Find it** · Why is my zero setting replaced by the default in JavaScript?

**Workshop** · lab-tools-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/keeping-zero-and-empty-strings-during-fallback) · [Commands and code](../starters/lab-tools-06.md#keeping-zero-and-empty-strings-during-fallback) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/keeping-zero-and-empty-strings-during-fallback/SKILL.md) · [TypeScript · Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [↑ Contents](#contents)

### Exhaustive switches with never

**Handbook skill** · Make a new variant visible to the compiler when an old switch forgets to handle it.

**How it works** · A catch-all default can silently hide a new case. An assignment to never only succeeds once every case in the declared union has been handled.

**Technical detail** · Use a never check in a fully typed switch after narrowing each case. Run the type checker when changing the union and still validate data at runtime.

**Example** · A file converter adds WebP to a previously complete list of JPG and PNG formats.

**Verify** · A union containing WebP with no WebP branch must leave that type at the default. Adding the case should restore never.

**Find it** · How do I get TypeScript to warn me when I forget a new enum case?

**Workshop** · lab-tools-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/exhaustive-switches-with-never) · [Commands and code](../starters/lab-tools-06.md#exhaustive-switches-with-never) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/exhaustive-switches-with-never/SKILL.md) · [TypeScript · Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [↑ Contents](#contents)

### Distinguishing omitted and cleared properties

**Handbook skill** · Model the difference between leaving a field unchanged and clearing it.

**How it works** · A patch that omits a nickname usually means keep its old value. Sending an explicit null can mean clear it, while a normal string replaces it.

**Technical detail** · Model the patch with an optional property whose value permits null. Use exactOptionalPropertyTypes to distinguish an absent property from an explicit undefined where needed.

**Example** · A profile editor updates only the nickname field of a fictional account.

**Verify** · Omitting the key keeps Sky, null removes it and the new text changes the value to River.

**Find it** · How do I clear a field without treating every missing property as empty?

**Workshop** · lab-tools-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-omitted-and-cleared-properties) · [Commands and code](../starters/lab-tools-06.md#distinguishing-omitted-and-cleared-properties) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-omitted-and-cleared-properties/SKILL.md) · [TypeScript · Exact optional properties](https://www.typescriptlang.org/tsconfig/exactOptionalPropertyTypes.html) · [↑ Contents](#contents)

### Guarding indexed access

**Handbook skill** · Handle a missing dictionary key before using its value.

**How it works** · A lookup written with a string key can fail even when every stored value is a valid object. The key supplied at runtime might never have been inserted.

**Technical detail** · Enable noUncheckedIndexedAccess where appropriate. Check the retrieved value and provide a missing-item branch before reading its properties.

**Example** · A print shop looks up a paper size in a small dictionary.

**Verify** · A4 should resolve to 210 mm. An unsupported label must reach the missing-size response.

**Find it** · Why is TypeScript telling me this lookup might be undefined?

**Workshop** · lab-tools-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/guarding-indexed-access) · [Commands and code](../starters/lab-tools-06.md#guarding-indexed-access) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/guarding-indexed-access/SKILL.md) · [TypeScript · Indexed access](https://www.typescriptlang.org/tsconfig/noUncheckedIndexedAccess.html) · [↑ Contents](#contents)

### Constraining property names with keyof

**Handbook skill** · Limit a reusable field picker to keys that exist on the supplied object.

**How it works** · A free-form string can name anything. A key constrained to the object’s own declared fields lets TypeScript connect the selected name to the corresponding value type.

**Technical detail** · Define a generic helper with K extending keyof T and return T[K]. Check untrusted string input before passing it to this typed interface.

**Example** · An exhibit index can sort a record by its title or year but has no rating field.

**Verify** · The year selection should give a number, title a string and rating a compile-time error for this declared record.

**Find it** · Can I make a reusable function accept only real property names?

**Workshop** · lab-tools-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/constraining-property-names-with-keyof) · [Commands and code](../starters/lab-tools-06.md#constraining-property-names-with-keyof) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/constraining-property-names-with-keyof/SKILL.md) · [TypeScript · Keyof](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html) · [↑ Contents](#contents)

### Validating configuration with satisfies

**Handbook skill** · Catch missing configuration entries while retaining useful inferred types.

**How it works** · A configuration object can be checked against an expected shape without forcing each field to become its broadest allowed type. This helps when each variant has a different representation.

**Technical detail** · Use satisfies with a Record of required keys. Inspect missing and misspelled keys and keep literal values with as const when appropriate.

**Example** · A theme needs an ink colour as text and a paper colour as a numeric tuple.

**Verify** · The complete palette should preserve the text value for ink. A misspelled paper key or missing colour must be flagged.

**Find it** · How do I type check a config object without losing auto completion?

**Workshop** · lab-tools-06

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/validating-configuration-with-satisfies) · [Commands and code](../starters/lab-tools-06.md#validating-configuration-with-satisfies) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/validating-configuration-with-satisfies/SKILL.md) · [TypeScript · Satisfies](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-9.html) · [↑ Contents](#contents)

## Python standard library tools

### Declaring command options with argparse

**Handbook skill** · Give a Python script clear defaults and feedback for unsupported options.

**How it works** · A script can describe the values it accepts once and let the parser generate help and errors. This keeps validation near the command interface.

**Technical detail** · Add named options with argparse, declare choices and parse before starting work. Test both omitted and rejected values.

**Example** · A converter can produce a text file or JSON and defaults to text.

**Verify** · No format should use text, json should be accepted and xml should produce a usage error before conversion.

**Find it** · How do I give a Python script a help menu and valid options?

**Workshop** · lab-tools-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/declaring-command-options-with-argparse) · [Commands and code](../starters/lab-tools-07.md#declaring-command-options-with-argparse) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/declaring-command-options-with-argparse/SKILL.md) · [Python · argparse](https://docs.python.org/3/library/argparse.html) · [↑ Contents](#contents)

### Replacing file extensions with pathlib

**Handbook skill** · Change the final extension while keeping folders and earlier dots intact.

**How it works** · Splitting a full path at its first dot can lose a version number or part of a directory name. A path object knows which part belongs to the final filename.

**Technical detail** · Use Path.with_suffix for one extension and inspect suffixes for multi-part formats. Building a new path alone does not rename or convert a file.

**Example** · A publisher prepares image previews for three assets with unusual names.

**Verify** · A file named cover.v2.png must become cover.v2.webp. The dotted parent directory must remain unchanged.

**Find it** · How do I replace just the last extension in a Python file path?

**Workshop** · lab-tools-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/replacing-file-extensions-with-pathlib) · [Commands and code](../starters/lab-tools-07.md#replacing-file-extensions-with-pathlib) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/replacing-file-extensions-with-pathlib/SKILL.md) · [Python · pathlib](https://docs.python.org/3/library/pathlib.html) · [↑ Contents](#contents)

### Parsing quoted CSV fields

**Handbook skill** · Keep a comma inside a field from turning into a new column.

**How it works** · A CSV row can contain a title with punctuation or an escaped quote. Splitting at every comma ignores the quoting rules that protect these values.

**Technical detail** · Use csv.reader or DictReader with the expected dialect and open text files with newline set to an empty string. Validate the number and names of fields.

**Example** · A book catalogue contains the title Sea, Sky in a single quoted field.

**Verify** · With CSV rules the row should have three fields and the title must include the comma.

**Find it** · Why does my CSV importer put the year in the wrong column?

**Workshop** · lab-tools-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/parsing-quoted-csv-fields) · [Commands and code](../starters/lab-tools-07.md#parsing-quoted-csv-fields) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/parsing-quoted-csv-fields/SKILL.md) · [Python · csv](https://docs.python.org/3/library/csv.html) · [↑ Contents](#contents)

### Serialising readable Unicode JSON

**Handbook skill** · Choose how non-ASCII characters appear in a JSON file without changing their meaning.

**How it works** · A JSON document can store a character directly or describe it with an escape sequence. Both should decode to the same text with a correct reader.

**Technical detail** · Use json.dumps with ensure_ascii set to False for human-readable UTF-8 files. Set the file encoding explicitly and test the round trip.

**Example** · A station list contains the city name Malmö.

**Verify** · Both forms must decode to Malmö. The escaped version should use a Unicode escape for the last letter.

**Find it** · Why does my JSON file show backslash u instead of accents?

**Workshop** · lab-tools-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/serialising-readable-unicode-json) · [Commands and code](../starters/lab-tools-07.md#serialising-readable-unicode-json) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/serialising-readable-unicode-json/SKILL.md) · [Python · json](https://docs.python.org/3/library/json.html) · [↑ Contents](#contents)

### Counting repeated values with Counter

**Handbook skill** · Find the most frequent items without updating a dictionary by hand.

**How it works** · A frequency table gives one entry per distinct item. Counting each spelling exactly can split values that a person considers the same.

**Technical detail** · Normalise values only under an explicit policy, then use collections.Counter and most_common. Define tie ordering when downstream consumers depend on it.

**Example** · A bakery records tea orders with mixed capitalisation.

**Verify** · Case folding should combine Tea and tea into three orders while coffee stays at two.

**Find it** · How do I count repeated words and find the most common one in Python?

**Workshop** · lab-tools-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/counting-repeated-values-with-counter) · [Commands and code](../starters/lab-tools-07.md#counting-repeated-values-with-counter) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/counting-repeated-values-with-counter/SKILL.md) · [Python · collections](https://docs.python.org/3/library/collections.html) · [↑ Contents](#contents)

### Grouping consecutive records with itertools

**Handbook skill** · Spot when repeated keys are split into separate runs.

**How it works** · Python’s groupby groups neighbouring values with the same key. A later occurrence after another group starts a new run unless you first arrange the data by that key.

**Technical detail** · Use itertools.groupby on the original stream for consecutive runs or sort by the same key for whole-key groups. Consume each group before advancing the iterator.

**Example** · A printer processes pages in the order blue, blue, red, blue, red.

**Verify** · Original order should make four runs. Sorting by ink should make two groups with counts three and two.

**Find it** · Why does Python groupby give me the same key several times?

**Workshop** · lab-tools-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/grouping-consecutive-records-with-itertools) · [Commands and code](../starters/lab-tools-07.md#grouping-consecutive-records-with-itertools) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/grouping-consecutive-records-with-itertools/SKILL.md) · [Python · itertools](https://docs.python.org/3/library/itertools.html) · [↑ Contents](#contents)

### Managing temporary files with a context manager

**Handbook skill** · Follow when a temporary workspace exists and when it is cleaned up.

**How it works** · A conversion may create a temporary preview and a final file. Keeping both in the scratch folder can make the finished result disappear at cleanup.

**Technical detail** · Use tempfile.TemporaryDirectory as a context manager. Close open files and copy the intended output to a separate destination before leaving the scope.

**Example** · A writing tool builds thumbnails and one finished cover in a temporary directory.

**Verify** · After normal cleanup the scratch files should disappear. A separately saved cover should remain available.

**Find it** · Why did the file my Python script created disappear when the function ended?

**Workshop** · lab-tools-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/managing-temporary-files-with-a-context-manager) · [Commands and code](../starters/lab-tools-07.md#managing-temporary-files-with-a-context-manager) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/managing-temporary-files-with-a-context-manager/SKILL.md) · [Python · tempfile](https://docs.python.org/3/library/tempfile.html) · [↑ Contents](#contents)

### Selecting Python logging levels

**Handbook skill** · Choose which messages reach a handler without deleting useful diagnostics.

**How it works** · A logger can reject an event before a handler sees it. The handler can also impose a stricter threshold for a particular destination.

**Technical detail** · Set deliberate logger and handler levels and check propagation. Keep routine details at debug or info and reserve higher levels for actionable events.

**Example** · A local import script sends progress and errors to one console handler.

**Verify** · With the logger at Info and handler at Warning, only the warning and error should reach this console.

**Find it** · Why are my Python debug messages missing from the console?

**Workshop** · lab-tools-07

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/selecting-python-logging-levels) · [Commands and code](../starters/lab-tools-07.md#selecting-python-logging-levels) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/selecting-python-logging-levels/SKILL.md) · [Python · logging](https://docs.python.org/3/library/logging.html) · [↑ Contents](#contents)

## Clear technical documentation

### Writing a task-first heading

**Handbook skill** · Help someone scanning a page recognise the action they need.

**How it works** · A heading like Settings can hide several different tasks. A short action and its object identify which section to open without reading the surrounding text.

**Technical detail** · Use task verbs for procedures and stable nouns for references. Read the headings alone and check that neighbouring tasks are distinguishable.

**Example** · A support page covers exporting, sharing and deleting a report.

**Verify** · The task-based contents should identify the CSV export without requiring readers to open all three sections.

**Find it** · How do I make documentation headings easier to scan?

**Workshop** · lab-tools-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-a-task-first-heading) · [Commands and code](../starters/lab-tools-08.md#writing-a-task-first-heading) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/writing-a-task-first-heading/SKILL.md) · [Google · Developer documentation](https://developers.google.com/style) · [↑ Contents](#contents)

### Showing prerequisites before a procedure

**Handbook skill** · Tell people what they need before they invest time in a long setup.

**How it works** · Finding out about missing access on the final step creates needless rework. Separate what a person must already have from what the instructions will create.

**Technical detail** · State the supported environment and permissions early. Include a small read-only check for the most common missing prerequisite.

**Example** · A guide shows editors how to publish an issue from a shared workspace.

**Verify** · A viewer should see the editor prerequisite before the publishing steps. An editor with a workspace can continue.

**Find it** · What should I put at the start of a setup guide so nobody gets stuck halfway?

**Workshop** · lab-tools-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/showing-prerequisites-before-a-procedure) · [Commands and code](../starters/lab-tools-08.md#showing-prerequisites-before-a-procedure) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/showing-prerequisites-before-a-procedure/SKILL.md) · [Google · Developer documentation](https://developers.google.com/style) · [↑ Contents](#contents)

### Separating terminal input from output

**Handbook skill** · Make a command safe to copy without grabbing prompts or printed results.

**How it works** · A transcript can mix what a reader should type with what the tool prints. Two labelled blocks make the input clear and let the reader compare their result.

**Technical detail** · Keep shell prompts out of copyable commands. Put example output in its own block and label any values that vary by environment.

**Example** · A beginner follows a guide that checks the installed Node.js version.

**Verify** · The separated version must provide only node --version for copying. Version digits belong in example output.

**Find it** · Why does a copied terminal example include a dollar sign and output?

**Workshop** · lab-tools-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/separating-terminal-input-from-output) · [Commands and code](../starters/lab-tools-08.md#separating-terminal-input-from-output) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/separating-terminal-input-from-output/SKILL.md) · [Google · Developer documentation](https://developers.google.com/style) · [↑ Contents](#contents)

### Making placeholders unambiguous

**Handbook skill** · Make it obvious which parts of a sample command the reader must replace.

**How it works** · An unfamiliar word in a command can look like literal text. A visible substitution and a complete fictional example help people adapt a command with confidence.

**Technical detail** · Name placeholders consistently, explain permitted values and provide a fully substituted example next to the template. Use fictional, non-sensitive names.

**Example** · A report script accepts a short workspace identifier.

**Verify** · The identifier river-7 should produce an example using river-7. Spaces must prompt an explanation of the naming rule.

**Find it** · Which parts of this example command am I supposed to change?

**Workshop** · lab-tools-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/making-placeholders-unambiguous) · [Commands and code](../starters/lab-tools-08.md#making-placeholders-unambiguous) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/making-placeholders-unambiguous/SKILL.md) · [Google · Developer documentation](https://developers.google.com/style) · [↑ Contents](#contents)

### Documenting an error with a recovery check

**Handbook skill** · Help a reader recognise a known failure, fix it and confirm the result.

**How it works** · An error message is searchable, but copying it alone tells people little about what to do next. A diagnosis and a confirmation step make a troubleshooting entry actionable.

**Technical detail** · Use the exact stable part of the message as a heading. Include likely causes, a read-only check, the smallest corrective step and the expected result.

**Example** · A handbook preview sometimes fails to start or opens with no articles.

**Verify** · A busy port should lead to a port check. Missing chapters should lead to a content check and a new article count.

**Find it** · How do I write troubleshooting docs that tell the reader whether a fix worked?

**Workshop** · lab-tools-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/documenting-an-error-with-a-recovery-check) · [Commands and code](../starters/lab-tools-08.md#documenting-an-error-with-a-recovery-check) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/documenting-an-error-with-a-recovery-check/SKILL.md) · [Google · Developer documentation](https://developers.google.com/style) · [↑ Contents](#contents)

### Choosing a useful link label

**Handbook skill** · Make the destination understandable even when a link is read out of context.

**How it works** · A list of identical “here” links gives a reader few clues about what to open. A specific label can include the task and the type of resource involved.

**Technical detail** · Read the links as a standalone list. Name the destination and include important file formats when a link starts a download.

**Example** · A course page offers an installation guide, a template and a worked example.

**Verify** · Only one descriptive label should mention the spreadsheet and its file type. Each label should identify its own destination.

**Find it** · How can I replace click here links with something clearer?

**Workshop** · lab-tools-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/choosing-a-useful-link-label) · [Commands and code](../starters/lab-tools-08.md#choosing-a-useful-link-label) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/choosing-a-useful-link-label/SKILL.md) · [Google · Developer documentation](https://developers.google.com/style) · [↑ Contents](#contents)

### Distinguishing requirements from optional advice

**Handbook skill** · Tell readers which steps block progress and which simply improve the experience.

**How it works** · When every tip uses the same imperative wording, optional work can feel compulsory. Explicit conditions help people finish a minimum working setup first.

**Technical detail** · State required actions plainly, identify optional improvements and explain when a conditional step applies. Verify the shortest supported route through the guide.

**Example** · A team publishes setup instructions with an optional editor extension and a conditional language pack.

**Verify** · The base installation must always remain. The language pack should appear only for French and the editor add-on should stay optional.

**Find it** · Which of these setup steps can I safely skip?

**Workshop** · lab-tools-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/distinguishing-requirements-from-optional-advice) · [Commands and code](../starters/lab-tools-08.md#distinguishing-requirements-from-optional-advice) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/distinguishing-requirements-from-optional-advice/SKILL.md) · [Google · Developer documentation](https://developers.google.com/style) · [↑ Contents](#contents)

### Writing an upgrade note with a before and after

**Handbook skill** · Show a reader exactly how an old configuration should change in a new release.

**How it works** · A release note saying the configuration changed leaves readers to search for the replacement. A small paired example can explain both the new name and any change in units.

**Technical detail** · State the affected version range, old behaviour, replacement and a verification step. Include migration defaults and known exceptions when they matter.

**Example** · A fictional renderer changes its delay option from seconds to milliseconds in version two.

**Verify** · A value of three seconds must become 3000 milliseconds. Zero must remain zero after migration.

**Find it** · How do I write migration notes that show the exact change someone needs to make?

**Workshop** · lab-tools-08

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/writing-an-upgrade-note-with-a-before-and-after) · [Commands and code](../starters/lab-tools-08.md#writing-an-upgrade-note-with-a-before-and-after) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/writing-an-upgrade-note-with-a-before-and-after/SKILL.md) · [Google · Developer documentation](https://developers.google.com/style) · [↑ Contents](#contents)

## Planning and delivery

### Setting a work-in-progress limit

**Handbook skill** · Make it clear when to start a task and when to help finish one already open.

**How it works** · Taking on another ticket can slow the whole queue when several items already await review. A visible limit makes room for a conversation about finishing work.

**Technical detail** · Define which columns count as started but unfinished and agree a limit. Count waiting and blocked work within that boundary before pulling another item.

**Example** · A small team has two active changes and one waiting for review.

**Verify** · At a limit of three with one item in review, the team should finish or unblock work before starting more.

**Find it** · How do I stop the team starting lots of tasks and finishing none?

**Workshop** · lab-tools-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/setting-a-work-in-progress-limit) · [Commands and code](../starters/lab-tools-09.md#setting-a-work-in-progress-limit) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/setting-a-work-in-progress-limit/SKILL.md) · [The Kanban Guide · Flow measures](https://kanbanguides.org/the-kanban-guide/) · [↑ Contents](#contents)

### Defining when a task starts and finishes

**Handbook skill** · Measure elapsed work time from agreed events on the same workflow.

**How it works** · A task can sit in a request list before anyone starts it. Counting from request day versus active start day answers different questions about the wait.

**Technical detail** · Write down the start and finish policies, keep event timestamps and use a consistent calendar. Report customer lead time separately from cycle time.

**Example** · A request arrives on day one, work begins later and the result ships on day ten.

**Verify** · At a day-four start, the delivery takes six elapsed days after work begins and nine since the request arrived.

**Find it** · What is the difference between lead time and cycle time on a ticket?

**Workshop** · lab-tools-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/defining-when-a-task-starts-and-finishes) · [Commands and code](../starters/lab-tools-09.md#defining-when-a-task-starts-and-finishes) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/defining-when-a-task-starts-and-finishes/SKILL.md) · [The Kanban Guide · Flow measures](https://kanbanguides.org/the-kanban-guide/) · [↑ Contents](#contents)

### Inspecting ageing work items

**Handbook skill** · Spot unfinished tasks whose wait is growing unusually long.

**How it works** · A chart of completed work never shows a task that is still stuck. Measuring age from the start date keeps those items in view during planning.

**Technical detail** · For each unfinished item compute current time minus start time. Display age beside a historical expectation and investigate the oldest items with the team.

**Example** · A newsroom has an article, an illustration and a fact check at different stages.

**Verify** · On day ten an article started on day two should be eight days old, while a completed illustration should be excluded.

**Find it** · How do I find tickets that have been stuck for too long?

**Workshop** · lab-tools-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/inspecting-ageing-work-items) · [Commands and code](../starters/lab-tools-09.md#inspecting-ageing-work-items) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/inspecting-ageing-work-items/SKILL.md) · [The Kanban Guide · Flow measures](https://kanbanguides.org/the-kanban-guide/) · [↑ Contents](#contents)

### Measuring throughput by finish date

**Handbook skill** · Count the work completed in a chosen period without counting partial progress.

**How it works** · Starting ten changes does not mean ten were delivered. Counting items that reached the finish boundary gives the team a clear view of delivery volume.

**Technical detail** · Choose a fixed time window and count distinct completions using the agreed definition of done. Review changes in work size before comparing periods.

**Example** · A release team closes items on days 1, 3, 3, 7, 8, 10 and 14.

**Verify** · Days one through seven should include four deliveries. Days eight through fourteen should include three.

**Find it** · How many tasks did we actually finish this week?

**Workshop** · lab-tools-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/measuring-throughput-by-finish-date) · [Commands and code](../starters/lab-tools-09.md#measuring-throughput-by-finish-date) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/measuring-throughput-by-finish-date/SKILL.md) · [The Kanban Guide · Flow measures](https://kanbanguides.org/the-kanban-guide/) · [↑ Contents](#contents)

### Estimating delivery from completed work

**Handbook skill** · Use past completion times to describe a likely range rather than promising a date.

**How it works** · A team may have finished most comparable tasks within a week and a few much later. A percentile gives a concrete way to describe the observed spread.

**Technical detail** · Use a consistent set of completed tasks and document the percentile convention. Pair the elapsed time with an estimated probability and revisit the forecast as work changes.

**Example** · A service team has ten recent cycle times ranging from two to fifteen days.

**Verify** · At 80 percent the eighth sorted observation should be seven days. At 90 percent it should be ten.

**Find it** · How do we give a realistic delivery estimate using our past tickets?

**Workshop** · lab-tools-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/estimating-delivery-from-completed-work) · [Commands and code](../starters/lab-tools-09.md#estimating-delivery-from-completed-work) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/estimating-delivery-from-completed-work/SKILL.md) · [The Kanban Guide · Flow measures](https://kanbanguides.org/the-kanban-guide/) · [↑ Contents](#contents)

### Tracking blocked time within a task

**Handbook skill** · See how much elapsed time a task spends waiting on a dependency.

**How it works** · A change can take eight days from start to finish even if the team works on it for only two. Separating recorded waiting intervals highlights where help could matter.

**Technical detail** · Record block start and end events. Merge overlapping intervals before adding their durations and keep all waiting time in the full cycle measure.

**Example** · A release waits for artwork on days two to five and an approval during a second interval.

**Verify** · Two identical three-day intervals should count as three blocked days in total.

**Find it** · How can I count delays without counting overlapping blockers twice?

**Workshop** · lab-tools-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/tracking-blocked-time-within-a-task) · [Commands and code](../starters/lab-tools-09.md#tracking-blocked-time-within-a-task) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/tracking-blocked-time-within-a-task/SKILL.md) · [The Kanban Guide · Flow measures](https://kanbanguides.org/the-kanban-guide/) · [↑ Contents](#contents)

### Spotting a growing review queue

**Handbook skill** · Tell when work is entering a stage faster than people can finish it.

**How it works** · Even a busy review team can fall behind if more work arrives than leaves. The number waiting each day reveals whether the gap is shrinking.

**Technical detail** · Track arrivals, departures and open items at the same boundary. Compare trends over several periods and check for oversized or blocked reviews.

**Example** · Three changes enter review every day. The team starts with four waiting.

**Verify** · At two reviews per day the queue should grow from four to nine. At five it must never drop below zero.

**Find it** · Why is the review queue growing when everyone is busy?

**Workshop** · lab-tools-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/spotting-a-growing-review-queue) · [Commands and code](../starters/lab-tools-09.md#spotting-a-growing-review-queue) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/spotting-a-growing-review-queue/SKILL.md) · [The Kanban Guide · Flow measures](https://kanbanguides.org/the-kanban-guide/) · [↑ Contents](#contents)

### Making a pull policy explicit

**Handbook skill** · Decide which ready item can move next under a shared team agreement.

**How it works** · A queue can mix work that is ready with work that still needs input. A visible selection rule reduces confusion about why one item moves before another.

**Technical detail** · Specify eligibility, ordering, exceptions and the owner of a blocked item. Revisit the policy with the team when exceptions become frequent.

**Example** · A publication desk pulls the oldest ready article unless an approved correction needs priority.

**Verify** · An unready article must stay in place. An approved correction should take precedence under this desk’s stated policy.

**Find it** · How do we decide what task to pick next when several are waiting?

**Workshop** · lab-tools-09

[Try the example](https://laabh-gupta.github.io/ai-assisted-development-handbook/#/skill/making-a-pull-policy-explicit) · [Commands and code](../starters/lab-tools-09.md#making-a-pull-policy-explicit) · [Skill file](https://laabh-gupta.github.io/ai-assisted-development-handbook/skills/making-a-pull-policy-explicit/SKILL.md) · [The Kanban Guide · Flow measures](https://kanbanguides.org/the-kanban-guide/) · [↑ Contents](#contents)
