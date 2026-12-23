# HTML Minifiers Benchmarks

Updated: 2026-12-23

This benchmark measures how well different tools minify real-world HTML pages.
For every URL, the page is fetched and the same source HTML is passed to each minifier.
Each minifier is run with aggressive settings, including CSS/JS/SVG optimization when supported.
Results are reported as minification rate (percentage size reduction vs the original HTML).
Higher is better.

[html-minifier-next]: https://www.npmjs.com/package/html-minifier-next/v/9.1.4
[htmlnano]: https://www.npmjs.com/package/htmlnano/v/3.8.0
[minify]: https://www.npmjs.com/package/@tdewolff/minify/v/2.24.8
[minify-html]: https://www.npmjs.com/package/@minify-html/node/v/0.18.1
[swc-html]: https://www.npmjs.com/package/@swc/html/v/1.16.32

| Website                                                         | Source (KB) | [html-minifier-next] |           [htmlnano] |  [minify] | [minify-html] | [swc-html] |
| --------------------------------------------------------------- | ----------: | -------------------: | -------------------: | --------: | ------------: | ---------: |
| [developer.mozilla.org](https://developer.mozilla.org/en-US/)   |         115 | **<ins>43.3%</ins>** |                42.8% |     41.5% |         41.5% |      41.6% |
| [github.com](https://github.com/)                               |         521 | **<ins>17.8%</ins>** |                17.7% |      4.7% |          4.3% |       4.4% |
| [alistapart.com](https://alistapart.com/)                       |          67 |                26.2% | **<ins>38.7%</ins>** |      9.9% |         11.1% |      10.6% |
| [css-tricks.com](https://css-tricks.com/)                       |         178 |                23.9% | **<ins>30.4%</ins>** |     12.1% |         11.5% |      13.1% |
| [lafrenchtech.gouv.fr](https://lafrenchtech.gouv.fr/)           |           1 | **<ins>14.5%</ins>** |                 8.1% |      8.0% |          7.8% |       7.5% |
| [en.wikipedia.org](https://en.wikipedia.org/wiki/Main_Page)     |         257 |                12.6% | **<ins>12.7%</ins>** |      5.9% |          6.2% |       6.1% |
| [stackoverflow.blog](https://stackoverflow.blog/)               |         137 |  **<ins>7.7%</ins>** |                 7.6% |      4.5% |          4.9% |       5.5% |
| [eff.org](https://eff.org/)                                     |          54 | **<ins>20.0%</ins>** |                18.7% |     13.6% |         12.6% |      13.2% |
| [edri.org](https://edri.org/)                                   |          87 | **<ins>35.3%</ins>** |                34.4% |     11.1% |         10.5% |      11.6% |
| [html.spec.whatwg.org](https://html.spec.whatwg.org/multipage/) |         152 |  **<ins>0.4%</ins>** |  **<ins>0.4%</ins>** |      0.3% |          0.2% |       0.3% |
| [w3.org](https://w3.org/)                                       |          49 | **<ins>28.3%</ins>** |                27.9% |     23.4% |         23.3% |      23.2% |
| [apple.com](https://apple.com/)                                 |         248 | **<ins>10.9%</ins>** | **<ins>10.9%</ins>** |      7.6% |          6.7% |       6.5% |
| [weather.com](https://weather.com/)                             |         416 | **<ins>11.3%</ins>** |                10.6% |      8.7% |          8.4% |       8.6% |
| [mastodon.social](https://mastodon.social/explore)              |          36 |  **<ins>9.8%</ins>** |                 9.7% |      5.5% |          8.3% |       9.1% |
| [leanpub.com](https://leanpub.com/)                             |         733 |                 8.2% |  **<ins>8.6%</ins>** |      4.7% |          4.9% |       5.2% |
| [home.cern](https://home.cern/)                                 |         356 |                21.1% | **<ins>22.7%</ins>** |      6.8% |          8.1% |       8.3% |
| [bbc.co.uk](https://bbc.co.uk/)                                 |         708 |  **<ins>8.2%</ins>** |  **<ins>8.2%</ins>** |      4.8% |          6.4% |       6.5% |
| [un.org](https://un.org/en/)                                    |         160 | **<ins>45.6%</ins>** |                45.1% |     19.1% |         16.7% |      16.6% |
| [faz.net](https://faz.net/aktuell/)                             |        1500 |                11.6% | **<ins>16.0%</ins>** |       N/A |          3.9% |       8.3% |
| [tc39.es](https://tc39.es/ecma262/)                             |        7647 |  **<ins>7.9%</ins>** |                 7.2% |      6.4% |          6.0% |       6.1% |
| **Avg. minify rate**                                            |             |            **18.6%** |            **19.1%** | **10.5%** |     **10.5%** |  **10.7%** |

**Note:** HTML Minifier Terser is not included anymore due to several issues that distort the data at the expense of minifier users:
For example, in HTML minification, it removes whitespace around newer inline elements (changing text) and drops some closing tags (e.g., `</a>`, which turns subsequent content into links);
in CSS minification, it removes nested rules as well as `@scope` blocks.
Thanks [j9t](https://github.com/j9t/minifier-benchmarks#notes) for pointing it out.

New HTML minifiers are welcome!
Please submit a PR to add a new minifier to the benchmark, or open an issue to request it.

## Benchmark

Run the benchmark locally:

```bash
npm install --omit=dev
npm start
```

After that `README.md` will be updated with the new benchmark data.

> README.md is generated dynamically from README.template.md. So don't alter it.

## Other benchmarks

- https://github.com/j9t/minifier-benchmarks — by [html-minifier-next](https://github.com/j9t/html-minifier-next) maintainer
