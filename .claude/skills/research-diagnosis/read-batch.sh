#!/usr/bin/env bash
# Read the listed papers for every taxon in a run folder. Each taxon has a
# folder of its own with subject.json and the list for the depth, full.txt or
# tail.txt, one corpus key per line. Two taxa are read at a time, two papers
# each. A paper with a current extraction isn't read again, so the same command
# finishes an interrupted run.
# A trial name stores the readings apart, to test a change to the question.
# Usage: bash .claude/skills/research-diagnosis/read-batch.sh <run-folder> <full|tail> [trial]
set -uo pipefail

if [ "$#" -lt 2 ] || [ "$#" -gt 3 ] || { [ "$2" != "full" ] && [ "$2" != "tail" ]; }; then
    echo "Usage: $0 <run-folder> <full|tail> [trial]" >&2
    exit 2
fi

export run_folder="$1"
export depth="$2"
export trial="${3:-}"
export question="$(dirname "$0")/taxon-diagnosis.question.json"
export corpus="${OPEN_PALEO_CORPUS:-../corpus}/.runtime/venv/bin/corpus"

if [ ! -x "$corpus" ]; then
    echo "No corpus command at $corpus. Run this from the repository root." >&2
    exit 2
fi

read_taxon() {
    folder="$1"
    "$corpus" extract run --question "$question" --subject "$folder/subject.json" \
        --keys-file "$folder/$depth.txt" --depth "$depth" --workers 2 ${trial:+--trial "$trial"} \
        > "$folder/$depth-run.json" 2> "$folder/$depth-run.err"
    code=$?
    echo "$(basename "$folder") $depth exit $code"
    [ "$code" -eq 0 ]
}
export -f read_taxon

list=$(find "$run_folder" -mindepth 2 -maxdepth 2 -name "$depth.txt" -size +0 | sort)

if [ -z "$list" ]; then
    echo "No $depth.txt with keys in it under $run_folder." >&2
    exit 2
fi

# Any taxon that failed makes the whole run fail, so a failure can't pass for a
# finished run. The codes are those of `corpus extract run`.
printf '%s\n' "$list" | sed "s|/$depth.txt\$||" | tr '\n' '\0' \
    | xargs -0 -P 2 -I {} bash -c 'read_taxon "$1"' _ {}
