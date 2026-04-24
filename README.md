# @md/secret

Creates a cryptographically secure secret.

## Use to quickly create a secret

```sh
deno create jsr:@md/secret
deno create jsr:@md/secret --length 64 --mode base64
```

## Use programmatically

```ts
import createSecret from "@md/secret";

const secret = createSecret();
const secret2 = createSecret(64, "base64");
```
