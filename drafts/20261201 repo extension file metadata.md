# what file metadata do you lose after pushing and git clone

When you push and clone a repository,  \[Highlight start\] **Git strips away almost all operating system and filesystem metadata** \[Highlight end\] , preserving only the file's content, its name/path, and whether it is executable. [](https://stackoverflow.com/questions/73406845/the-created-date-of-file-is-lost-after-pushing-my-files-to-github)

Because Git tracks content snapshots rather than filesystem states, any metadata managed by your operating system is lost and reset to the current time and user upon cloning. [](https://www.youtube.com/watch?v=8944biinHgE&t=197)

### Lost File Metadata

* **Timestamps (Created, Modified, Accessed).** Git does not store when a file was originally created, last modified, or last opened. When you run `git clone`, your operating system generates the files fresh, setting all timestamps to the exact moment of the clone. [](https://stackoverflow.com/questions/73406845/the-created-date-of-file-is-lost-after-pushing-my-files-to-github)
* **File Ownership (UID and GID).** User and group ownership details are discarded. Cloned files are owned by whichever user account executed the `git clone` command.
* **Granular Permissions.** Standard read, write, and execute permissions (such as `chmod 750` or `chmod 600`) are not saved. Git only records a single bit indicating if a file is executable (`100755`) or non-executable (`100644`). [](https://stackoverflow.com/questions/73406845/the-created-date-of-file-is-lost-after-pushing-my-files-to-github)
* **Access Control Lists (ACLs).** Advanced OS-level security rules or Windows NTFS permissions attached to specific files or directories are stripped.
* **Extended Attributes (xattrs) and Resource Forks.** Hidden OS-specific metadata—such as macOS Finder tags, quarantine flags, or custom filesystem attributes—are ignored by Git.
* **Empty Directories.** While not strictly file metadata, Git only tracks files. Any empty folder structure without files inside is completely lost.

### What Git Preserves Instead

Rather than file-level OS metadata, Git stores **commit-level metadata** inside the `.git` folder: [](https://www.youtube.com/watch?v=zigbUJHBsL4)

* **Commit Timestamps.** When a change was committed, rather than when the file was edited.
* **Author and Committer Info.** The name and email configured in Git at the time of the commit.
* **Symlinks and Executable Flags.** Whether a path is a symbolic link, a regular file (`644`), or an executable file (`755`).
* **Embedded File Metadata.** Data stored _inside_ the file's actual binary or text content—such as EXIF data in a JPEG photo or ID3 tags in an MP3—remains intact because Git treats it as part of the file's content. [](https://stackoverflow.com/questions/73406845/the-created-date-of-file-is-lost-after-pushing-my-files-to-github)

_(Note: If you specifically need to preserve file timestamps, permissions, or ownership across pushes and clones, developers typically use third-party tools like `metastore` or `git-restore-mtime` via Git hooks.)_

If you're trying to preserve specific metadata for a deployment or backup workflow, let me know:

* **Which specific metadata** you need to keep (e.g., modification timestamps, strict permissions, or ownership)
* Your **operating system**

I can share the best workaround or Git hook setup to retain it.

* [](https://stackoverflow.com/questions/73406845/the-created-date-of-file-is-lost-after-pushing-my-files-to-github)  
Stack Overflow  
The created date of file is lost after pushing my files to GitHub  
Aug 18, 2022 — Yes that's normal. As far as file metadata (created, last modified, executable or not, etc.) goes git only saves if the file is ex...
* [](https://www.youtube.com/watch?v=8944biinHgE&t=197)  
YouTube·TechWorld with Nana  
Git Explained in 25 Mins | Git and GitHub Tutorial  
Nov 9, 2026 — A commit captures the snapshot of files, metadata (who made changes, when), a description of changes, and a pointer to its parent ...  
2m
* [](https://www.youtube.com/watch?v=zigbUJHBsL4)  
YouTube·The Modern Coder  
What Git Clone REALLY Does (and why it matters)  
Feb 25, 2025 — The \`.git\` folder stores file history and other repository metadata, which is essential for version control functionalities such a...  
3:17