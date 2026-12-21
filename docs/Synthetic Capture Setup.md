# Synthetic Capture Setup

Status: checkpoint after P03-CLI-R1, December 21, 2026. Live CLI prompt,
completion, interruption and one mid-turn redirection have been observed with
the reviewed Windows launcher override. There are sixteen private markers and
nine receipts, including one offline receipt. Desktop capture remains unverified;
an early-interruption prompt gap remains unresolved. Multiline/Unicode testing
is next. SBW-5 remains In Progress.
Related methodology: [Synthetic Capture Probe](Synthetic%20Capture%20Probe.md).

The setup and diagnostic history below preserves earlier decisions and pending
states at the time they were recorded. It is not a current activation runbook.
The original chat and command were superseded by the project-chat binding and
Windows override documented later. The current allowed pilot chat is
`01a213c9-b752-78b1-b067-d32fa003805a`; do not reactivate historical candidates.

## Initial setup reviewed November 25

A fresh local chat, **SBW synthetic capture pilot**, is created and idle. It has
only an invented bootstrap instruction and a short readiness response. Keep this
planning chat for decisions and results. The test chat was not forked from it.
The bootstrap is intentionally outside the future capture window.

The first stage covers ordinary prompts/completion, multiline text, steering and
interruption. Compaction, long pauses, restarts and broader testing are deferred
until we measure basic capture and usage. No database, screenshots, network
transmission by the recorder or process-mining export is included.

## Exact private locations

| Item | Value |
| --- | --- |
| Test chat ID | `01a21336-a18c-7321-a970-019a8bba8c8b` |
| Test working directory, confirmed by app metadata | `C:\Users\Shari\Documents\Codex\2026-11-25\sbw-synthetic-capture-pilot` |
| Private data root | `C:\Users\Shari\AppData\Local\ShariBenkoWorkflow\synthetic-probe\run-2026-11-25` |
| Interpreter | `C:\Program Files\nodejs\node.exe` |
| Frozen handler under data root | `runtime\scripts\capture-probe.mjs` |
| Receipts under data root | `receipts` |
| Inactive candidate under data root | `evidence\hooks.review.json` |
| Offline preflight report under data root | `evidence\preflight.json` |
| Active original configuration | Test working directory plus `.codex\hooks.json` |

The handler's location includes `runtime\scripts` deliberately: its repository
boundary check treats the script's parent directory as protected. Receipts are
outside `runtime`, so the frozen copy can write them while still refusing Git
storage. The earlier `bin` layout would reject sibling receipts and is superseded.

## Reviewed bytes and proposed settings

The handler is copied unchanged from merged PR #10, main commit
`622b1328de0713b0ebf1e97ee5681876a4a59827`.

- Handler SHA-256:
  `1620664E465B39EA9C764FDA4CE972E577D34909C97155EFB560C853F20083C5`.
- Inactive configuration SHA-256:
  `30E7C210ED1EE57D099AE4C035493E933A57A04ED2493CD954A2CB78795405AB`.
- Three synchronous command hooks only: `UserPromptSubmit`, `Stop`, `Interrupt`.
  Outer timeouts are 10, 10 and 3 seconds respectively. No tool, compaction,
  session, model-request or permission hooks in this pilot.
- The unchanged prototype retains its provisional 5 MiB input cap and 750 ms
  input wait. These are pilot choices for review, not production guarantees.
  An outer timeout does not extend the input wait or guarantee timely writes.

All three definitions invoke the same exact command:

```text
"C:\Program Files\nodejs\node.exe" "C:\Users\Shari\AppData\Local\ShariBenkoWorkflow\synthetic-probe\run-2026-11-25\runtime\scripts\capture-probe.mjs" --synthetic "C:\Users\Shari\AppData\Local\ShariBenkoWorkflow\synthetic-probe\run-2026-11-25\receipts" "01a21336-a18c-7321-a970-019a8bba8c8b"
```

The exact JSON is in the private inactive candidate listed above. It is outside
all hook discovery paths. Review those bytes before copying them; changing the
command or settings requires recalculating the hash and reviewing the change.
No user-wide or system hook configuration is proposed. The handler checks the
session ID after receiving input; this is not a runtime matcher. Keep this
workspace exclusively synthetic and do not start other chats in it.

## Checks completed and remaining

The app confirms a local chat and working directory. Node reports `v24.14.0` and
the discovered CLI `0.169.0-alpha.11.1`; the CLI version does not establish the
actual desktop engine's version or effective configuration. The
[official Hooks guide](https://learn.chatgpt.com/docs/hooks), checked November 25,
2026, documents project-scoped discovery, normal definition trust and timeouts.
Local command hooks require local orchestration and execution. Desktop delivery
and the actual test chat's effective hook configuration remain unverified.

An offline Windows-shell preflight invoked the exact candidate command with
invented JSON. It completed in 143 ms, preserved exact bytes, returned no output
on success, and rejected a different synthetic session without adding a receipt.
This is one timing observation under the preflight account, not a performance
promise or proof of the desktop handler's permissions. There is one receipt,
marked `OFFLINE-PREFLIGHT`; exclude it from live-capture counts and findings.

The created data folder is outside Git and known OneDrive paths. Its observed
Windows access permissions (ACL) grant Shari, Administrators and SYSTEM full
control, and CodexSandboxUsers read and execute access. For folders, this includes
traversal: passing through the folder to reach files inside. Read access may also
allow sandboxed processes to read captured data, subject to other access controls.
These are observed permissions, not confirmed requirements. Before activation,
identify the account running the hook and verify the minimum access it needs to
read the handler and write receipts; do not assume this group needs those rights.

The chat folder also grants modification to sandbox principals. These observations
do not establish access exclusive to Shari, encryption, or the absence of every
backup/sync agent. Before activation:

1. Confirm these folders are not synchronized and device encryption meets the
   agreed privacy requirement. Do not change security settings automatically.
2. Verify the actual desktop runtime can write the receipt folder through the
   supported hook mechanism; if it cannot, stop and review a narrowly scoped
   correction rather than expanding permissions silently.
3. Inventory effective managed/user/project/plugin/ancestor/session hook sources,
   confirm local orchestration, and record the actual desktop runtime version.
   No default user/system hooks.json was found in the earlier file inspection;
   that inspection is not a complete effective-configuration inventory.
4. Review and trust the exact definition through the normal desktop hook flow.
   If that flow is unavailable, record the limitation; CLI success is not desktop
   verification. Never use a hook-trust bypass.

## Activation and usage checkpoint

After Shari approves the completed candidate and the checks above are resolved:

1. Record current Settings > Usage allowance/reset information privately before
   live test prompts. The bootstrap has already used a small model request;
   exact bootstrap token usage was not supplied by the app tools. This checkpoint
   measures the upcoming pilot, not all prior setup work.
2. Record the existing test-project configuration state and back up any existing
   bytes privately. Stop if an unexpected configuration is present. Copy only
   the reviewed candidate to the proposed project destination, complete normal
   trust, and verify effective definitions. No global changes.
3. Record activation time and baseline receipt count (currently one offline
   receipt). Start the explicit live-capture window with P01 below.
4. Run each small scenario and reconcile evidence before proceeding. Stop on
   missing prompt text, mismatched identity, unexpected collection or failures;
   record the gap and investigate before expanding the experiment.

| Scenario | Invented input/action | Review |
| --- | --- | --- |
| P01 prompt and completion | `P01: Give two short design steps for an invented paper kite.` | Compare exact prompt, turn/session IDs and Stop payload; latest response is not a full-transcript guarantee. |
| P02 multiline/Unicode | Submit `P02: Name the kite café.` followed by a newline and `Use blue paper.` | Preserve text, accents and newline; compare receipts with the original input ledger. |
| P03 steering | Request a bounded, longer invented kite design response, then submit `P03-S1: Change the material to green paper.` while generation is visibly active. | Record visible steering action, exact text and correlation. If delivery cannot be observed, mark unverified; do not assume a new turn or interrupt. |
| P04 interruption | Start another bounded invented design response and use the actual Stop control while it is active. | Compare Interrupt notification and visible partial response; do not simulate a UI interruption by killing an offline script. |

Shari performs the mid-generation steering and Stop actions in the pilot chat;
we will use private receipts to assess what arrived. Keep responses bounded; do
not create long-running work merely to consume tokens. If generation ends before
an action, record that attempt rather than falsely counting a successful test.

After these scenarios, pause, compare usage with the baseline, reconcile
expected inputs/notifications and decide whether to continue. There is no fixed
remaining-token readout available to this chat and no guaranteed token cap from
this protocol. Do not automatically advance to compaction or the full suite.

## Rollback

Deactivate the experimental configuration by moving it from the recognized
`.codex\hooks.json` path into the private evidence folder, or restore the exact
original if one existed. Reload through the supported runtime flow and confirm
the experimental definitions are absent. Submit
`P-ROLLBACK: Confirm capture has stopped.`; verify receipt count does not increase.
If it does, stop work and inspect the effective hook sources. Retain evidence;
rollback does not delete receipts. Record final counts, configuration state,
rollback time and observed outcome. Do not alter unrelated hooks or global trust.

## Diagnostic history and decisions

### Launch-marker diagnostic prepared November 25

#### Instrumented desktop retry result

Shari subsequently approved the changed hooks using the installed CLI with
`--no-daemon`. Read-only fresh-runtime discovery (`0.179.0-alpha.5.1`)
confirmed all three current commands enabled and trusted, with no hook warnings
or errors. This is separate-runtime discovery, not inspection of the loaded
desktop thread. Before the retry, the baseline remained zero markers and one
offline receipt.

P01-R2 completed in **Confirm pilot readiness**, the intended local project chat,
with turn ID `01a28975-3808-77f3-8d2e-3ec7b4acfe85`. App metadata records
start/end epoch seconds `1797602490` and `1797602495`. The private folders still
contained zero markers and only the original offline receipt afterward. No live
capture was established. Absence of markers does not distinguish a hook not
invoked from failure before the initial marker write, including write permission
failure. Project membership and saved hook approval alone did not resolve the gap.

Keep the remaining desktop scenarios paused. The next proposed comparison is
one separately labeled CLI retry, resuming this same synthetic chat with
`--no-daemon` so the configured session allowlist remains unchanged. Review
markers and receipts before expanding testing. CLI success would establish only
CLI delivery and narrow the desktop investigation; it would not validate desktop
capture. Do not change ACLs, bypass trust, or broaden collection for this test.

After the desktop review control remained absent, Shari created the local
**SBW Synthetic Pilot** project using the existing pilot folder and submitted
an invented bootstrap in its new chat, **Confirm pilot readiness**. App metadata
confirms chat ID `01a213c9-b752-78b1-b067-d32fa003805a`, the expected folder,
and a completed readiness response. The bootstrap produced no markers and no
additional receipts. This does not test the recorder's new-chat acceptance:
the previous configuration still specified the original chat and required review.

The installed marker configuration now accepts only the new chat ID. Its SHA-256
is `B70C0E7971ACED8737E943F7DA1AC6FBD15769511BCDD55847592E67E989DCE6`;
the private candidate is `evidence\hooks.marker.project-chat.review.json` and
the previous marker configuration is backed up as
`evidence\hooks.marker.original-chat.json`. Commands below describing the
original chat are historical; substitute the new ID for the current candidate.
Renewed hook approval remains pending. The desktop review UI remains unresolved;
the documented CLI `/hooks` flow is a possible normal-review fallback, not
evidence of desktop hook delivery. No trust hashes were edited.

After Shari authorized the next step, the reviewed candidate was installed at
10:38:59 Central on November 25 (16:38:59 UTC). All three expected file hashes
were verified first. The original active configuration was preserved privately
as `evidence\hooks.before-marker.json`. The recorded baseline is zero markers
and one offline receipt, in `evidence\marker-activation-baseline.json`.
Renewed desktop approval and P01-R2 are pending; installation alone does not
establish approval or successful execution. Trust records and ACLs were untouched.

The next candidate wraps the unchanged recorder with
`scripts/capture-launch-marker.mjs`. The wrapper writes a small `started` record
before launching the recorder, then a `finished` record reporting `succeeded`,
`failed`, `launch_failed`, or `timeout`, with the child exit code. Each pair has
a random invocation ID and UTC timestamps. Records contain no prompt, response,
input payload, environment, file paths, or child error output. The existing
recorder still saves synthetic payloads privately when successful.

A start record establishes that Node reached the marker write, not that the
recorder accepted input. Success means the recorder exited successfully after
its flushed receipt write; reconcile receipts to identify the event. A start
without a finish can indicate termination or a failed final marker write. No
marker remains ambiguous: the hook might not run, Node might fail before startup,
or the marker location might be unwritable. Marker times are diagnostic times,
not source event times. These records are not an exactly-once or crash-proof log.

The wrapper forwards inherited standard input unchanged to the recorder, hides
child stdout/stderr, and stops the child after a provisional 1.5 seconds. The
recorder's existing 750 ms input wait and hook timeouts remain unchanged. The
wrapper adds overhead and is temporary instrumentation, not a production design.

Private staged files under the data root:

- Wrapper: `runtime\scripts\capture-launch-marker.mjs`, SHA-256
  `9AB48A0A962CC0D335A621961F8461E67BDBE3DBC7D806108298E0382486DF84`.
- Empty diagnostic destination: `markers`.
- Inactive configuration: `evidence\hooks.marker.review.json`, SHA-256
  `7DB4803C2DA011ECCFA5191E94A2A981893E9FD1BDCD0785158B015669CD1964`.

All three candidate commands are:

```text
"C:\Program Files\nodejs\node.exe" "C:\Users\Shari\AppData\Local\ShariBenkoWorkflow\synthetic-probe\run-2026-11-25\runtime\scripts\capture-launch-marker.mjs" --synthetic "C:\Users\Shari\AppData\Local\ShariBenkoWorkflow\synthetic-probe\run-2026-11-25\markers" "C:\Users\Shari\AppData\Local\ShariBenkoWorkflow\synthetic-probe\run-2026-11-25\receipts" "01a21336-a18c-7321-a970-019a8bba8c8b"
```

Offline automated validation exercised a successful receipt and a rejected
session, checked paired markers and absence of sentinel prompt text, and confirmed
only the accepted session produced a receipt. This was repository-source testing,
not desktop delivery or execution of the staged Windows shell command.

Review the wrapper and candidate before activation. Then privately back up the
active original configuration, replace only the pilot `.codex\hooks.json` with
the candidate, and review/approve changed definitions through Codex. Never edit
saved trust hashes. No active configuration, trust or ACL was changed during
staging. Record marker/receipt baselines before one labeled P01-R2 retry, and
reconcile before further tests. Restore the original configuration and complete
normal trust review to remove instrumentation. Moving to a named Codex project
is a separate comparison if needed; keep that change separate from this retry.

### November 25 activation diagnostic

Shari installed the reviewed candidate, added the pilot folder as a trusted
project after the desktop displayed a project-trust warning, and approved all
three hook definitions. Saved configuration contains trust records for each.
The P01 prompt completed in the intended pilot chat, but no live receipts were
written: the receipt folder still contained only the offline preflight receipt.
Treat P01 capture as failed and pause the remaining scenarios.

A separate, freshly launched installed app-server runtime
(`0.169.0-alpha.11.1`) was queried using its generated `hooks/list` protocol with
the pilot working directory. It returned exactly three project command hooks,
all enabled and trusted, with the reviewed commands and timeouts and no hook
configuration warnings or errors. This was a configuration inspection only;
no prompts were submitted or hook commands executed by that diagnostic.

The desktop Settings > Hooks screen continued to report no hooks. The separate
runtime's successful discovery does not establish the existing desktop chat's
effective hook configuration, orchestration mode, or execution. The logs inspected
did not establish the cause of missing receipts. Next, obtain desktop execution
evidence to distinguish a hook not invoked from a launched handler failing before
it saves a receipt. Do not expand scope or permissions merely to bypass this gap.

A follow-up read-only inspection checked the desktop text logs, the runtime log
database, and the pilot's saved event stream for P01 (10:01:48–10:01:51 Central).
Runtime records confirm submission and response processing in the intended chat.
No pilot hook-runtime records, recorder launch/error records, or explicit hook
start/completion events were found in the inspected evidence. The additional
context tool outputs in the saved stream were page-context messages, not recorder
results. This does not prove the recorder was never launched: the completeness of
hook execution logging is not established. Classify execution as unverified,
with no evidence of invocation, rather than as a confirmed handler write failure.
Next diagnostic: inspect hooks attached to the already loaded desktop thread,
contrasting that result with fresh-runtime directory discovery. If that cannot
be inspected through a supported interface, document the limitation before
planning a controlled reload or an instrumented synthetic retry.

The loaded-thread inspection was attempted next. Available app tools expose no
hook-list query for an existing desktop thread. The installed CLI documents
`hooks/list` with a `threadId` and a control-socket proxy, but its daemon version
query could not connect to the default control endpoint (Windows error 10050),
including outside the sandbox; the expected socket path was absent. A separate
runtime cannot establish the hooks of a thread loaded in the desktop process.
No daemon was started, restarted, or stopped, and no trust state was modified.
The loaded-thread comparison therefore remains unavailable through the inspected
interfaces, not evidence that the desktop has zero hooks.

Next controlled test: fully exit and reopen the desktop after the saved project
and definition approvals, reopen the same pilot chat, record receipt baseline,
and submit a separately labeled P01 retry. This tests a stale-session hypothesis;
it does not assume that hypothesis is true. Reconcile the retry before proceeding.

Shari reported completing the reload and P01-R1. App metadata confirms that
P01-R1 completed in the same pilot chat (10:26:29–10:26:35 Central), but the
receipt folder still contained only the offline preflight receipt. A read-only
runtime-log query for the retry window found no matching pilot hook or recorder
records. The retry did not establish capture or resolve the cause. Do not repeat
ordinary prompts without a new diagnostic: next prepare a reviewed, minimal
launch marker that records invocation and sanitized success/failure metadata
privately, without logging prompt text or bypassing hook trust. An instrumented
retry requires reviewing the changed handler/configuration before activation.

The pilot configuration is installed and approved, but successful desktop capture
is unverified after P01 produced no receipts. SBW-5 remains In Progress;
only observed evidence and a capability recommendation can resolve feasibility.
Raw test receipts stay private. Publication of findings is a separate review.

### CLI comparison: P01-CLI-R2

Shari resumed the same pilot through the CLI with `--no-daemon` and reported
`hook exited with code 1` both before and after the paper-kite response. The
response completed. A subsequent folder inspection found zero launch markers
and only the original offline receipt, so neither live receipt was established.
The two displayed failures are consistent with the configured prompt and stop
hooks; the displayed messages do not identify the events explicitly.

The configured command begins with a quoted executable path. A read-only
PowerShell version-command reproduction using that form failed parsing; a
quoted executable needs the invocation operator in PowerShell. This is a
launch-command hypothesis, not confirmation of the shell used by the CLI hook
runner. No hook definitions, trust records, permissions or private scripts were
changed for this inspection. Before another live prompt, confirm the Windows
launcher behavior and prepare a Windows-compatible command for fresh hook review.

### Windows launcher correction and next review

The private project configuration now includes a `commandWindows` override for
each of the three existing hooks. It invokes the same Node executable and
unchanged marker wrapper using PowerShell's `&` operator and single-quoted
literal arguments, then uses `exit $LASTEXITCODE` to preserve the recorder's
exit status. Event selection, timeouts, allowed session and private destinations
are unchanged. The original `command` field is retained. The previous active
configuration is backed up privately as `hooks.before-windows-launcher.json`.
No trust hashes, permissions or global configuration were edited.

Four offline PowerShell checks used temporary folders outside Git, including a
path containing spaces. Invented prompt, stop and interrupt event inputs each
produced one receipt and a successful marker pair. A wrong-session input exited
with code 1, produced a failed marker pair and no receipt. All four commands
had empty stdout and stderr. These are launcher checks, not live hook evidence;
the live folders remain at zero markers and one original offline receipt.

A separate app-server discovery using installed runtime 0.179.0-alpha.5.1 selected
the Windows override for all three hooks, reported their trust status as
`modified`, and returned no hook discovery warnings or errors. This does not
establish which shell launched the previous failed CLI attempts or confirm that
the existing interactive CLI has reloaded the changes.

Restart the CLI in the same pilot directory and resume the same allowed chat.
Use the normal hook review screen (or `/hooks`) to review and trust the changed
UserPromptSubmit, Stop and Interrupt definitions. Verify the Windows command
begins with `&`, uses the same marker wrapper, private folders and allowed chat,
and ends with `exit $LASTEXITCODE`. Changed definitions require explicit review;
do not bypass hook trust. Then submit one invented prompt labeled P01-CLI-R3
and reconcile the private marker and receipt files before any additional test.
An uninterrupted successful retry should add two receipts and four markers;
it does not exercise the interrupt hook or validate desktop capture.

References: [hook configuration and review](https://learn.chatgpt.com/docs/hooks),
[current command runner source](https://github.com/openai/codex/blob/main/codex-rs/hooks/src/engine/command_runner.rs).
Current upstream source is context, not proof of the installed binary's behavior.

### P01-CLI-R3: live capture verified for prompt and stop

After Shari reviewed the changed hooks and completed P01-CLI-R3, inspection
found four launch markers: two started/finished pairs, both with outcome
`succeeded` and exit code 0. Two new live receipts record UserPromptSubmit and
Stop for the same allowed pilot session and the same turn. The receipt folder
now contains three files total, including the original offline preflight.

The submitted prompt matches the requested P01-CLI-R3 text apart from an
optional trailing newline. The Stop payload includes a nonempty
`last_assistant_message`. Both receipts' decoded raw bytes match their saved
SHA-256 hashes and parse to their saved payloads. Markers were recorded around
14:34:24–14:34:26 UTC on December 18, 2026; timestamps are observations, not a
measurement of complete end-to-end capture latency.

This establishes live CLI prompt and stop capture with the Windows override.
It supports the launcher correction but does not retrospectively identify every
earlier failure. Interrupt, mid-turn steering, compaction, restart/retry behavior
and desktop capture remain unverified. Keep raw evidence private; no receipts,
markers or assistant response content are copied into the public repository.
Next run one separately labeled controlled interrupt test, then reconcile its
receipts before expanding the pilot. SBW-5 is not complete on this result alone.

### P02-CLI-R1: interrupt captured, prompt receipt missing

Shari reported interrupting P02-CLI-R1 after restarting the CLI and reviewing
an Interrupt hook shown as changed. Inspection found one new Interrupt receipt
for the allowed pilot chat and a new turn, with a started/finished marker pair
whose outcome is `succeeded` and exit code is 0. Its raw bytes pass the saved
SHA-256 check and parse to the saved payload. The receipt contains session and
turn identifiers and event metadata, without prompt or response text.

Counts are now six markers and four receipts total (one offline, three live).
There is no UserPromptSubmit or Stop receipt for the interrupted turn. Thus live
Interrupt capture is observed, but the intended prompt-to-interrupt pair is
incomplete. Do not infer the missing prompt text or mark the full scenario as
passed. A separate fresh-runtime discovery reports all three existing definitions
enabled and trusted, with no hook discovery errors; that does not establish their
loaded state when the prompt was submitted. The private hook configuration is
unchanged from the Windows correction. Investigate the missing prompt receipt
before expanding the pilot; no further prompt or configuration change was made
during this inspection.

Follow-up inspection of the allowed session transcript found a task-start event
at 14:38:52.880 UTC and an interrupted turn-aborted event at 14:38:54.189 UTC.
No P02 user prompt or generated assistant response is recorded for that turn.
The local runtime log shows turn preparation and an interrupt request during
the following second, followed by task cancellation. It does not show a
prompt-hook failure for that window. These observations support an early
interruption hypothesis but do not prove whether user input was submitted,
queued, or cancelled before prompt persistence. Absence from the transcript
is not proof that Shari never entered the prompt. Do not reconstruct a prompt
receipt from the planned test text. Clarify whether actual numbered response
text appeared before interruption; a future retry should wait for generated
text, rather than only a preparation indicator, before pressing Esc.

### P02-CLI-R2: prompt-to-interrupt pair verified

Shari reported waiting for numbered ideas to appear before interrupting the
retry. Inspection found two new receipts, UserPromptSubmit and Interrupt,
sharing the allowed pilot session and the same turn identifier. The prompt
receipt contains the P02-CLI-R2 label. Both receipts' decoded raw bytes match
their saved SHA-256 hashes and parse to their saved payloads. Four new launch
markers form two complete started/finished pairs, both with outcome `succeeded`
and exit code 0. No Stop receipt is present for this turn.

Totals after reconciliation are ten markers and six receipts: one original
offline receipt and five live receipts across the completed and interrupted
tests. The new receipts were recorded at 14:48:54.598 and 14:48:57.785 UTC on
December 18, 2026. This verifies the intended live CLI prompt-to-interrupt pair
for this retry. The Interrupt payload contains event metadata, not the partial
generated response; capture of partial output is not established by this test.

The earlier P02-CLI-R1 gap remains an observed early-interruption limitation
with unresolved exact cause. This successful retry does not erase that gap or
establish universal capture, desktop behavior, steering or compaction coverage.
Raw evidence stays private. No additional prompts, configuration changes,
commits or publication were performed during reconciliation.

### P03-CLI-R1: mid-turn steering captured

Shari reported that the ideas changed to red paper and striped tails after
submitting P03-STEER-1 during generation. Inspection found three new receipts:
two UserPromptSubmit events containing the exact initial and steering texts,
and one Stop event containing a nonempty last assistant message. All three
share the same allowed session and turn identifier. Both prompts remain
separate receipts even though their turn identifier is identical; turn identity
must not be used alone to deduplicate submitted inputs.

All three receipts pass raw-byte SHA-256 and parsed-payload integrity checks.
Six new markers form three successful started/finished pairs with exit code 0.
No new Interrupt receipt was found. Totals are sixteen markers and nine
receipts, including the original offline receipt. The new receipts were
recorded on December 21, 2026, from 13:53:13.450 to 13:54:31.020 UTC.

This verifies one live CLI redirection while generating a response. The hook
event name is UserPromptSubmit for both inputs; it does not supply a distinct
steering event label in these payloads. The planned test labels and observed
execution context establish the steering interpretation for this experiment.
It does not establish all steering variants, steering during tool execution,
or full intermediate-response capture. Preserve this distinction when mapping
source events to process-mining activities. No private receipts were copied
into Git and no publication or configuration changes were made.
