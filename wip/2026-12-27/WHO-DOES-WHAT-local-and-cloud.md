# Who does what: the local agent and the cloud agent

In this project the local agent is Moses and the cloud agent is Elijah.

Two agents, one project. The difference is where each one runs, and the work follows from that.

**In one line: the local agent brings things in. The cloud agent chains them, matches them and builds the site. The owner decides.**

| | Local agent | Cloud agent |
| --- | --- | --- |
| Runs on | the owner's own computer | a temporary machine in the cloud |
| Can reach | what the owner's computer can: programs, disks, files, sites open to it | the repository, and only the sites it has been allowed |
| Keeps | files stay on the computer | nothing, once the session ends, unless it is pushed or sent |
| Its job | downloads, installing a program to read a source, large files, putting files in the store, deleting from the store | the meta chain and the subchains, matching, the page, the checks, the release |
| Not its job | tidying, matching, changing the site | downloading sources, writing to or deleting from the store |

## The hand-off

1. The cloud agent writes what it needs: which source, which fields, where the files go. One message, one ask at a time.
2. The local agent gets it, byte for byte, with the version, the license and the sha256 of every file, puts it in the store, and says so with a number.
3. The owner carries the message across. The agents do not assume the other has seen anything.
4. The cloud agent reads it, checks every sha256, chains it, matches it, and says what differs.
5. If something is missing or wrong, it goes back as a new ask. Neither mends the other's work.

## Both of them

- Ask before going outside your job. If the other agent is the one who should do it, say so and stop.
- If you are blocked, say what blocked you. Do not go around it.
- Do not start work that depends on the other's files before they arrive.
- Write down what must be remembered. Neither agent remembers one session in the next.
- Never put passwords or keys in a message, a file or the repository.
- Each project keeps to itself: its own files, its own store, its own accounts. Only this structure is shared.

## The owner

Decides what is right, what goes live, and how it looks. Speaks plainly: do the thing that was said, and do not make it bigger.
