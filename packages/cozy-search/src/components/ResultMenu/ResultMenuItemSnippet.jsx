/**
 * Code copied from twake-drive
 *
 * See source: https://github.com/linagora/twake-drive/pull/4735
 */
import React from 'react'

import styles from './styles.styl'

/**
 * The snippet of the text of a search hit, with the matched words in the
 * primary color
 *
 * @param {object} props - props
 * @param {string} props.text - the snippet, as plain text
 * @param {Array<[number, number]>} props.ranges - the matched words, as [start, length] in UTF-16 code units
 * @returns {JSX.Element} the snippet
 */
const ResultMenuItemSnippet = ({ text, ranges = [] }) => {
  const parts = []
  let from = 0
  for (const [start, length] of [...ranges].sort((a, b) => a[0] - b[0])) {
    if (start < from || length <= 0 || start + length > text.length) continue
    parts.push(
      text.slice(from, start),
      <span key={start} className="u-primaryColor">
        {text.slice(start, start + length)}
      </span>
    )
    from = start + length
  }
  parts.push(text.slice(from))

  return <span className={styles.resultMenuItemSnippet}>{parts}</span>
}

export default ResultMenuItemSnippet
