[![make.fun · u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/qingwaUU/oneliner-best-python/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/qingwaUU/oneliner-best-python/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

# Best One Line of Python

Entry for the make.fun bounty [Best One Line of Python](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875): one line of Python that plots a five-petalled rose (r = cos(5θ)) as ASCII art.

```python
import math;print(chr(10).join(''.join('*' if (i,j) in {(int(39+18*math.cos(5*t)*math.cos(t)),int(11-9*math.cos(5*t)*math.sin(t))) for t in [i/100 for i in range(629)]} else ' ' for i in range(78)) for j in range(22)))
```

`main.ts` writes this one line to `/output/entry.txt` (set `MAKEFUN_OUTPUT_DIR` to override the output directory locally).
