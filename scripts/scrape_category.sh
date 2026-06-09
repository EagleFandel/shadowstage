#!/bin/bash
# scrape_category.sh <category_path> <category_dir> <num_pages>
# Example: scrape_category.sh "pyyz/animation" "02-animation" 5

CATEGORY_PATH=$1
CATEGORY_DIR=$2
NUM_PAGES=$3
B=/c/Users/12929/.claude/skills/gstack/browse/dist/browse

# Goto category
$B goto "https://shadow.caa.edu.cn/#/${CATEGORY_PATH}" --wait-until domcontentloaded 2>&1 | head -2
sleep 3

for p in $(seq 1 $NUM_PAGES); do
  P_DIR="${CATEGORY_DIR}-p${p}"
  mkdir -p "/d/Documents/Projects/当Ai遇见非遗/raw/数字化博物馆/${P_DIR}"
  echo "=== Scraping ${P_DIR} ==="

  # Click to navigate to page (if not page 1)
  if [ $p -gt 1 ]; then
    $B js "document.querySelectorAll('.nums')[$((p-1))].click()" > /dev/null 2>&1
    sleep 2
  fi

  # Scrape images
  $B scrape images --dir "D:\\Documents\\Projects\\当Ai遇见非遗\\raw\\数字化博物馆\\${P_DIR}" --limit 30 2>&1 | tail -3
done