# HTML Minifiers Benchmarks

Updated: 2026-12-14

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
[swc-html]: https://www.npmjs.com/package/@swc/html/v/1.16.30

| Website                                                         | Source (KB) | [html-minifier-terser] | [html-minifier-next] |           [htmlnano] |  [minify] | [minify-html] | [swc-html] |
| --------------------------------------------------------------- | ----------: | ---------------------: | -------------------: | -------------------: | --------: | ------------: | ---------: |
| [developer.mozilla.org](https://developer.mozilla.org/en-US/)   |         120 |   **<ins>44.5%</ins>** |                43.1% |                42.6% |     41.4% |         41.4% |      41.4% |
| [leanpub.com](https://leanpub.com/)                             |         588 |   **<ins>15.8%</ins>** |                 8.5% |                 9.1% |      4.9% |          5.0% |       5.2% |
| [alistapart.com](https://alistapart.com/)                       |          67 |                  13.7% |                26.2% | **<ins>38.6%</ins>** |      9.9% |         11.1% |      10.5% |
| [en.wikipedia.org](https://en.wikipedia.org/wiki/Main_Page)     |         259 |                  11.2% |                12.6% | **<ins>12.7%</ins>** |      5.8% |          6.1% |       6.1% |
| [lafrenchtech.gouv.fr](https://lafrenchtech.gouv.fr/)           |         187 |                  32.5% | **<ins>69.8%</ins>** | **<ins>69.8%</ins>** |     29.8% |         30.4% |      30.6% |
| [css-tricks.com](https://css-tricks.com/)                       |         171 |   **<ins>34.8%</ins>** |                21.8% |                28.5% |     12.7% |         12.0% |      13.6% |
| [edri.org](https://edri.org/)                                   |          87 |                  24.3% | **<ins>35.3%</ins>** |                34.4% |     11.1% |         10.5% |      11.6% |
| [mastodon.social](https://mastodon.social/explore)              |          36 |                   6.1% |  **<ins>9.8%</ins>** |                 9.7% |      5.5% |          8.3% |       9.1% |
| [stackoverflow.blog](https://stackoverflow.blog/)               |         134 |   **<ins>29.0%</ins>** |                 7.8% |                 7.7% |      4.5% |          4.9% |       5.4% |
| [html.spec.whatwg.org](https://html.spec.whatwg.org/multipage/) |         152 |    **<ins>1.6%</ins>** |                 0.4% |                 0.4% |      0.3% |          0.2% |       0.3% |
| [un.org](https://un.org/en/)                                    |         163 |                  23.5% | **<ins>45.1%</ins>** |                44.6% |     19.0% |         16.7% |      16.5% |
| [eff.org](https://eff.org/)                                     |          53 |                  18.5% | **<ins>20.0%</ins>** |                18.7% |     13.8% |         12.7% |      13.4% |
| [w3.org](https://w3.org/)                                       |          47 |   **<ins>29.0%</ins>** | **<ins>29.0%</ins>** |                28.7% |     24.2% |         24.0% |      24.0% |
| [github.com](https://github.com/)                               |         527 |   **<ins>31.5%</ins>** |                17.7% |                17.6% |      4.7% |          4.3% |       4.4% |
| [apple.com](https://apple.com/)                                 |         247 |   **<ins>19.8%</ins>** |                11.9% |                10.9% |      7.6% |          6.8% |       6.6% |
| [home.cern](https://home.cern/)                                 |         355 |                  11.5% |                21.2% | **<ins>22.8%</ins>** |      6.8% |          8.1% |       8.3% |
| [weather.com](https://weather.com/)                             |         418 |   **<ins>16.4%</ins>** |                11.1% |                10.4% |      8.6% |          8.3% |       8.5% |
| [bbc.co.uk](https://bbc.co.uk/)                                 |         779 |    **<ins>8.1%</ins>** |                 8.0% |                 8.0% |      4.8% |          6.3% |       6.4% |
| [faz.net](https://faz.net/aktuell/)                             |        1560 |                   7.0% |                11.8% | **<ins>16.3%</ins>** |       N/A |          4.2% |       8.5% |
| [tc39.es](https://tc39.es/ecma262/)                             |        7643 |    **<ins>9.1%</ins>** |                 7.9% |                 7.2% |      6.4% |          6.0% |       6.1% |
| **Avg. minify rate**                                            |             |              **20.1%** |            **21.4%** |            **22.2%** | **11.7%** |     **11.7%** |  **12.0%** |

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
