# HTML Minifiers Benchmarks

Updated: 2026-12-19

This benchmark measures how well different tools minify real-world HTML pages.
For every URL, the page is fetched and the same source HTML is passed to each minifier.
Each minifier is run with aggressive settings, including CSS/JS/SVG optimization when supported.
Results are reported as minification rate (percentage size reduction vs the original HTML).
Higher is better.

[html-minifier-terser]: https://www.npmjs.com/package/html-minifier-terser/v/7.2.0
[html-minifier-next]: https://www.npmjs.com/package/html-minifier-next/v/9.1.4
[htmlnano]: https://www.npmjs.com/package/htmlnano/v/3.8.0
[minify]: https://www.npmjs.com/package/@tdewolff/minify/v/2.24.8
[minify-html]: https://www.npmjs.com/package/@minify-html/node/v/0.18.1
[swc-html]: https://www.npmjs.com/package/@swc/html/v/1.16.31

| Website                                                         | Source (KB) | [html-minifier-terser] | [html-minifier-next] |           [htmlnano] |  [minify] | [minify-html] | [swc-html] |
| --------------------------------------------------------------- | ----------: | ---------------------: | -------------------: | -------------------: | --------: | ------------: | ---------: |
| [alistapart.com](https://alistapart.com/)                       |          67 |                  13.7% |                26.2% | **<ins>38.7%</ins>** |      9.9% |         11.1% |      10.6% |
| [developer.mozilla.org](https://developer.mozilla.org/en-US/)   |         120 |   **<ins>44.5%</ins>** |                43.1% |                42.6% |     41.4% |         41.3% |      41.4% |
| [css-tricks.com](https://css-tricks.com/)                       |         178 |   **<ins>33.5%</ins>** |                23.9% |                30.4% |     12.1% |         11.5% |      13.1% |
| [en.wikipedia.org](https://en.wikipedia.org/wiki/Main_Page)     |         252 |                  11.4% |                12.6% | **<ins>12.8%</ins>** |      5.9% |          6.2% |       6.1% |
| [lafrenchtech.gouv.fr](https://lafrenchtech.gouv.fr/)           |           1 |                   8.0% | **<ins>14.4%</ins>** |                 8.0% |      7.9% |          7.7% |       7.5% |
| [edri.org](https://edri.org/)                                   |          87 |                  24.3% | **<ins>35.3%</ins>** |                34.4% |     11.1% |         10.5% |      11.6% |
| [html.spec.whatwg.org](https://html.spec.whatwg.org/multipage/) |         152 |    **<ins>1.6%</ins>** |                 0.4% |                 0.4% |      0.3% |          0.2% |       0.3% |
| [github.com](https://github.com/)                               |         521 |   **<ins>31.7%</ins>** |                17.8% |                17.7% |      4.7% |          4.3% |       4.4% |
| [stackoverflow.blog](https://stackoverflow.blog/)               |         134 |   **<ins>28.9%</ins>** |                 7.7% |                 7.6% |      4.5% |          4.9% |       5.4% |
| [mastodon.social](https://mastodon.social/explore)              |          36 |                   6.1% |  **<ins>9.8%</ins>** |                 9.7% |      5.5% |          8.3% |       9.1% |
| [w3.org](https://w3.org/)                                       |          49 |   **<ins>28.1%</ins>** | **<ins>28.1%</ins>** |                27.8% |     23.3% |         23.2% |      23.1% |
| [eff.org](https://eff.org/)                                     |          54 |                  18.6% | **<ins>20.0%</ins>** |                18.7% |     13.8% |         12.7% |      13.3% |
| [apple.com](https://apple.com/)                                 |         246 |   **<ins>18.4%</ins>** |                10.9% |                10.9% |      7.6% |          6.7% |       6.5% |
| [un.org](https://un.org/en/)                                    |         160 |                  23.6% | **<ins>45.6%</ins>** |                45.2% |     19.1% |         16.8% |      16.6% |
| [home.cern](https://home.cern/)                                 |         355 |                  11.5% |                21.2% | **<ins>22.8%</ins>** |      6.8% |          8.1% |       8.3% |
| [weather.com](https://weather.com/)                             |         399 |   **<ins>17.0%</ins>** |                11.1% |                10.4% |      8.8% |          8.5% |       8.7% |
| [leanpub.com](https://leanpub.com/)                             |         643 |   **<ins>14.6%</ins>** |                 7.8% |                 8.4% |      4.5% |          4.6% |       4.7% |
| [bbc.co.uk](https://bbc.co.uk/)                                 |         743 |    **<ins>8.3%</ins>** |  **<ins>8.3%</ins>** |                 8.2% |      4.8% |          6.5% |       6.6% |
| [faz.net](https://faz.net/aktuell/)                             |        1471 |                   6.8% |                11.6% | **<ins>16.2%</ins>** |       N/A |          3.9% |       8.3% |
| [tc39.es](https://tc39.es/ecma262/)                             |        7646 |    **<ins>9.1%</ins>** |                 7.9% |                 7.2% |      6.4% |          6.0% |       6.1% |
| **Avg. minify rate**                                            |             |              **18.6%** |            **18.5%** |            **19.0%** | **10.4%** |     **10.5%** |  **10.7%** |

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
