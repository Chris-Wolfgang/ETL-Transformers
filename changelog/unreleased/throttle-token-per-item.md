type: fix

The token overload of `ThrottleTransformer` now observes the token per item, so a cancelled run over a source that ignores the token stops instead of draining it when no pacing delay is due; `SelectManyTransformer` with a synchronous selector also checks the token between inner items.
