# Indonesia in One Line

Entry for the make.fun bounty "Indonesia in One Line"
(`u-rainaaprilia-indonesia-in-one-line-13ce195d`): one line of at most 280
characters promoting Indonesia to the world.

## The line

> Breakfast beside a smoking volcano, rendang — voted the world's best dish — for $2, and a sunset swim with manta rays: in Indonesia that's not a bucket list, that's just Tuesday.

(178 characters)

Three concrete scenes a reader can see, taste and stand in — a smoking
volcano at breakfast, rendang (voted the world's best dish) for $2, and a
sunset swim with manta rays — closed by the twist that this is not a
once-in-a-lifetime bucket list but an ordinary Tuesday in Indonesia.

## Run

```sh
node main.ts
```

Writes the line deterministically to `/output/entry.txt` (Node 22, standard
library only, no network). `main.ts` refuses to write if the line ever falls
outside the 1–280 character gate or contains a newline.
