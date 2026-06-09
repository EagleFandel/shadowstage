#!/bin/bash
# Do full scrape for a category
# Args: $1=route, $2=category_dir_prefix (e.g., "02-animation"), $3=num_pages
ROUTE=$1
DIR_PREFIX=$2
NUM_PAGES=$3
B=/c/Users/12929/.claude/skills/gstack/browse/dist/browse
RAW="/d/Documents/Projects/当Ai遇见非遗/raw/数字化博物馆"

$B goto "https://shadow.caa.edu.cn/#/${ROUTE}" --wait-until domcontentloaded > /dev/null 2>&1
sleep 3

for p in $(seq 1 $NUM_PAGES); do
  P_DIR="${DIR_PREFIX}-p${p}"
  mkdir -p "${RAW}/${P_DIR}"
  echo "=== ${P_DIR} ==="
  if [ $p -gt 1 ]; then
    $B js "document.querySelectorAll('.nums')[$((p-1))].click()" > /dev/null 2>&1
    sleep 2
  fi
  $B scrape images --dir "D:\\Documents\\Projects\\当Ai遇见非遗\\raw\\数字化博物馆\\${P_DIR}" --limit 30 2>&1 | tail -2
done