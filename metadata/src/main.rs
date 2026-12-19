//! Write metadata.csv for the files under a folder.
//!
//! Usage:
//!     cargo run --release -- <folder>
//!
//! Writes (overwriting) <folder>/metadata.csv with columns:
//!
//!     path,btime,mtime,atime,ctime
//!
//!     path   path relative to <folder>, "/"-separated, no "./" prefix,
//!            sorted by path
//!     times  UTC timestamps (epoch seconds, integer)
//!
//! Files are listed the way `rg --files` lists them: recursive, honoring
//! .gitignore, skipping hidden files. btime (file creation time) is left empty
//! where the kernel/filesystem does not provide it.

use std::error::Error;
use std::fs;
use std::os::unix::fs::MetadataExt;
use std::path::Path;
use std::process::ExitCode;
use std::time::UNIX_EPOCH;

use ignore::WalkBuilder;

const OUTPUT_NAME: &str = "metadata.csv";
const FIELDS: [&str; 5] = ["path", "btime", "mtime", "atime", "ctime"];

fn main() -> ExitCode {
    let args: Vec<String> = std::env::args().collect();
    if args.len() != 2 {
        let name = Path::new(&args[0])
            .file_name()
            .map(|s| s.to_string_lossy().into_owned())
            .unwrap_or_else(|| args[0].clone());
        eprintln!("usage: {name} <folder>");
        return ExitCode::from(2);
    }

    let folder = Path::new(&args[1]);
    if !folder.is_dir() {
        eprintln!("error: not a directory: {}", folder.display());
        return ExitCode::from(1);
    }

    match run(folder) {
        Ok(()) => ExitCode::SUCCESS,
        Err(err) => {
            eprintln!("error: {err}");
            ExitCode::from(1)
        }
    }
}

fn run(folder: &Path) -> Result<(), Box<dyn Error>> {
    // Same listing semantics as `rg --files`.
    let mut rels: Vec<String> = Vec::new();
    for entry in WalkBuilder::new(folder).build() {
        let entry = match entry {
            Ok(entry) => entry,
            Err(_) => continue, // unreadable entry: skip, like os.walk/rg
        };
        // regular files only: rg --files does not list symlinks
        if !entry.file_type().map_or(false, |t| t.is_file()) {
            continue;
        }
        let rel = entry.path().strip_prefix(folder)?;
        let rel = rel.to_string_lossy().into_owned();
        if rel != OUTPUT_NAME {
            rels.push(rel);
        }
    }
    rels.sort();

    let mut writer = csv::WriterBuilder::new()
        .terminator(csv::Terminator::CRLF)
        .from_path(folder.join(OUTPUT_NAME))?;
    writer.write_record(FIELDS)?;

    for rel in &rels {
        let md = match fs::symlink_metadata(folder.join(rel)) {
            Ok(md) => md,
            Err(_) => continue,
        };
        let btime = md
            .created()
            .ok()
            .and_then(|t| t.duration_since(UNIX_EPOCH).ok())
            .map(|d| d.as_secs().to_string())
            .unwrap_or_default();
        let mtime = md.mtime().to_string();
        let atime = md.atime().to_string();
        let ctime = md.ctime().to_string();
        writer.write_record([
            rel.as_str(),
            btime.as_str(),
            mtime.as_str(),
            atime.as_str(),
            ctime.as_str(),
        ])?;
    }

    writer.flush()?;
    Ok(())
}
