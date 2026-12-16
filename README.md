# HTML Minifiers Benchmarks

Updated: 2026-12-16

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
| [developer.mozilla.org](https://developer.mozilla.org/en-US/)   |         120 |   **<ins>44.6%</ins>** |                43.2% |                42.6% |     41.4% |         41.4% |      41.5% |
| [css-tricks.com](https://css-tricks.com/)                       |         170 |   **<ins>34.7%</ins>** |                21.6% |                28.4% |     12.5% |         11.9% |      13.5% |
| [en.wikipedia.org](https://en.wikipedia.org/wiki/Main_Page)     |         261 |                  11.4% | **<ins>12.8%</ins>** | **<ins>12.8%</ins>** |      5.8% |          6.1% |       6.1% |
| [leanpub.com](https://leanpub.com/)                             |         621 |   **<ins>15.3%</ins>** |                 8.2% |                 8.7% |      4.7% |          4.8% |       5.0% |
| [stackoverflow.blog](https://stackoverflow.blog/)               |         135 |   **<ins>28.9%</ins>** |                 7.7% |                 7.6% |      4.5% |          4.9% |       5.4% |
| [edri.org](https://edri.org/)                                   |          87 |                  24.3% | **<ins>35.3%</ins>** |                34.4% |     11.1% |         10.5% |      11.6% |
| [mastodon.social](https://mastodon.social/explore)              |          36 |                   6.1% |  **<ins>9.8%</ins>** |                 9.7% |      5.5% |          8.3% |       9.1% |
| [lafrenchtech.gouv.fr](https://lafrenchtech.gouv.fr/)           |         187 |                  32.5% | **<ins>69.8%</ins>** | **<ins>69.8%</ins>** |     29.8% |         30.4% |      30.6% |
| [w3.org](https://w3.org/)                                       |          49 |   **<ins>28.2%</ins>** | **<ins>28.2%</ins>** |                27.9% |     23.3% |         23.2% |      23.2% |
| [eff.org](https://eff.org/)                                     |          53 |                  18.7% | **<ins>20.1%</ins>** |                18.8% |     13.9% |         12.9% |      13.5% |
| [html.spec.whatwg.org](https://html.spec.whatwg.org/multipage/) |         152 |    **<ins>1.6%</ins>** |                 0.4% |                 0.4% |      0.3% |          0.2% |       0.3% |
| [apple.com](https://apple.com/)                                 |         247 |   **<ins>18.6%</ins>** |                10.9% |                10.9% |      7.7% |          6.8% |       6.6% |
| [weather.com](https://weather.com/)                             |         390 |   **<ins>17.0%</ins>** |                11.4% |                10.7% |      8.8% |          8.5% |       8.7% |
| [home.cern](https://home.cern/)                                 |         355 |                  11.5% |                21.2% | **<ins>22.8%</ins>** |      6.8% |          8.1% |       8.3% |
| [un.org](https://un.org/en/)                                    |         163 |                  23.5% | **<ins>45.1%</ins>** |                44.6% |     19.0% |         16.7% |      16.5% |
| [github.com](https://github.com/)                               |         525 |   **<ins>31.5%</ins>** |                17.7% |                17.6% |      4.7% |          4.2% |       4.3% |
| [bbc.co.uk](https://bbc.co.uk/)                                 |         804 |    **<ins>8.2%</ins>** |                 8.0% |                 8.0% |      4.8% |          6.3% |       6.4% |
| [faz.net](https://faz.net/aktuell/)                             |        1451 |                   6.8% |                11.6% | **<ins>16.3%</ins>** |       N/A |          3.9% |       8.3% |
| [tc39.es](https://tc39.es/ecma262/)                             |        7643 |    **<ins>9.1%</ins>** |                 7.9% |                 7.2% |      6.4% |          6.0% |       6.1% |
| **Avg. minify rate**                                            |             |              **20.0%** |            **21.3%** |            **22.2%** | **11.6%** |     **11.7%** |  **12.0%** |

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
